import re,glob
css=open("src/app/globals.css").read().replace('/field.webp','shivam-portfolio/public/field.webp')
for mode in ['dark','light']:
 for slug in ['index','projects/trust-safety-arena','projects/agentic-mcp-gateway']:
  raw=open('.next/server/app/'+slug+'.html').read()
  name=mode+'-'+slug.split('/')[-1]
  s=re.sub(r'<script.*?</script>|<link[^>]*>','',raw,flags=re.S).replace('</head>','<style>'+css+'</style></head>').replace('<html','<html class="'+mode+'"')
  script="""<script src="shivam-portfolio/node_modules/axe-core/axe.min.js"></script><script>
axe.run(document,{iframes:false}).then(r=>{document.body.innerHTML='<main><h1>"""+name+"""</h1><p>'+r.passes.length+' passed, '+r.incomplete.length+' need review '+r.incomplete.map(v=>v.id+' '+v.nodes.map(n=>n.target.join(' ')).join(' ')).join(' ')+'</p>'+r.violations.map(v=>'<p>'+v.impact+' '+v.id+' '+v.nodes.map(n=>n.target.join(' ')).join(', ')+'</p>').join('')+'</main>'}).catch(e=>document.body.innerText=e.message)</script>"""
  open('../audit-'+name+'.html','w').write(s.replace('</body>',script+'</body>'))
open('../audit.html','w').write('<body style="display:grid;grid-template-columns:repeat(3,1fr);margin:0">'+''.join('<iframe style="height:47vh;width:100%;border:0" src="'+f[3:]+'"></iframe>' for f in sorted(glob.glob('../audit-*.html'))))
