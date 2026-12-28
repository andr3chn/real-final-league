# due.py: what does the league need today?
#   python3 due.py            -> list graded trades that have no video yet, oldest first, and videos waiting for Andre's yes
#   python3 due.py card <id>  -> write today's grades into engine/grades.js for the end card. Run just before rendering.
import json,re,sys,urllib.request,datetime,zoneinfo
APP='https://real-final-league.vercel.app/api?do=';KEY=re.search(r"FILMS_KEY = '([^']+)'",open('/home/claude/app/lib/videos.js').read()).group(1)
def get(w,**h):return json.load(urllib.request.urlopen(urllib.request.Request(APP+w,headers={'x-films':KEY,**h}),timeout=90))
get('tick') # freshen the scores
d=get('films');N=d['names'];made=json.load(open('waiting.json'));T=sorted(d['trades'],key=lambda r:r['at'])
def side(s):
    P=[]
    for p in s['got']:P.append(f"{p['n']} (averaged {p['pre']} before, "+(f"{p['post']} in {p['g']} games since" if p['g'] else 'has not played since')+(f", missed {p['miss']}" if p['miss'] else '')+(f", then left for {N.get(str(p['to']),'free agency')}" if p['left'] else '')+')')
    return f"  {N[str(s['m'])]} got {'; '.join(P)}. Grade {s['grade']}, {s['gain']:+d} points so far, {s['w']:+d} a week"
if len(sys.argv)==1:
    due=[r for r in T if r['state'] not in('early','undone') and not r['film'] and r['id'] not in made]
    print('DUE:',len(due))
    for r in due:print(f"\n{r['id']}  {r['days']} days old, {r['state']}\n  app line: {r['line']}\n"+'\n'.join(map(side,r['sides'])))
    w=[k for k,v in made.items() if v=='waiting' and not any(r['id']==k and r['film'] for r in T)]
    print('\nWAITING FOR ANDRE:',w or 'none')
    nx=[f"{r['id']} on {datetime.datetime.fromtimestamp(r['at']/1000+7*86400,zoneinfo.ZoneInfo('Asia/Tokyo')):%b %d %H:%M} Tokyo" for r in T if r['state']=='early']
    print('COMING UP:',', '.join(nx) or 'none')
else:
    i=sys.argv[2];s=open('engine/grades.js').read();G=json.loads(s[s.index('{'):s.rindex('}')+1]);r=next(r for r in T if r['id']==i)
    assert r['state'] not in('early','undone'),'no grade yet'
    G['g'][i]=[[N[str(s['m'])],s['grade'],s['gain']] for s in sorted(r['sides'],key=lambda s:-s['gain'])]
    n=datetime.datetime.now(zoneinfo.ZoneInfo('America/Los_Angeles'));G['date']=f'{n:%b} {n.day}'
    open('engine/grades.js','w').write('// Grades at the time the newest video was made\nconst GRADES='+json.dumps(G,indent=1)+';');print(G['date'],G['g'][i])
