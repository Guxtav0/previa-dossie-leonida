const db={from:()=>({upsert:async r=>{localStorage.qa=JSON.stringify(r);return {}}})};const main=document.querySelector('main'),dialog=document.querySelector('dialog'),brand='<div class="brand"><img src="dossie.svg" alt=""><b>Dossiê<br><em>Leônida</em></b></div>'
const products=[['dossie','Dossiê Leônida','77acprk_1476974'],['taticas','Táticas de Infiltração e Fuga','x2vv8y8_1479424'],['cofres','Rotas de Cofres & Dinheiro Rápido','pa5e6r3_1477746'],['platina_mapa','Guia da Platina + Mapa Interativo','itwhxia_1496428']]
const clips=[['Viceport • Contêiner no porto','viceport',10.6],['Riquezas Keys • Fuzil KZ-59','rota0',9],['Iate em alto-mar','rota2',8]]
let owned=new Set(),resume=null,news=[],page='home',person,writing=Promise.resolve(),recovery=false
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(id,title,c='')=>`<button type="button" class="${c}" data-do="${id}">${title}</button>`
const titles={login:'Entrar',first:'Primeiro acesso',reset:'Esqueci minha senha',password:'Alterar senha',resend:'Reenviar confirmação'}
document.addEventListener('click',e=>{
const b=e.target.closest('.eye')
if(!b)return
const field=b.previousElementSibling,show=field.type==='password'
field.type=show?'text':'password'
b.title=show?'Ocultar senha':'Mostrar senha'
b.setAttribute('aria-label',b.title)
b.querySelector('line').style.display=show?'block':'none'
})
const toggle='<button type="button" class="eye" aria-label="Mostrar senha" title="Mostrar senha"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/><line x1="3" y1="3" x2="21" y2="21" style="display:none"/></svg></button>'
function form(mode){
let email=!['password'].includes(mode),pass=!['reset','resend'].includes(mode)
return `<form data-mode="${mode}"><h2>${titles[mode]}</h2>${mode==='first'?'<p>Use o e-mail da compra. Criar uma conta não libera produtos automaticamente.</p>':mode==='reset'?'<p>Informe seu e-mail para receber o link de recuperação.</p>':''}
${email?'<label>E-mail<input readonly value="demo@example.com" type="email" type="email" autocomplete="username" required></label>':''}
${pass?`<label>${mode==='password'?'Nova senha':'Senha'}<span class="pwbox"><input readonly value="LeonidaDemo" type="password" name="pw" required minlength="${mode==='login'?1:8}" autocomplete="${mode==='login'?'current-password':'new-password'}">${toggle}</span></label>`:''}
${pass&&mode!=='login'?`<label>Confirmar senha<span class="pwbox"><input readonly value="LeonidaDemo" type="password" name="again" required autocomplete="new-password">${toggle}</span></label>`:''}
<button class="cta">${({first:'Criar conta',reset:'Enviar link',password:'Salvar senha'})[mode]||titles[mode]} →</button><div class="status" role="status"></div></form>`
}
function gate(mode='login',notice=''){
dialog.close()
main.innerHTML=`<div class="login"><div class="art">${brand}<h1>Explore <br><em>Leônida</em></h1></div><div class="auth"><small>Demonstração • Dados fictícios</small>${form(mode)}<div class="line">${mode==='login'?btn('reset','Esqueci minha senha')+btn('first','Primeiro acesso'):btn('login','← Voltar ao login')}</div>${mode==='login'?'<p class="muted">'+btn('resend','Reenviar confirmação')+'</p>':''}</div></div>`
main.querySelector('.status').textContent=notice
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.dataset.mode==='login')show('home')
 else popup('<p>Esta demonstração não altera contas nem envia e-mails.</p>')
})
function load(){show('home')}
const demo=true
let mapView,category='all'
const videoIds=['a02','a05','a06']
const layers=[['all','Todos'],['video','▶ Vídeos',0],['garagem','Carros',0],['arsenal','Arsenal',0],['easter','Segredos',0],['taticas','Infiltração e fuga',1],['cofres','Cofres',2],['platina','Platina PRO',3],['fav','★ Favoritos'],['done','✓ Encontrados']]
const permits=i=>i==null||owned.has(products[i][0])
const extras=[['p09','taticas','Fuga pelos trilhos'],['g03','taticas','Entrada na Hog Stars Garage'],['p04','cofres','Cofre do Kingpin Bowling'],['p11','cofres','Yasmani e os grandes bancos']].map(([id,cat,title])=>({...PINS.find(p=>p.id===id),cat,title,id:cat+id}))
const allPins=[...PINS,...extras]
const mapHero=()=>owned.size?`<button class="explore" data-do="map"><small>DOSSIÊ LEÔNIDA &nbsp; / &nbsp; MAPA INTERATIVO</small><strong>Explore Leônida</strong><span>Abrir mapa ↗</span></button>`:''
const simulation=()=>demo?`<label class="simulate">SIMULAR ACESSO <select id="access" aria-label="Simular acesso">${['Entrada','Entrada + Infiltração','Entrada + Cofres','Entrada + PRO','Tudo liberado'].map((t,i)=>'<option value="'+i+'" '+(profileIndex===i?'selected':'')+'>'+t+'</option>').join('')}</select></label>`:''
let profileIndex=0
function simulate(n){
 profileIndex=n
 owned=new Set((n===4?[0,1,2,3]:[0,n]).map(i=>products[i][0]))
 category='all'
}
document.addEventListener('change',e=>{if(demo&&e.target.id==='access'){simulate(+e.target.value);show(page)}})
function atlasPage(){
 return `<section class="atlas"><div class="maphead"><h2>Mapa <em>interativo</em></h2>${simulation()}</div><div class="filters">${layers.map(([key,title,i])=>'<button data-layer="'+key+'">'+(permits(i)?'':'🔒 ')+title+'</button>').join('')}</div><div class="atlasgrid"><div id="world" aria-label="Mapa de Leônida"></div><aside><input id="findpin" type="search" placeholder="Buscar nesta categoria" aria-label="Buscar nesta categoria"><div id="count"></div><div id="spots"></div></aside></div></section>`
}
function openAtlas(){
 const root=main.querySelector('.atlas'),world=root.querySelector('#world'),list=root.querySelector('#spots'),search=root.querySelector('input')
 const key='map-v1-'+person.id,flags=JSON.parse(localStorage.getItem(key)||'{}')
 const bounds=[[-2816,0],[0,2304]],m=mapView=L.map(world,{crs:L.CRS.Simple,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,minZoom:-4,maxZoom:3,zoomSnap:.1,zoomDelta:.65,attributionControl:false,maxBounds:[[-3400,-1100],[550,3400]],maxBoundsViscosity:.9})
 L.imageOverlay('atlas.webp',bounds).addTo(m)
 const group=L.layerGroup().addTo(m)
 const pos=p=>[(p.wy-12288)/8,(p.wx+12288)/8]
 const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const visible=allPins.filter(p=>permits(layers.find(a=>a[0]===p.cat)?.[2]))
 function detail(p){
  m.setView(pos(p),Math.max(m.getZoom(),0),{animate:false})
  const idx=videoIds.indexOf(p.id)
  popup(`<div class="pininfo"><small>${esc(p.region)}</small><h2>${esc(p.title)}</h2>${idx>=0?btn('clip'+idx,'▶ Assistir à rota','cta'):''}<ol>${p.steps.map(t=>'<li>'+esc(t)+'</li>').join('')}</ol><p>${esc(p.alert||'')}</p><div class="filters">${[['fav','★ Favorito'],['done','✓ Encontrado']].map(([f,t])=>'<button aria-pressed="'+!!flags[p.id+f]+'" data-flag="'+f+'">'+t+'</button>').join('')}</div></div>`)
  dialog.querySelectorAll('[data-flag]').forEach(b=>b.onclick=()=>{let k=p.id+b.dataset.flag;flags[k]=!flags[k];localStorage.setItem(key,JSON.stringify(flags));b.setAttribute('aria-pressed',flags[k]);draw(false)})
 }
 function draw(fit=true){
  group.clearLayers()
  const q=norm(search.value.trim())
  const pins=visible.filter(p=>(category==='all'||category===p.cat||category==='video'&&videoIds.includes(p.id)||['fav','done'].includes(category)&&flags[p.id+category])&&norm(p.title+' '+p.region).includes(q)).sort((a,b)=>Number(videoIds.includes(b.id))-Number(videoIds.includes(a.id)))
  root.querySelectorAll('[data-layer]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layer===category))
  root.querySelector('#count').innerHTML=pins.length+' guias · '+pins.filter(p=>flags[p.id+'done']).length+' encontrados'+(category==='platina'?'<a target="_blank" rel="noopener" href="https://guxtav0.github.io/previa-dossie-leonida/platina.html?v=8">Guia e checklist ↗</a>':'')
  list.replaceChildren()
  if(!pins.length)list.textContent='Nenhum ponto aqui. Experimente outro filtro.'
  const coords=new Set()
  pins.forEach(p=>{
   const video=videoIds.includes(p.id),icon=flags[p.id+'done']?'✓':video?'▶':p.icon
   const b=document.createElement('button')
   b.innerHTML='<i>'+icon+'</i><span>'+esc(p.title)+'<small>'+esc(p.region)+'</small></span>';b.onclick=()=>detail(p);list.append(b)
   const xy=pos(p)
   if(coords.has(xy.join()))return
   coords.add(xy.join())
   L.marker(xy,{title:p.title,zIndexOffset:video?2000:0,icon:L.divIcon({className:'dot '+(video?'movie':''),html:icon,iconSize:[30,30]})}).addTo(group).on('click',()=>detail(p))
  })
  if(fit&&pins.length)m.fitBounds(pins.map(pos),{animate:false,padding:[33,32],maxZoom:0})
 }
 root.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>{
  const [k,t,i]=layers.find(a=>a[0]===b.dataset.layer)
  if(!permits(i))return popup('<h2>'+t+'</h2><p>Incluído em '+products[i][1]+'.</p>'+(demo?'<p>Teste a liberação sem fazer uma compra.</p><button class="cta" id="try">Simular acesso →</button>':btn('products','Ver produtos','cta'))),demo&&(dialog.querySelector('#try').onclick=()=>{simulate(i);category=k;show('map')})
  category=k;search.value='';draw()
 })
 search.oninput=()=>draw()
 if(!permits(layers.find(a=>a[0]===category)?.[2]))category='all'
 m.fitBounds(bounds);draw()
}



function home(){
let i=resume?.clip??0,t=resume?.seconds||0
const feed=news.map(n=>{
const music=n.title.includes('Justice'),brian=n.title.includes('aluguel')
const image=music?'justice.jpg':brian?'brian.jpg':'leonida.webp'
const link=music?'https://www.rockstargames.com/newswire/article/178oa87k22o9k5/grand-theft-auto-vi-original-score-by-justice-out-now':brian?'https://www.rockstargames.com/VI/only-in-leonida/brian':''
const paragraphs=n.body.trim().split(/\n\s*\n/).map(t=>'<p>'+esc(t)+'</p>').join('')
return `<article><small>GTA VI &nbsp; / &nbsp; ${new Date(n.published_at).toLocaleDateString('pt-BR')}</small><h2>${esc(n.title)}</h2><img src="${image}" alt="${music?'Arte oficial da trilha de GTA VI':brian?'Brian Heder em GTA VI':'Mapa de Leônida'}">${paragraphs}${link?'<a href="'+link+'" target="_blank" rel="noopener">Fonte • Rockstar Games ↗</a>':''}</article>`
}).join('')
return '<div class="reading">'+mapHero()+(owned.has('dossie')?`<h2>${'Continue assistindo'}</h2><button class="watch" data-do="clip${i}"><img alt="" src="modulo-0${i+2}.jpg"><div><small>▶ Dossiê • Prévia</small><h3>${clips[i][0]}</h3><progress max="${clips[i][2]}" value="${t}"></progress><div class="muted">${t?'Retomar em '+t.toFixed(1).replace(".",",")+' s':'Assistir agora'}</div></div></button>`:'<p>Confira os conteúdos disponíveis na sua conta.</p>')+'<h2 class="newsTitle">Novidades <em>GTA</em></h2>'+(feed||'<p>Sem novidades por enquanto.</p>')+`<h2>Comunidade</h2><div class="panel"><small>Discord • Dossiê Leônida</small><h3>Troque dicas com outros jogadores</h3><span class="muted">Convite em breve</span></div></div>`
}
function checkout(i,access){
if(!products[i]||access.has(products[i][0])||(i===0&&access.size>0))return null
return 'https://pay.cakto.com.br/'+products[i][2]
}
function catalog(){return '<h2>Meus <em>produtos</em></h2><div class="grid">'+[0,3,1,2].map(i=>{const [id,label,slug]=products[i];
const ok=owned.has(id),risk=!checkout(i,owned)
return `<div class="panel"><img class="cover" alt="" src="produto${i+1}.png"><small class="${ok?'good':''}">${ok?'✓ Liberado':'Disponível para compra'}</small><h3>${label}</h3>${ok?btn('product'+i,'Acessar →','cta'):risk?'<p>O checkout principal pode repetir um extra seu. Aguardando oferta individual.</p>':btn('buy'+i,'Simular acesso →','cta')}</div>`
}).join('')+'</div>'}
function show(id){
mapView?.remove();mapView=null;page=id;dialog.close()
main.innerHTML=`<header>${brand}${btn('profile','<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2Z"/></svg>Meu perfil','pill account')}</header><nav>${[['home','Início'],['map','Mapa interativo'],['products','Meus produtos']].map(([k,v])=>btn(k,v,k===id?'active':'')).join('')}</nav>`+(id==='map'?atlasPage():id==='home'?home():id==='products'?catalog():`<div class="grid"><div class="panel"><small>Meu perfil</small><h3>Configurações</h3><p style="overflow-wrap:anywhere;width:100%">${esc(person.email)}</p><p>${owned.size} ${owned.size===1?"produto liberado":"produtos liberados"}</p>${btn('refresh','Atualizar acessos','pill')}${btn('logout','Sair da conta','pill')}</div><div class="panel">${form('password')}</div></div>`)
if(id==='map')openAtlas();scrollTo(0,0)
}
function popup(html){dialog.innerHTML=btn('close','Fechar ×','pill')+html;if(!dialog.open)dialog.showModal()}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
function play(i){
if(!owned.has('dossie'))return
popup(`<h2>${clips[i][0]}</h2><video controls autoplay playsinline src="${clips[i][1]}.mp4"></video><p class="muted" id="sync">Prévia de rota</p>`)
const v=dialog.querySelector('video'),msg=dialog.querySelector('#sync')
let last=0
v.onloadedmetadata=()=>{if(resume?.clip===i&&resume.seconds<v.duration)v.currentTime=resume.seconds}
function save(){
if(!v.readyState||!v.currentTime)return
last=v.currentTime
const row={member:person.id,clip:v.ended?(i+1)%3:i,seconds:v.ended?0:last,updated_at:new Date().toISOString()}
resume=row
writing=writing.then(async()=>{const {error}=await db.from('leonida_resume').upsert(row);msg.textContent=error?'Falha ao salvar':'Progresso salvo'}).catch(()=>msg.textContent='Falha ao salvar')
}
v.ontimeupdate=()=>{if(Math.abs(v.currentTime-last)>1)save()}
v.onpause=v.onseeked=v.onended=save
dialog.onclose=()=>{v.pause();save();dialog.onclose=null;dialog.innerHTML='';if(page==='home'&&main.querySelector('header'))show('home')}
}
document.addEventListener('click',async e=>{
const k=e.target.closest('[data-do]')?.dataset.do;if(!k)return
const i=Number(k.slice(-1))
if(k==='close')return dialog.close()
if(k==='logout'){await writing;gate();return}
if(k==='refresh')return load()
if(/^buy[0-3]$/.test(k)){simulate(i);category=['all','taticas','cofres','platina'][i];return show('map');
}
if(titles[k])return gate(k)
if(k.startsWith('clip'))return play(i)
if(/^product[0-3]$/.test(k)&&owned.has(products[i][0])){
if(i){category=['all','taticas','cofres','platina'][i];return show('map')}
let url='https://guxtav0.github.io/previa-dossie-leonida/'
return popup('<h2>'+products[i][1]+'</h2>'+(i===0?btn('map','Abrir mapa','cta')+'<p><a href="https://aluno.cakto.com.br/" target="_blank" rel="noopener">Todas as aulas na Cakto ↗</a></p>'+clips.map(([title],j)=>'<p>'+btn('clip'+j,'▶ '+title)+'</p>').join(''):i===3?`<p><a href="${url}?guia=1&v=8" target="_blank" rel="noopener">Abrir mapa ↗</a></p><a href="${url}platina.html?v=8" target="_blank" rel="noopener">Guia da Platina ↗</a>`:'<p>Abra a biblioteca da Cakto com o e-mail da compra e escolha este produto.</p><a href="https://aluno.cakto.com.br/" target="_blank" rel="noopener">Ir à Cakto ↗</a>'))
}
if(k==='map')category='all';show(k)
})
person={id:1,email:'demo@example.com'}
resume=JSON.parse(localStorage.qa||'null')
simulate(0)
news=[{"title": "GTA VI ganha \u00e1lbum com 51 faixas do Justice", "body": "A m\u00fasica que acompanha Jason e Lucia em Le\u00f4nida j\u00e1 pode ir com voc\u00ea pra rua. A Rockstar anunciou o lan\u00e7amento em 11 de dezembro.\n\nSe voc\u00ea reconheceu a voz de Michael McDonald logo na abertura do jogo, a faixa que procura \u00e9 \u201cStarting from Zero\u201d. J\u00e1 \u201cThe Night\u2019s Coming\u201d traz Djo numa colabora\u00e7\u00e3o com a dupla francesa.\n\nO \u00e1lbum Grand Theft Auto VI: Original Score re\u00fane as composi\u00e7\u00f5es instrumentais do Justice e as m\u00fasicas com convidados. Pra ouvir sem entregar detalhes da hist\u00f3ria, uma boa pedida \u00e9 come\u00e7ar pela abertura e deixar as faixas dos cap\u00edtulos finais pra depois.\n\nAl\u00e9m da vers\u00e3o digital, o disco ganhou edi\u00e7\u00f5es em CD e vinil.", "published_at": "2026-12-26 21:22:21.331638+00"}, {"title": "Quem paga o aluguel de Jason?", "body": "Nas Leonida Keys, Jason mora de gra\u00e7a. O favor de Brian Heder vem com uma condi\u00e7\u00e3o.\n\nA Rockstar conta que Brian, veterano do contrabando na regi\u00e3o, cede uma de suas propriedades a Jason. Em troca, ele espera ajuda nas cobran\u00e7as locais e uma visita de vez em quando para provar a sangria de Lori.\n\nEsse detalhe d\u00e1 outra cara \u00e0s imagens das ilhas. Na pr\u00f3xima vez que assistir ao trailer, repare em quem aparece perto dos barcos e dos galp\u00f5es. Vale comparar essas cenas com as fotos de Brian na p\u00e1gina oficial de GTA VI.\n\nA pergunta que fica \u00e9 at\u00e9 onde vai a liberdade de Jason quando o dono da casa tamb\u00e9m \u00e9 quem cobra os favores.", "published_at": "2026-12-26 21:21:37.134609+00"}];gate()