#!/usr/bin/env python3
"""Build the 14-field MongoDB document dataset from the original Netflix CSV.
Optional: audit the normalized Excel workbook's title keys and bridge tables.
Outputs are derived from supplied data; no guessed values or live DB claims.
"""
import argparse, collections as C, csv, datetime as D, hashlib, json, pathlib, re, statistics as S

ROOT=pathlib.Path(__file__).resolve().parents[1]
FIELDS=['show_id','type','title','director','cast','countries','genres','date_added','added_year','release_year','rating','duration_minutes','season_count','description']
RAW=['show_id','type','title','director','cast','country','date_added','release_year','rating','duration','listed_in','description']
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
def text(v):
    if v is None: return None
    v=str(v).strip()
    return v or None
def parts(v):
    # A title can have several category associations. Avoid duplicate associations.
    return list(dict.fromkeys(s.strip() for s in (v or '').split(',') if s.strip()))
def csv_text(v):
    return ', '.join(parts(v)) or None
def integer(value):
    if not value: return None
    try: return int(value)
    except (ValueError, TypeError): return None
def date_value(value):
    if not value: return None
    for fmt in ('%B %d, %Y','%Y-%m-%d'):
        try: return D.datetime.strptime(value,fmt).date()
        except ValueError: pass
    return None
def stats(rows, field):
    values=[r[field] for r in rows if r[field] is not None]
    return {'n':len(values),'min':min(values) if values else None,
            'max':max(values) if values else None,'mean':round(S.mean(values),8) if values else None,
            'median':S.median(values) if values else None}
def clean(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        reader=csv.DictReader(f)
        if not set(RAW).issubset(reader.fieldnames or []):
            raise ValueError(f'Raw file must have original fields: {RAW}; found {reader.fieldnames}')
        raw=list(reader)
    if not raw: raise ValueError('Empty dataset')
    log={'source_file':path.name,'source_sha256':sha(path),'raw_rows':len(raw),
         'raw_columns':list(raw[0]),'raw_missing':{k:sum(text(r.get(k)) is None for r in raw) for k in RAW},
         'raw_exact_duplicate_rows':len(raw)-len({tuple(r.get(k) for k in RAW) for r in raw}),
         'raw_duplicate_id_rows':len(raw)-len({text(r['show_id']) for r in raw}),
         'rating_duration_repairs':[], 'unparseable_dates':[], 'unparseable_duration':[]}
    docs=[]; seen=set()
    for src in raw:
        r={k:text(src.get(k)) for k in RAW}
        sid=r['show_id']
        if not sid or sid in seen: raise ValueError(f'Missing or duplicate show_id: {sid!r}. Resolve against source before continuing.')
        seen.add(sid)
        if not re.fullmatch(r's[0-9]+',sid): raise ValueError(f'Unexpected show_id: {sid}')
        if r['type'] not in ('Movie','TV Show'): raise ValueError(f'Unexpected content type for {sid}: {r["type"]}')
        if not r['title']: raise ValueError(f'Missing title for {sid}')
        dt=date_value(r['date_added'])
        if r['date_added'] and dt is None: log['unparseable_dates'].append(sid)
        ry=integer(r['release_year'])
        if ry is None or not 1888<=ry<=2021: raise ValueError(f'Unexpected release year for {sid}: {r["release_year"]}')
        duration=r['duration']
        rating=r['rating']
        # Source contains movie runtimes incorrectly placed in rating when duration is blank.
        if r['type']=='Movie' and not duration and rating and re.fullmatch(r'[0-9]+ min',rating):
            log['rating_duration_repairs'].append({'show_id':sid,'raw_rating':rating,'repaired_duration':rating})
            duration,rating=rating,None
        runtime=seasons=None
        m=re.fullmatch(r'([0-9]+) (min|Season|Seasons)',duration or '')
        if m and int(m[1])>0:
            if r['type']=='Movie' and m[2]=='min': runtime=int(m[1])
            elif r['type']=='TV Show' and m[2] in ('Season','Seasons'): seasons=int(m[1])
        if (r['type']=='Movie' and runtime is None) or (r['type']=='TV Show' and seasons is None):
            log['unparseable_duration'].append({'show_id':sid,'source_duration':duration,'type':r['type']})
        docs.append(dict(show_id=sid,type=r['type'],title=r['title'],director=csv_text(r['director']),cast=csv_text(r['cast']),
            countries=csv_text(r['country']),genres=csv_text(r['listed_in']),date_added=dt.isoformat() if dt else None,
            added_year=dt.year if dt else None,release_year=ry,rating=rating,duration_minutes=runtime,
            season_count=seasons,description=r['description']))
    docs.sort(key=lambda r:r['show_id'])
    log.update(cleaned_rows=len(docs),cleaned_fields=FIELDS,unique_ids=len({r['show_id'] for r in docs}),
        cleaned_missing={k:sum(r[k] is None for r in docs) for k in FIELDS},
        type_counts=dict(C.Counter(r['type'] for r in docs)),
        added_years=stats(docs,'added_year'),
        negative_gap_count=sum(r['added_year'] is not None and r['added_year']<r['release_year'] for r in docs),
        genre_associations=sum(len(parts(r['genres'])) for r in docs),
        country_associations=sum(len(parts(r['countries'])) for r in docs),
        genre_titles_with_metadata=sum(bool(r['genres']) for r in docs),
        country_titles_with_metadata=sum(bool(r['countries']) for r in docs))
    if log['unparseable_dates'] or log['unparseable_duration']:
        raise ValueError('Unresolved data issues: '+json.dumps({'dates':log['unparseable_dates'],'durations':log['unparseable_duration']}))
    return docs,log
def workbook_audit(path,docs):
    import openpyxl
    book=openpyxl.load_workbook(path,read_only=True,data_only=True)
    def table(sheet):
        iterator=book[sheet].values
        for row in iterator:
            if any(v is not None for v in row):
                header=[str(v).strip() if v is not None else '' for v in row]
                break
        else: return []
        return [dict(zip(header,r)) for r in iterator if any(v is not None for v in r)]
    fields={'Genres':('genre_id','genre_name','Title_Genre','genres'),
            'Countries':('country_id','country_name','Title_Country','countries'),
            'Actors':('actor_id','actor_name','Title_Cast','cast'),
            'Directors':('director_id','director_name','Title_Director','director')}
    if 'Titles' not in book.sheetnames: raise ValueError('Normalized workbook requires Titles sheet.')
    wt=table('Titles'); wt_ids={text(r.get('show_id')) for r in wt}
    byid={r['show_id']:r for r in docs}; ids=set(byid)
    audit={'file':path.name,'sha256':sha(path),'sheets':book.sheetnames,'title_rows':len(wt),
           'unique_title_ids':len(wt_ids),'missing_source_ids':sorted(ids-wt_ids),'extra_ids':sorted(wt_ids-ids),
           'title_text_mismatches':[],'title_field_mismatch_counts':{},'relationships':{}}
    basefields=['type','title','date_added','added_year','release_year','rating','duration_minutes','season_count','description']
    differences=C.Counter()
    for row in wt:
        sid=text(row.get('show_id'))
        if sid not in byid: continue
        for key in basefields:
            a=row.get(key); b=byid[sid][key]
            if key=='date_added' and isinstance(a,(D.datetime,D.date)): a=a.strftime('%Y-%m-%d')
            elif key in ('added_year','release_year','duration_minutes','season_count') and a is not None:
                try: a=int(a)
                except (ValueError,TypeError): pass
            elif key not in ('added_year','release_year','duration_minutes','season_count'): a=text(a)
            if a!=b:
                differences[key]+=1
                if key=='title': audit['title_text_mismatches'].append(sid)
    audit['title_field_mismatch_counts']=dict(differences)
    for dim,(key,name,bridge,docfield) in fields.items():
        if dim not in book.sheetnames or bridge not in book.sheetnames:
            audit['relationships'][dim]={'missing_sheet':True}; continue
        dim_rows=table(dim); links=table(bridge); lookup={str(r[key]):text(r[name]) for r in dim_rows}
        keys_seen=set(); seen_assoc=C.defaultdict(set); orphan_titles=orphan_dimension=0
        for row in links:
            sid=text(row.get('show_id')); did=str(row.get(key))
            k=(sid,did)
            if sid not in ids: orphan_titles+=1
            if did not in lookup: orphan_dimension+=1
            elif sid in ids and lookup[did]: seen_assoc[sid].add(lookup[did])
            keys_seen.add(k)
        mismatch=[sid for sid in ids if seen_assoc[sid]!=set(parts(byid[sid][docfield]))]
        audit['relationships'][dim]={'dimension_rows':len(dim_rows),'duplicate_dimension_ids':len(dim_rows)-len(lookup),
            'bridge_rows':len(links),'duplicate_bridge_pairs':len(links)-len(keys_seen),
            'orphan_title_links':orphan_titles,'orphan_dimension_links':orphan_dimension,
            'titles_with_association_differences_vs_source':len(mismatch),'example_mismatch_ids':sorted(mismatch)[:10]}
    book.close()
    return audit
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--raw',type=pathlib.Path,default=ROOT/'dataset/raw_data.csv')
    parser.add_argument('--workbook',type=pathlib.Path,default=None)
    parser.add_argument('--out-dir',type=pathlib.Path,default=ROOT/'dataset')
    parser.add_argument('--log',type=pathlib.Path,default=ROOT/'documentation/cleaning_results.json')
    args=parser.parse_args()
    docs,log=clean(args.raw)
    if args.workbook: log['normalized_workbook_audit']=workbook_audit(args.workbook,docs)
    args.out_dir.mkdir(parents=True,exist_ok=True);args.log.parent.mkdir(parents=True,exist_ok=True)
    csvpath=args.out_dir/'cleaned_data.csv';jsonpath=args.out_dir/'netflix_titles.jsonl'
    with csvpath.open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=FIELDS);w.writeheader();w.writerows(docs)
    with jsonpath.open('w',encoding='utf-8') as f:
        for row in docs: f.write(json.dumps(row,ensure_ascii=False)+'\n')
    log.update(cleaned_csv_sha256=sha(csvpath),cleaned_jsonl_sha256=sha(jsonpath))
    args.log.write_text(json.dumps(log,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Cleaned {len(docs)} unique titles; written {csvpath.name}, {jsonpath.name}, {args.log.name}')
    print('Counts:',log['type_counts'],'country associations:',log['country_associations'],'genre associations:',log['genre_associations'])
if __name__=='__main__': main()
