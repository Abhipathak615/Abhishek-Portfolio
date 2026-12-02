import json,re
ws=json.load(open('words.json'))
fix={'साथियों,':'साथियों','सारुख':'शाहरुख','सारोख':'शाहरुख','दिगई':'दी गई','निचे':'नीचे','करच':'खर्च','करचा':'खर्चा','महिने':'महीने','सबा':'सवा','लाग':'लाख','लाक':'लाख','रुपे':'रुपये','रूपे':'रुपये','उपर':'ऊपर','दरसल':'दरअसल','सल्मान':'सलमान','रनाक':'रनौत','सेक्योटी':'सिक्योरिटी','security':'सिक्योरिटी','करीव':'करीब','खड़च':'खर्च','देस':'देश','बजाट':'बजट','करोड':'करोड़','यानिकि':'यानी','सुरच्छा':'सुरक्षा','खढड़च':'खर्च','वॉक्स':'बॉक्स','साड़े':'साढ़े','सोचिए,':'सोचिए','है.':'है','हैं.':'है','होगा?':'होगा?','जैड':'Z+'}
out=[]
i=0
while i<len(ws):
    w=dict(ws[i]); t=w['w'].strip()
    nxt=ws[i+1]['w'].strip() if i+1<len(ws) else ''
    if t=='Y' and nxt=='plus': t='Y+'; w['e']=ws[i+1]['e']; i+=1
    elif t=='1' and nxt=='.5': t='1.5'; w['e']=ws[i+1]['e']; i+=1
    elif t=='2026' and nxt=='-27': t='2026-27'; w['e']=ws[i+1]['e']; i+=1
    elif t=='प्लाज': i+=1; out[-1]['e']=w['e']; continue
    else: t=fix.get(t,t)
    if t=='खर्चा' and nxt.startswith('होता'): t='खर्च'
    out.append({'w':t,'s':round(w['s'],3),'e':round(w['e'],3)}); i+=1
# fix "हैं" after होता
for k in range(1,len(out)):
    if out[k]['w']=='हैं' and out[k-1]['w']=='होता': out[k]['w']='है'
# avoid overlap
for k in range(1,len(out)):
    if out[k]['s']<out[k-1]['e']: out[k-1]['e']=out[k]['s']
hl=re.compile(r'^(\d|X$|Y$|Y\+|Z$|Z\+|SPG|सलमान|शाहरुख|कंगना|रनौत|लाख|करोड़|प्रधान|मंत्री|जवान)')
for w in out: w['hl']=bool(hl.match(w['w']))
# chunk
ends={'है','होगा?','सोचिए','साथियों','थी','बताएं','है?'}
chunks=[];cur=[]
for k,w in enumerate(out):
    cur.append(k)
    gap = out[k+1]['s']-w['e'] if k+1<len(out) else 9
    if len(cur)>=3 or w['w'] in ends or gap>0.25 or k==len(out)-1:
        chunks.append(cur);cur=[]
# merge single trailing words into previous when tiny
caps=[{'s':out[c[0]]['s'],'e':out[c[-1]]['e'],'words':[out[j] for j in c]} for c in chunks]
for a,b in zip(caps,caps[1:]):
    if b['s']-a['e']<0.4: a['e']=b['s']
json.dump(caps,open('rm/src/captions.json','w'),ensure_ascii=False)
for c in caps: print('%.2f-%.2f'%(c['s'],c['e']),' '.join(('*'+w['w'] if w['hl'] else w['w']) for w in c['words']))

P="साथियों|सलमान खान और शाहरुख खान को|दी गई सिक्योरिटी|नीचे से तीसरे नम्बर पर आती है|जिसका खर्च हर महीने|सवा 8 लाख रुपये होता है|तो सोचिए|सबसे ऊपर आने वाली सिक्योरिटी पर|कितना खर्च होता होगा?|दरअसल सबसे नीचे आती है|X सिक्योरिटी|जिसमें 2 जवान दिये जाते हैं|और हर महीने|1.5 लाख रुपये खर्च होता है|उससे ऊपर आती है|Y सिक्योरिटी|जिसमें 8 जवान मिलते हैं|और 6 लाख रुपये|महीने का खर्च होता है|उसके बाद आती है|Y+ सिक्योरिटी|जिसमें 11 जवान मिलते हैं|और सवा 8 लाख रुपये खर्च होता है|यही सुरक्षा|सलमान शाहरुख|और कंगना रनौत को दी गई थी|फिर Z सिक्योरिटी|जिसमें 22 जवान|और साढ़े 16 लाख रुपये का खर्च|उसके ऊपर आती है|Z+ सिक्योरिटी|जिसमें 55 तक जवान होते हैं|और करीब 41 लाख रुपये|महीने का खर्च होता है|और सब से ऊपर जो है वो है|SPG सिक्योरिटी|जो देश के प्रधान मंत्री को मिलती है|साल 2026-27 में|पूरे SPG का बजट|करीब 500 करोड़ रुपये है|यानी रोजाना|1 करोड़ 37 लाख रुपये|क्या सुरक्षा पर इतना पैसा|खर्च करना जरूरी है?|कमेंट बॉक्स में|अपनी राय जरूर बताएं"
caps=[];k=0
for ph in P.split('|'):
    target=ph.replace(' ','');acc='';grp=[]
    while acc!=target:
        acc+=out[k]['w'].replace(' ','');grp.append(out[k]);k+=1
        assert len(acc)<=len(target),(ph,acc)
    caps.append({'s':grp[0]['s'],'e':grp[-1]['e'],'words':grp})
assert k==len(out)
for a,b in zip(caps,caps[1:]):
    if b['s']-a['e']<0.5: a['e']=b['s']
caps[-1]['e']=64.27
json.dump(caps,open('rm/src/captions.json','w'),ensure_ascii=False)
print(len(caps),'chunks ok')
