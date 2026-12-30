import re
s=open('.next/server/app/index.html').read()
s=re.sub('<link[^>]*>','',s).replace('</head>','<style>'+open('src/app/globals.css').read().replace('/field.webp','shivam-portfolio/public/field.webp')+'</style></head>')
s=s.replace('src="/_next/static/', 'src="shivam-portfolio/.next/static/')
open('../browser-test.html','w').write(s)
