// Side-view articulated figure. Positions use a 300 × 190 coordinate system.
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
function joint(a,b,r,sign){
  const [x,y]=mix(a,b,.5),dx=b[0]-a[0],dy=b[1]-a[1]
  const d=Math.max(.01,Math.hypot(dx,dy))
  const k=sign*Math.sqrt(Math.max(0,r*r-d*d/4))/d
  return [x-dy*k,y+dx*k]
}
function pose(id,t){
  const u=(1-Math.cos(t*2*Math.PI))/2
  const wave=Math.sin(2*Math.PI*t)
  let hip=[140,94],shoulder=[140,44],arms=[],legs=[],face=1
  const limb=(a,b,r,s)=>[joint(a,b,r,s),b]
  const parallel=(set,points)=>set.push(points,points)
  if(id===0||id===9){
    for(const side of [-1,1]){
      let v=side*wave, lift=Math.max(0,v)*(id===9?.35:1)
      let knee=[140+31*lift,129-18*lift]
      legs.push([knee,[140+23*lift,164-19*lift]])
      let elbow=[140-16*v,69-5*Math.abs(v)]
      arms.push([elbow,[elbow[0]+22,elbow[1]+12+10*v]])
    }
  }else if(id===1||id===10||id===11){
    let split=id===10,depth=id===11?Math.min(1,u*1.22):u
    hip=mix([140,94],split?[115,128]:[117,125],depth)
    shoulder=mix([140,44],split?[119,78]:[143,82],depth)
    for(let side of [-1,1]){
      let back=split&&side===-1
      let ankle=back?mix([140,164],[64,154],depth):[140,164]
      legs.push(limb(hip,ankle,35,-1))
    }
    parallel(arms,limb(shoulder,[shoulder[0]+48,shoulder[1]+4],24,1))
  }else if(id===2){
    const ang=.22+.26*u
    hip=[96+70*Math.sin(ang),164-70*Math.cos(ang)]
    shoulder=[96+120*Math.sin(ang),164-120*Math.cos(ang)]
    parallel(legs,[mix(hip,[96,164],.5),[96,164]])
    parallel(arms,limb(shoulder,[170,51],24,1))
  }else if(id===3||id===12){
    face=1
    shoulder=[102,159]
    hip=id===3?[102+Math.sqrt(2500-400*u*u),159-20*u]:[152,159]
    if(id===3){
      parallel(legs,limb(hip,[181,161],35,1))
      parallel(arms,[[126,164],[150,165]])
    }else for(let side of [-1,1]){
      const e=Math.max(0,wave*side),f=Math.max(0,-wave*side)
      const knee=[152+34*Math.sin(1.25*e),159-34*Math.cos(1.25*e)]
      legs.push([knee,[knee[0]+34,knee[1]]])
      const hand=[102-48*Math.sin(1.4*f),159-48*Math.cos(1.4*f)]
      arms.push([mix(shoulder,hand,.5),hand])
    }
  }else{
    let kneel=id===4||id===6,plank=id===4||id===7
    let y=plank?140:117+([5,6,13].includes(id)?32*(id===13?(t%1<.6?(1-Math.cos(Math.PI*(t%1)/.6))/2:(1+Math.cos(Math.PI*((t%1)-.6)/.4))/2):u):0)
    const base=kneel?[99,163]:[65,158],length=kneel?85:120
    shoulder=[base[0]+Math.sqrt(length**2-(y-base[1])**2),y]
    hip=mix(shoulder,base,50/length)
    if(plank)parallel(arms,[[shoulder[0],164],[shoulder[0]+25,164]])
    else parallel(arms,limb(shoulder,[176,165],24,1))
    for(let side of [-1,1]){
      let drive=id===8?Math.max(0,wave*side):0
      if(kneel)legs.push([base,[66,152]])
      else if(drive){
        let angle=Math.atan2(base[1]-hip[1],base[0]-hip[0])
        let k=[hip[0]+35*Math.cos(angle-1.97*drive),hip[1]+35*Math.sin(angle-1.97*drive)]
        legs.push([k,[k[0]-34,Math.min(157,k[1]+9*(1-drive))]])
      }else legs.push([mix(hip,base,.5),base])
    }
  }
  return {hip,shoulder,arms,legs,face}
}
function draw(canvas,id,t){
  const g=canvas.getContext('2d')
  g.setTransform(3,0,0,3,0,0)
  g.clearRect(0,0,300,190)
  g.lineCap=g.lineJoin='round'
  function stroke(color,w,...points){
    g.beginPath();g.strokeStyle=color;g.lineWidth=w
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()
  }
  function dot(p,r,c){g.fillStyle=c;g.beginPath();g.arc(...p,r,0,Math.PI*2);g.fill()}
  const ink='#252749',mint='#21bf98',purple='#6744da'
  const {hip:h,shoulder:s,legs,arms,face}=pose(id,t)
  stroke('#c4bbea',3,[23,171],[277,171])
  if(id===2)stroke('#8773d7',5,[177,19],[177,170])
  function leg(i){
    let [k,a]=legs[i]
    stroke(i?ink:'#696c91',12,h,k,a)
    stroke(i?purple:'#9481d8',14,h,mix(h,k,.68))
    const foot=[5,7,8,13].includes(id)?[a[0]+4,a[1]+9]:id===10&&!i?[a[0]+10,a[1]+10]:[a[0]+11,a[1]+2]
    stroke(i?mint:'#659b9a',8,a,foot)
  }
  function arm(i){
    const [e,w]=arms[i]
    stroke(i?ink:'#696c91',9,s,e,w)
    stroke(i?mint:'#659b9a',12,s,mix(s,e,.5))
    dot(w,5,i?'#ec9b62':'#c68051')
  }
  arm(0);leg(0)
  const head=id===3?[81,159]:mix(h,s,1.43)
  stroke(ink,10,s,head)
  leg(1)
  stroke(purple,21,h,s)
  stroke('#8261fb',20,mix(h,s,.48),s)
  dot(head,11,ink)
  const direction=Math.atan2(s[1]-h[1],s[0]-h[0])+face*Math.PI/2
  const forward=[Math.cos(direction),Math.sin(direction)]
  const visor=[head[0]+forward[0]*6,head[1]+forward[1]*6]
  stroke('#71ffd2',6,visor,[visor[0]+forward[0]*4,visor[1]+forward[1]*4])
  arm(1)
}
function demonstration(id){
  return '<canvas class="demo" width="900" height="570" data-move="'+id+'" aria-label="'+moves[id][0]+' de perfil"></canvas>'
}
function animateDemo(){
  const c=document.querySelector('canvas.demo')
  if(!c)return
  const id=+c.dataset.move
  let last=performance.now(),time=0
  function frame(now){
    if(!c.isConnected)return
    if(c.dataset.pause!=='yes'&&!session?.paused){
      time+=(now-last)*(c.dataset.slow==='yes'?.5:1)
    }
    last=now
    draw(c,id,time/([11,13].includes(id)?5200:id===0?1900:3400))
    if(id!==4&&id!==7)requestAnimationFrame(frame)
  }
  frame(last)
}
function demoControl(button,key){
  const c=$('canvas.demo'),yes=c.dataset[key]!=='yes'
  c.dataset[key]=yes?'yes':'no'
  button.textContent=key==='pause'?(yes?'Reproduzir':'Pausar'):(yes?'Velocidade normal':'Câmera lenta')
}
