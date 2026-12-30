import re,glob
s=open('.next/server/app/index.html').read()
s=re.sub(r'<script.*?</script>|<link[^>]*>','',s,flags=re.S).replace('</head>','<style>'+open('src/app/globals.css').read().replace('/field.webp','shivam-portfolio/public/field.webp')+'</style></head>')
out='<body style="background:#555;margin:0">'
for j,mode in enumerate(['dark','light']):
 open('../'+mode+'.html','w').write(s.replace('<html','<html class="'+mode+'"'))
 out+=''.join(f'<iframe src="{mode}.html" style="border:none;position:absolute;left:{x*.35}px;top:{j*365}px;width:{w}px;height:{h}px;transform-origin:0 0;transform:scale(.35)"></iframe>' for w,h,x in [(1440,900,0),(360,800,1450),(390,844,1820),(768,1024,2220)])
open('../review-dark.html','w').write(out)
