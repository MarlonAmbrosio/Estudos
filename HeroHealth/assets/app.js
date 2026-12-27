const $=s=>document.querySelector(s), main=$('main'),modal=$('aside'),native=window.Hero
const paths=[
'M3 10L12 3L21 10V21H15V14H9V21H3Z',
'M2 10V14M5 6V18M8 8V16M8 12H16M16 8V16M19 6V18M22 10V14',
'M3 3V9Q3 13 9 10V3M6 3V21M19 21V3Q12 6 15 14H19',
'M6 3H18V9Q18 15 12 16Q6 15 6 9ZM6 5H2Q2 11 6 11M18 5H22Q22 11 18 11M12 16V21M7 21H17',
'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21Q4 14 12 14Q20 14 20 21Z',
'M12 2Q3 13 5 17A8 8 0 0 0 19 17Q21 13 12 2ZM9 15L11 17',
'M12 2Q14 8 8 11L7 7Q0 18 11 22Q26 20 16 7L16 11Z',
'M8 3Q2 3 4 12L10 11Q12 5 8 3ZM5 16L10 15M16 8Q11 8 14 17L20 18Q22 9 16 8ZM14 21L18 22',
'M12 7V13L16 15M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',
'M13 2L4 14H11L10 22L20 9H13Z','M5 12H19M13 6L19 12L13 18','M5 12H19M12 5V19',
'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
'M5 5L19 19M5 19L19 5','M4 12L10 18L20 6']
const ic=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`
const hero=`<svg class="hero" viewBox="0 0 180 180">
<circle cx="94" cy="91" r="75" fill="#ffffff12"/><circle cx="94" cy="91" r="60" fill="#ffffff10"/>
<path fill="#ffe974" d="M18 46l4 10 10 4-10 3-4 10-3-10-10-3 10-4zm125-30 3 8 8 3-8 3-3 8-3-8-8-3 8-3zm12 95 4 9 9 4-9 3-4 10-3-10-10-3 10-4z"/>
<g transform="rotate(-10 90 90)" stroke="#19254d" stroke-width="5" stroke-linejoin="round">
<path fill="#ff667d" d="M75 87Q45 101 11 138L36 134 44 148 89 118Z"/>
<path fill="#344271" d="M66 115L42 137Q36 154 56 154L86 134 112 158Q136 163 133 145L108 112Z"/>
<rect x="59" y="81" width="60" height="55" rx="22" fill="#21c8ac"/>
<path fill="#fff27c" d="M92 95L73 115H85L81 129 105 106H92Z" stroke-width="2"/>
<circle cx="51" cy="106" r="17" fill="#6ff5c6"/><circle cx="136" cy="84" r="18" fill="#6ff5c6"/>
<path fill="#ff6879" d="M72 39Q70 16 104 10L96 24 114 25 100 45Z"/>
<rect x="39" y="32" width="98" height="70" rx="31" fill="#72ffcf"/>
<rect x="50" y="53" width="76" height="38" rx="19" fill="#222c53"/>
<path stroke="#a1ffed" stroke-width="8" stroke-linecap="round" d="M72 66V77M104 66V77"/>
<path stroke="#fff" stroke-linecap="round" d="M57 48L67 43"/>
</g></svg>`
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const day=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')}
const now=()=>new Date().toTimeString().slice(0,5)
const blank=()=>({p:null,logs:[],steps:{},weights:[]})
let db=JSON.parse((native?native.read():localStorage.hh)||'null')||blank(),page=0,session=null,on=native?.enabled()||false,notice,shown=day()
function save(){if(native){if(!native.save(JSON.stringify(db)))toast('Sem espaço para salvar.')}else localStorage.hh=JSON.stringify(db)}
function toast(s){clearTimeout(notice);$('output').hidden=false;$('output').textContent=s;notice=setTimeout(()=>$('output').hidden=true,3400)}
const btn=(s,f,c='')=>`<button class="${c}" onclick="${f}">${s}</button>`
const field=(id,name,v='',type='number',extra='')=>`<label>${name}<input required type="${type}" id="${id}" value="${esc(v)}" ${extra}></label>`
const num=(id,name,v,min,max)=>field(id,name,v,'number',`min="${min}" max="${max}" step="any"`)
const val=id=>$('#'+id).value,n=id=>+val(id)
const select=(id,name,list,i=0)=>`<label>${name}<select id="${id}">${list.map((s,k)=>`<option value="${k}" ${i==k?'selected':''}>${s}</option>`).join('')}</select></label>`
const bar=(x,max)=>`<div class="bar"><i style="width:${Math.min(100,x/max*100)}%"></i></div>`
function popup(title,html){modal.hidden=false;modal.innerHTML=`<article><div class="row"><h1>${title}</h1>${btn(ic(13),'closePop()')}</div>${html}</article>`}
function closePop(){modal.hidden=true;modal.innerHTML=''}
function goBack(){if(!modal.hidden)closePop();else if(session)stopWorkout();else if(page)go(0);else if(native)native.exitApp()}
function go(i){page=i;closePop();render();scrollTo(0,0)}
const goals=['Ganhar massa','Reduzir gordura','Condicionamento'],levels=['Iniciante','Intermediário','Avançado']
const logs=(kind,d=day())=>db.logs.filter(l=>l.kind==kind&&l.date==d)
const total=(kind,d)=>logs(kind,d).reduce((sum,l)=>sum+l.amount,0)
const xp=d=>total('train',d)*50+(total('food',d)>0?10:0)+(total('water',d)>0?10:0)
const days=()=>[...new Set(db.logs.map(l=>l.date))].sort().reverse()
function streak(){let i=xp(day())?0:1,k=0;while(xp(day(-i++)))k++;return k}
const line=(i,title,sub,end='')=>`<div class="line"><span class="icon">${ic(i)}</span><div class="grow"><b>${title}</b><br><small>${sub}</small></div>${end}</div>`
function render(){
native?.awake(!!session && !session.paused)
shown=day()
let pts=days().reduce((a,d)=>a+xp(d),0)
$('nav').hidden=!!session
$('nav').innerHTML=['Hoje','Treino','Nutrição','Ranking','Perfil'].map((s,i)=>btn(ic(i)+s,`go(${i})`,page==i?'active':'')).join('')
main.innerHTML=`<header><span><em>${ic(9)}Hero</em>Health</span><span class="pill">${ic(6)} ${streak()} d</span></header>`+(session?training():[home,workout,nutrition,rank,profile][page](pts))
if(session)animateDemo()
}
function home(pts){
let p=db.p,done=total('train'),water=total('water'),steps=db.steps[day()]||0
let tile=(i,title,value,action,bg,fg)=>btn(`<span class="stat"><span class="icon" style="--bg:${bg};--fg:${fg}">${ic(i)}</span><small>${ic(11)}</small></span><small>${title}</small><span>${value}</span>`,action,'tile')
return `<div class="row"><b>${p?'Olá, '+esc(p.name)+'!':'Olá, herói!'}</b><small>Nível ${1+Math.floor(pts/250)} · ${pts%250}/250 XP</small></div>${bar(pts%250,250)}
<section class="quest">${hero}<span class="tag">${done?'Missão cumprida':'Missão diária'} · 50 XP</span><h1>${done?'Você conseguiu!':p?focus():'Sua jornada começa aqui'}</h1>
<p>${done?'Hoje é dia de recuperar.':p?levels[p.level]+' · Sem aparelhos':'Monte seu treino em casa.'}</p>
${btn((done?'Ver conquistas':p?'Ver treino':'Criar meu plano')+ic(10),done?'go(3)':p?'go(1)':'editProfile()','mint')}</section>
<h2>Seu dia</h2><div class="grid">
${tile(7,'Passos',`<span id="steps">${steps}</span>`,'activity()','#e2faf1','#078b68')}
${tile(8,'Tempo ativo',active()+' min','activity()','#efeaff','#734bec')}
${tile(2,'Consumidas',total('food')+' kcal','entry(0)','#fff0db','#ec7724')}
${tile(5,'Água',water+' ml','entry(1)','#e1f3ff','#197edb')}</div>
<h2>Missões de hoje</h2><section>${['Completar o treino','Registrar refeição','Registrar água'].map((s,i)=>line([1,2,5][i],s,i?'+10 XP':'+50 XP',total(['train','food','water'][i])?ic(14):btn(ic(10),['go(1)','entry(0)','entry(1)'][i]))).join('')}</section>`}

function editProfile(){
const p=db.p||{}
popup('Seu plano',`<form onsubmit="event.preventDefault();updateProfile()">
<p>Para adultos de 19 a 78 anos. As medidas e sua experiência orientam o plano.</p>
${field('name','Apelido',p.name||'','text','maxlength="20"')}
<div class="grid">${num('age','Idade',p.age,19,78)}${select('sex','Equação corporal',['Masculina','Feminina'],p.sex)}
${num('weight','Peso (kg)',p.weight,30,300)}${num('height','Altura (cm)',p.height,120,230)}</div>
${select('goal','Meu objetivo',goals,p.goal)}
${select('level','Experiência',levels,p.level)}
${select('load','Rotina',['Pouco ativa','Levemente ativa','Moderada'],p.load)}
${select('diet','Cardápio',['Tradicional','Vegetariano','Vegano'],p.diet)}
${select('impact','Movimentos',['Padrão','Baixo impacto'],p.impact)}
${num('target','Meta pessoal de água (ml)',p.target||2000,100,6000)}
<p>Ajuste a meta de água à sua orientação individual. Se estiver em gestação, amamentação, tratamento ou recuperação de lesão, valide o plano com um profissional antes de começar.</p>
<button class="primary">Salvar e ver análise</button></form>`)}
function updateProfile(){
let p={name:val('name').trim()||'Herói'}
for(let key of ['age','sex','weight','height','goal','level','load','diet','impact','target'])p[key]=n(key)
if(db.p?.level===p.level&&db.p.impact===p.impact&&((bmi()>=30)===(p.weight/(p.height/100)**2>=30)))p.variants=db.p.variants
db.p=p
db.weights=db.weights.filter(w=>w.date!=day())
db.weights.unshift({date:day(),weight:p.weight})
save();go(4)}
const bmi=()=>db.p.weight/(db.p.height/100)**2
function energy(){let p=db.p;return Math.round((10*p.weight+6.25*p.height-5*p.age+(p.sex?-161:5))*[1.2,1.375,1.55][p.load])}
function profile(){
let p=db.p
return `<h1>Meu perfil</h1>${!p?setup():`<section>${line(4,esc(p.name),goals[p.goal]+' · '+levels[p.level],btn('Editar','editProfile()'))}
<div class="grid"><div><small>Peso atual</small><h1>${p.weight} kg</h1></div><div><small>IMC estimado</small><h1>${bmi().toFixed(1)}</h1></div></div>
<p>O IMC relaciona peso e altura. Ele não mede gordura nem massa muscular.</p>
${line(6,energy()+' kcal/dia','Manutenção estimada · Mifflin–St Jeor × atividade')}
${line(1,focus(),low()?'Sem saltos · menor impacto':'Circuito com peso corporal')}
${btn('Meu treino','go(1)','primary') }${btn('Meu cardápio','menuPlan()','primary')}</section>
<h2>Evolução do peso</h2><section>${db.weights.map(w=>line(4,w.weight+' kg',dateLabel(w.date))).join('')}</section>`}
<p>Seus registros e miniaturas ficam neste aparelho. Desinstalar apaga os dados.</p>
${btn('Apagar meus dados','erase()','danger')}`}
function erase(){popup('Apagar tudo?',`<p>Você perderá seu perfil, registros e pontos definitivamente.</p>${btn('Apagar definitivamente','resetData()','danger')}`)}
function resetData(){db=blank();save();native?.steps(false);go(0)}
function setup(){return `<section><p>Informe suas medidas e seu objetivo para personalizar o plano.</p>${btn('Criar perfil','editProfile()','primary')}</section>`}
const active=()=>Math.round(total('minutes')+logs('train').reduce((a,l)=>a+l.seconds/60,0))
function sensorStatus(ok){on=ok;if($('#sensor'))$('#sensor').textContent=ok?'Desativar sensor':'Ativar sensor'}
function addSteps(v){db.steps[day()]=(db.steps[day()]||0)+v;save();if($('#steps'))$('#steps').textContent=db.steps[day()];if($('#count'))$('#count').value=db.steps[day()]}
function activity(){
popup('Atividade',`<p>Conta passos enquanto o app está visível. Você também pode copiar o total diário do relógio.</p>
<button id="sensor" onclick="native?native.steps(!on):toast('Disponível no APK')">${on?'Desativar sensor':'Ativar sensor'}</button>
<form onsubmit="event.preventDefault();setActivity()">
${num('count','Passos de hoje',db.steps[day()]||0,0,200000)}
${num('mins','Outros minutos ativos além do treino',total('minutes'),0,1440)}
<p>${db.p?'Gasto ativo aproximado de hoje: '+Math.round(active()*3*db.p.weight/60)+' kcal. Considera esforço médio de 4 MET, descontando repouso.':'Crie seu perfil para estimar o gasto ativo.'} Os passos ficam separados para evitar contar a mesma atividade duas vezes.</p>
<button class="primary">Atualizar atividade</button></form>`)}
function setActivity(){db.steps[day()]=Math.round(n('count'));db.logs=db.logs.filter(l=>l.date!=day()||l.kind!='minutes');db.logs.push({kind:'minutes',amount:n('mins'),date:day()});save();go(0)}
const moves=[
['Marcha no lugar','Alterne os pés e balance os braços em ritmo confortável.','Aquecimento'],
['Agachamento livre','Leve o quadril para trás. Mantenha os calcanhares apoiados e os joelhos na direção dos pés.','Pernas'],
['Flexão na parede','Apoie as mãos na parede na altura dos ombros. Aproxime o peito e empurre sem dobrar o quadril.','Peito e tríceps'],
['Ponte de glúteos','De costas, mantenha os pés no chão. Eleve o quadril até alinhar ombros, quadril e joelhos.','Glúteos'],
['Prancha de joelhos','Apoie antebraços e joelhos. Sustente o alinhamento dos ombros até os joelhos e respire.','Abdômen · isometria'],
['Flexão de braços','Mãos abaixo dos ombros. Desça o peito e empurre o chão, mantendo o corpo alinhado.','Peito e tríceps'],
['Flexão de joelhos','Apoie os joelhos e as mãos. Flexione os cotovelos e suba com tronco e quadril juntos.','Peito e tríceps'],
['Prancha frontal','Cotovelos sob os ombros. Apoie os pés e mantenha o quadril alinhado, respirando normalmente.','Abdômen · isometria'],
['Escalador controlado','Em prancha alta, traga um joelho de cada vez em direção ao peito. Mantenha o quadril estável.','Abdômen e ombros'],
['Marcha leve','Diminua o ritmo aos poucos. Relaxe os ombros e respire confortavelmente.','Volta à calma'],
['Avanço reverso','Dê um passo para trás e flexione os joelhos. Empurre o chão com o pé da frente para retornar. Alterne os lados.','Pernas e equilíbrio'],
['Agachamento com pausa','Desça de forma controlada e faça uma breve pausa antes de subir. Mantenha o pé todo no chão.','Pernas · controle'],
['Dead bug','De costas, estenda o braço e a perna oposta. Volte e troque de lado sem deixar a lombar arquear.','Estabilidade do tronco'],
['Flexão lenta','Desça em três segundos mantendo o tronco firme. Empurre o chão para subir e repita sem pressa.','Peito e tríceps · controle']]
const low=()=>db.p.impact||!db.p.level||bmi()>=30
const focus=()=>['Força e controle','Circuito de força','Resistência'][db.p.goal]
const progressions=[[2,6,5,13],[1,11,10],[4,7],[12,8]]
function plan(){
const {goal,level}=db.p
const defaults=[low()?2:level===1?6:5,low()?1:level===1?11:10,low()?4:7,low()?12:8]
const [push,squat,hold,core]=progressions.map((options,i)=>options.includes(db.p.variants?.[i])?db.p.variants[i]:defaults[i])
const list=[[push,squat,hold,3,core],[squat,push,core,3,hold],[core,squat,push,3,hold]][goal]
const rounds=level+1,secs=[[25,35,40],[25,30,35],[25,40,45]][goal][level],rest=[40,25,30][goal],seq=[[0,60]]
for(let r=0;r<rounds;r++)for(let i of list)seq.push([i,secs],[-1,rest])
seq.pop();seq.push([9,60]);return {list,rounds,secs,rest,seq}}
function preview(id){
let [name,cue,area]=moves[id]
let group=progressions.findIndex(g=>g.includes(id))
popup(name,`<p>${area} · Vista lateral</p>${demonstration(id)}
${[4,7].includes(id)?'<b>Posição estática</b>':`<div class="row">${btn('Pausar',"demoControl(this,'pause')")}${btn('Câmera lenta',"demoControl(this,'slow')")}</div>`}
<section>${cue}</section>
${group<0?'':`<h2>Escolha sua variação</h2><div class="options">${progressions[group].map(i=>btn(moves[i][0],`preview(${i})`,i===id?'chosen':'')).join('')}</div>
${plan().list.includes(id)?btn('Voltar ao treino','closePop()','primary'):btn('Usar esta variação',`choose(${group},${id})`,'primary')}`}`)
animateDemo()}
function choose(group,id){
db.p.variants={...db.p.variants,[group]:id};save();closePop();render();toast('Variação salva')}
function workout(){
if(!db.p)return setup()
let {list,rounds,secs,rest,seq}=plan()
return `<h1>Calistenia em casa</h1><section class="quest">${hero}<span class="tag">${levels[db.p.level]}</span><h1>${focus()}</h1><p>${Math.ceil(seq.reduce((a,x)=>a+x[1],0)/60)} min · ${rounds}x circuito</p>${total('train')?btn('Missão concluída ✓','go(3)','mint'):btn('Iniciar treino','start()','mint')}</section>
<h2>Seu circuito</h2><p>Toque em Ver para estudar o movimento ou escolher uma variação. Faça as repetições com controle, no seu ritmo.</p>
<section>${[0,...list,9].map((id,k)=>`<div class="line"><span class="icon">${k===0||k===6?ic(8):k}</span><div class="grow"><b>${moves[id][0]}</b><br><small>${k===0||k===6?60:secs}s · ${moves[id][2]}</small></div>${btn('▷ Ver',`preview(${id})`)}</div>`).join('')}</section>
<p>${rest}s de descanso entre exercícios. Aqueça antes de começar e faça pausas extras quando precisar. Treine em dias alternados. Pare se sentir dor ou tontura.</p>`}
function start(){session={seq:plan().seq,index:0,t:0,seconds:0,last:Date.now(),paused:false};render();scrollTo(0,0)}
function training(){
let s=session,[i,len]=s.seq[s.index],next=s.seq[s.index+1]?.[0],id=i<0?next:i
return `<section class="center live"><div class="row"><small>${i<0?'Descanso':'Etapa '+(s.index+1)+' de '+s.seq.length}</small><strong class="clock">${Math.ceil(len-s.t)}s</strong></div>${bar(s.index+1,s.seq.length)}
${i<0?'<small>A seguir</small>':''}<h2>${moves[id][0]}</h2>${demonstration(id)}<p>${moves[id][1]}</p>
${btn(s.paused?'Continuar':'Pausar','pause()','primary')}${btn('Sair do treino','stopWorkout()','danger')}</section>`}
function pause(){session.paused=!session.paused;session.last=Date.now();render()}
function stopWorkout(){session.paused=true;render();popup('Encerrar treino?',`<p>A sessão incompleta não rende XP.</p>${btn('Sair','session=null;go(1)','danger')}`)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session&&!session.paused)pause()})
function tick(){
if(day()!=shown&&!session&&modal.hidden)render()
let s=session;if(!s||s.paused)return
let delta=Math.min(1,(Date.now()-s.last)/1000);s.last=Date.now()
let [i,len]=s.seq[s.index];if(i>=0)s.seconds+=Math.min(delta,len-s.t)
s.t+=delta;if(s.t<len){$('.clock').textContent=Math.ceil(len-s.t)+'s';return}
s.index++;s.t=0
if(s.index==s.seq.length){
db.logs.push({date:day(),kind:'train',seconds:Math.round(s.seconds),amount:1});session=null;save();go(3);toast('Missão cumprida! +50 XP')
}else render()}
setInterval(tick,200)
const dateLabel=d=>d.split('-').reverse().join('/')
function rank(pts){
let sorted=days().filter(xp).sort((a,b)=>xp(b)-xp(a))
let runs=db.logs.filter(l=>l.kind=='train')
return `<h1>Ranking pessoal</h1><section class="quest">${hero}<span class="tag">Liga ${['Bronze','Prata','Ouro','Diamante'][Math.min(3,Math.floor(pts/500))]}</span><h1>${pts} XP</h1><p>Nível ${1+Math.floor(pts/250)} · ${streak()} dias em sequência</p>${btn('Ver missões','go(0)','mint')}</section>
<h2>Últimos 7 dias</h2><section class="week">${Array.from({length:7},(_,k)=>day(k-6)).map(d=>`<div>${['D','S','T','Q','Q','S','S'][new Date(d+'T12:00').getDay()]}<b class="${xp(d)?'done':''}">${d.slice(-2)}</b></div>`).join('')}</section>
<h2>Recordes</h2><section>${line(7,Math.max(0,...Object.values(db.steps))+' passos','Melhor dia') }${line(1,Math.max(0,...runs.map(l=>l.seconds))+' s ativos','Treino mais longo · '+runs.length+' concluídos')}</section>
<h2>Seus melhores dias</h2><section>${sorted.slice(0,10).map((d,i)=>line(3,(i+1)+'º · '+dateLabel(d),xp(d)+' XP')).join('')||'Complete uma missão para entrar no ranking.'}</section>`}

const foods='Torta de maçã:237|Costela suína:300|Baklava:430|Carpaccio bovino:150|Tártaro bovino:210|Salada de beterraba:90|Beignet:350|Bibimbap:145|Pudim de pão:180|Burrito de café da manhã:220|Bruschetta:190|Salada Caesar:170|Cannoli:340|Salada caprese:160|Bolo de cenoura:380|Ceviche:90|Cheesecake:320|Tábua de queijos:350|Curry de frango:165|Quesadilla de frango:230|Asinha de frango:270|Bolo de chocolate:370|Mousse de chocolate:230|Churros:350|Sopa de mariscos:90|Sanduíche club:240|Bolinho de caranguejo:240|Crème brûlée:290|Croque madame:270|Cupcake:320|Ovo recheado:200|Donut:420|Guioza:190|Edamame:121|Ovos beneditinos:240|Escargot:160|Falafel:330|Filé mignon:220|Peixe com batatas:220|Foie gras:460|Batata frita:312|Sopa de cebola:85|Rabanada:230|Lula frita:240|Arroz frito:170|Frozen yogurt:130|Pão de alho:350|Nhoque:155|Salada grega:110|Queijo quente:320|Salmão grelhado:210|Guacamole:150|Gyoza:190|Hambúrguer:255|Sopa oriental:55|Cachorro-quente:290|Huevos rancheros:150|Homus:166|Sorvete:210|Lasanha:160|Bisque de lagosta:110|Sanduíche de lagosta:230|Macarrão com queijo:165|Macarons:430|Sopa de missô:35|Mexilhões:150|Okonomiyaki:190|Omelete:155|Anéis de cebola:330|Ostras:68|Pad thai:180|Paella:150|Panquecas:225|Panna cotta:250|Pato à Pequim:330|Pho:70|Pizza:266|Costeleta suína:230|Poutine:240|Costela bovina:330|Sanduíche de porco:260|Ramen:95|Ravióli:170|Bolo red velvet:370|Risoto:165|Samosa:290|Sashimi:145|Vieiras:110|Salada de algas:75|Camarão com grãos:150|Espaguete à bolonhesa:160|Espaguete à carbonara:220|Rolinho primavera:220|Bife:230|Bolo de morango:280|Sushi:150|Tacos:220|Takoyaki:200|Tiramisù:280|Tártaro de atum:150|Waffle:290|Frango grelhado:165|Arroz cozido:130|Feijão cozido:76|Banana:89|Ovo cozido:155|Pão francês:300|Batata cozida:86|Aveia:389|Maçã:52|Tofu:100|Lentilha cozida:116|Iogurte natural:61|Leite:61|Amendoim:567|Legumes:40|Azeite:884'.split('|').map(x=>x.split(':'))
function nutrition(){
let p=db.p,w=total('water'),f=total('food')
return `<h1>Nutrição</h1><section>${line(2,f+' kcal','Consumo estimado de hoje',btn(ic(11),'entry(0)'))}
${line(5,w+' ml',p?'Meta de '+p.target+' ml':'Água de hoje',btn(ic(11),'entry(1)'))}${p?bar(w,p.target):''}
${btn('Ver cardápio','menuPlan()','primary')}</section>
<h2>Diário</h2>${days().map(d=>{
let items=db.logs.filter(l=>l.date==d&&['food','water'].includes(l.kind)).sort((a,b)=>b.time.localeCompare(a.time))
return items.length?`<section><b>${dateLabel(d)}</b>${items.map(l=>`<div class="line">${l.photo?`<img src="data:image/jpeg;base64,${l.photo}">`:ic(l.kind=='food'?2:5)}<div class="grow"><b>${esc(l.name)}</b><br><small>${l.time} · ${l.amount} ${l.kind=='food'?'kcal':'ml'}</small></div>${btn(ic(13),`removeLog(${db.logs.indexOf(l)})`)}</div>`).join('')}</section>`:''}).join('')||'<p>Use + para registrar uma refeição ou água.</p>'}`}
function removeLog(i){popup('Excluir registro?',btn('Confirmar exclusão',`db.logs.splice(${i},1);save();go(2)`,'danger'))}
let photo='',waterMode=false
function entry(w){
waterMode=w;photo=''
popup(w?'Registrar água':'Nova refeição',`<p>${w?'Anexe a foto do copo e confirme o volume. Água pura tem 0 kcal.':'Selecione uma foto da galeria. A IA sugere um prato entre 101 opções. Confirme o nome e a quantidade. Para pratos mistos, registre cada item separadamente.'}</p>
${btn(ic(12)+' Escolher foto',`native?native.photo(${!w}):toast('Disponível no APK')`)}
<div id="preview"></div>
<form onsubmit="event.preventDefault();addEntry()">
${field('when','Data de consumo',day(),'date','max="'+day()+'"')}${field('time','Horário de consumo',now(),'time')}
${w?num('ml','Volume (ml)',250,1,5000):`<label>Referência por 100 g<select id="ref" onchange="fillFood(n('ref'))"><option value="-1">Personalizado</option>${foods.map(([name],i)=>`<option value="${i}">${name}</option>`).sort((a,b)=>a.split('>')[1].localeCompare(b.split('>')[1])).join('')}</select></label>
${field('dish','Alimento','','text','maxlength="65"')}
<div class="grid">${num('grams','Porção (g)',100,1,5000)}${num('density','Kcal / 100 g','',0,950)}</div>
<p id="calc">Valores aproximados. Confira o rótulo ou a receita.</p>
${num('kcal','Total estimado (kcal)',0,0,15000)}`}
<button class="primary" id="submit">Confirmar registro</button></form>`)
if(!w)$('#grams').oninput=$('#density').oninput=recalc
if(!w)$('#density').required=false
}
function recalc(){$('#kcal').value=Math.round(n('grams')*n('density')/100)}
function fillFood(i){$('#dish').value=foods[i]?.[0]||'';$('#density').value=foods[i]?.[1]||'';recalc()}
function busyPhoto(){if($('#preview')){$('#preview').textContent='Processando no aparelho…';$('#submit').disabled=true}}
function gotPhoto(pic,i,stamp){
if(!$('#preview'))return
if(stamp && stamp.slice(0,10)<=day()){$('#when').value=stamp.slice(0,10);$('#time').value=stamp.slice(11);toast('Horário da foto preenchido. Confira a data.')}
photo=pic;$('#submit').disabled=false
$('#preview').innerHTML=pic?`<div class="line"><img src="data:image/jpeg;base64,${pic}">${i>=0?'Sugestão da IA · confira antes de salvar':'Foto anexada'}</div>`:'Foto inválida'
if(!waterMode&&i>=0){$('#ref').value=i;fillFood(i)}
}
function addEntry(){
let w=waterMode
db.logs.push({date:val('when'),time:val('time'),photo,kind:w?'water':'food',name:w?'Água':val('dish')+' · '+n('grams')+' g',amount:n(w?'ml':'kcal')})
save();go(2);toast('Registro salvo')}
function menuPlan(){
let p=db.p;if(!p)return editProfile()
let factor=energy()/2050
let protein=['Frango grelhado','Ovo cozido','Tofu'][p.diet]
let meals=[
[['Aveia',55],['Banana',110],[p.diet==2?'Tofu':'Iogurte natural',160],['Amendoim',15]],
[['Arroz cozido',150],['Feijão cozido',130],[protein,p.diet==2?180:120],['Legumes',160],['Azeite',10]],
[['Maçã',150],['Amendoim',25],['Banana',100]],
[['Batata cozida',220],['Lentilha cozida',150],[protein,p.diet==2?150:100],['Legumes',150],['Azeite',10]]]
if(p.goal==0)meals[2].push(['Aveia',35])
if(p.goal==1&&bmi()>=25){meals[1][0][1]=110;meals[2].pop();meals[3][0][1]=165}
let sum=0
let html=meals.map((meal,i)=>{
let kcal=0
let rows=meal.map(([item,g])=>{let grams=Math.round(g*factor/5)*5;kcal+=grams*foods.find(x=>x[0]==item)[1]/100;return `<div class="row"><span>${item}</span><b>${grams} g</b></div>`}).join('')
sum+=Math.round(kcal);return `<section><h3>${['Café da manhã','Almoço','Lanche','Jantar'][i]} · ${Math.round(kcal)} kcal</h3>${rows}</section>`}).join('')
popup('Cardápio do dia',`<p>${goals[p.goal]} · Exemplo de ${sum} kcal. Porções aproximadas pela manutenção estimada de ${energy()} kcal e seu objetivo.</p>
<p>Não é prescrição. Confira alergênicos e valide as porções com nutricionista. O app não avalia doenças, deficiências ou restrições clínicas.</p>${html}${btn('Editar preferências','editProfile()')}`)}
render()


