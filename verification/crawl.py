from html.parser import HTMLParser
import glob,os
root='.next/server/app'
pages={('/'+os.path.relpath(p,root)[:-5]).replace('/index','/'):p for p in glob.glob(root+'/**/*.html',recursive=True) if '/_' not in p and not p.endswith('/writing.html')}
class Crawl(HTMLParser):
 def handle_starttag(self,t,a):
  d=dict(a)
  if t=='a' and d.get('href','').startswith('/'):
   url=d['href'].split('#')[0]
   assert url in pages,(path,url)
   links.add(url)
for path,file in pages.items():
 links=set();html=open(file).read();Crawl().feed(html)
 if path=='/':assert {'/projects/trust-safety-arena','/projects/agentic-mcp-gateway','/contact','/resume'}<=links
 assert '382426' not in html and '9031284085' not in html and 'x@gmail.com' not in html
print('Static crawl',len(pages),sorted(pages))
