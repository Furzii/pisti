# Copies the web app into www/ and swaps Google Fonts for bundled fonts (works offline, no third-party request).
import shutil, os, re
W='../web'; os.makedirs('www/fonts',exist_ok=True)
for f in ['style.css','app.js','privacy.html','terms.html','support.html','manifest.json','icon.svg','icon-192.png','apple-touch-icon.png']: shutil.copy(f'{W}/{f}','www/')
css=''
UR={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'}
for fam,pkg,ws in [('Alfa Slab One','alfa-slab-one',[400]),('Rubik','rubik',[400,500,700])]:
    for w in ws:
        for sub in ['latin','latin-ext']:
            fn=f'{pkg}-{sub}-{w}-normal.woff2'; shutil.copy(f'node_modules/@fontsource/{pkg}/files/{fn}','www/fonts/')
            css+=f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:swap;src:url(fonts/{fn}) format('woff2');unicode-range:{UR[sub]}}}\n"
open('www/fonts.css','w').write(css)
h=open(f'{W}/index.html').read()
h=re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com[^>]*>','<link rel="stylesheet" href="fonts.css">',h)
assert 'fonts.css' in h
h=h.replace('href="/','href="').replace('src="/','src="')
open('www/index.html','w').write(h)
print('www ready')
