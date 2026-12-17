type Point = [number, number, number]
type Panel = () => void
const tau = 2 * Math.PI
const colors = ['#c8f542', '#7eeaff', '#d1abff', '#ffb378', '#95afff', '#82f6bd', '#c8f542']

// Orthographic projection. Each face has its own local drawing plane.
export function drawScene(c: CanvasRenderingContext2D, scene: number, t: number, dx: number, dy: number) {
  const accent = colors[scene] || colors[0]
  const angle = .48 + .14 * Math.sin(t * .85) + dx * .23
  const pitch = .37 + .06 * Math.cos(t) - dy * .085
  const a = Math.cos(angle), b = Math.sin(angle), h = Math.cos(pitch), v = Math.sin(pitch)
  function point([x,y,z]: Point) { return [x*a-z*b, y*h + (x*b+z*a)*v] as const }
  function panel(p: Point, plane: 'front'|'side'|'top', paint: Panel) {
    c.save()
    const [u,w] = point(p)
    if (plane === 'top') c.transform(a,b*v,-b,a*v,u,w)
    else if (plane === 'front') c.transform(a,b*v,0,h,u,w)
    else c.transform(b,-a*v,0,h,u,w)
    paint()
    c.restore()
  }
  function rect(x:number,y:number,w:number,d:number,color:string,r=0) {
    c.beginPath()
    if (typeof c.roundRect === 'function') c.roundRect(x,y,w,d,r)
    else c.rect(x,y,w,d)
    c.fillStyle=color
    c.fill()
  }
  function orb(x:number,y:number,r:number,col:string) {
    c.fillStyle=col
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fill()
  }
  function light(x:number,y:number,r:number,col:string) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,col+'75')
    g.addColorStop(1,col+'00')
    c.fillStyle=g
    c.fillRect(x-r,y-r,2*r,2*r)
  }
  function block(x:number,y:number,z:number,w:number,d:number,depth:number,tint=false) {
    function face(width:number,height:number,start:string,end:string) {
      const g=c.createLinearGradient(0,0,width,height)
      g.addColorStop(0,start)
      g.addColorStop(1,end)
      c.fillStyle=g
      c.fillRect(0,0,width,height)
      c.strokeStyle=tint ? '#f6ffffaa' : '#c6edff66'
      c.lineWidth=.85
      c.strokeRect(0,0,width,height)
    }
    panel([x+w,y,z],'side',()=>face(depth,d,tint?accent:'#384551','#10151f'))
    panel([x,y,z-depth],'top',()=>face(w,depth,tint?'#ffffff':'#81909b',tint?accent:'#28313b'))
    panel([x,y,z],'front',()=>face(w,d,tint?accent:'#37424d',tint?accent+'88':'#0c1219'))
  }
  function fan(x:number,y:number,r:number) {
    c.save()
    c.translate(x,y)
    orb(0,0,r+3,'#090f13')
    light(0,0,r*1.7,accent)
    orb(0,0,r,accent)
    orb(0,0,r*.92,'#15232a')
    c.rotate(t*2)
    for(let i=0;i<9;i++){
      c.rotate(tau/9)
      c.beginPath()
      c.moveTo(0,0)
      c.quadraticCurveTo(-r*.45,-r*.6,0,-r*.87)
      c.lineTo(r*.32,-r*.78)
      c.quadraticCurveTo(-r*.12,-r*.48,0,0)
      c.fillStyle=accent+'b0'
      c.fill()
    }
    orb(0,0,r*.26,'#0d141b')
    orb(0,0,r*.13,'#def7f7')
    c.restore()
  }
  function windowUI(w:number,d:number) {
    rect(0,0,w,d,'#0b131d',4)
    rect(0,0,w,15,'#2e3a48',3)
    for(let i=0;i<3;i++)orb(9+i*7,7,2,i===0?accent:'#819099')
    rect(10,25,w*.26,d-35,'#1e2c39',3)
    for(let i=0;i<5;i++)rect(15,32+i*11,20+i%2*9,3,i===0?accent:'#647483',1)
    for(let i=0;i<4;i++){
      const x=w*.35, y=25+i*(d-28)/4
      const checked=(t*1.4)%5>i
      rect(x,y,w*.6,(d-28)/4-4,checked?accent+'18':'#21313f',2)
      rect(x+5,y+5,7,7,checked?accent:'#708198',2)
      rect(x+19,y+6,w*(.18+i%2*.13),4,'#aebcca',2)
      rect(w*.81,y+6,w*.1,4,accent,1)
    }
    rect(3,16+(d-18)*(.5+.48*Math.sin(t*1.7)),w-6,1.5,accent+'9c')
  }
  const bob = Math.sin(t*1.5)*4
  c.translate(0,bob)
  if(scene===0){
    // Desktop, tower, illuminated fans and keyboard
    block(-102,70,21,113,6,54)
    block(-59,16,4,27,57,15)
    block(87,-69,4,63,135,87)
    panel([87,-69,4],'front',()=>{
      rect(5,5,53,125,'#111a20',3)
      fan(31,36,21)
      fan(31,88,21)
      rect(10,121,40,2,accent,1)
    })
    panel([150,-69,4],'side',()=>{
      rect(5,6,77,122,'#0a1019',4)
      fan(55,31,17)
      rect(12,65,63,9,'#435464')
      rect(12,65,63,2,accent)
      for(let i=0;i<6;i++)rect(15+i*10,96,4,24,'#374653')
    })
    block(-160,-103,17,221,142,12)
    panel([-153,-96,17],'front',()=>windowUI(207,125))
    block(-107,71,98,157,7,46)
    panel([-107,71,52],'top',()=>{
      for(let row=0;row<4;row++) for(let k=0;k<15;k++){
        rect(4+k*10,3+row*10,8,8,(k+row*2)===Math.floor(t*7)%22 ? accent:'#0e1620',1)
      }
    })
    block(73,68,84,22,10,32)
    panel([73,68,52],'top',()=>rect(10,5,2,10,accent))
    for(let i=0;i<3;i++) {
      const progress=(t*.27+i/3)%1
      const x=-174+progress*194,y=-76-Math.sin(progress*Math.PI)*48
      block(x,y,62,17,17,17,true)
    }
  } else if(scene===1){
    for(let i=2;i>=0;i--){
      const y=-42-i*(10+Math.sin(t)*3)
      block(-90,y,20-i*27,148,100,5,i===2)
      if(i===0)panel([-86,y+4,20],'front',()=>windowUI(140,92))
    }
  } else if(scene===2){
    for(let i=0;i<3;i++){
      const x=-100+i*80, y=-16+Math.sin(t*2-i)*10
      block(x,y,20,40,40,40)
      panel([x,y,20],'front',()=>fan(20,20,12))
      if(i<2)for(let j=0;j<4;j++){
        const p=(j/4+t*.5)%1
        const [u,w]=point([x+40+p*40,y+18,0])
        orb(u,w,2+p*2,accent)
      }
    }
  } else if(scene===3){
    for(let i=0;i<3;i++){
      const y=38-i*(40+7*Math.sin(t*1.6))
      block(-50,y,50,100,13,100)
      panel([-50,y,50],'front',()=>{
        rect(6,5,45,3,accent)
        for(let n=0;n<3;n++)orb(76+n*7,6,2,n===Math.floor(t*3)%3?accent:'#788088')
      })
      panel([-50,y,-50],'top',()=>{rect(8,8,84,84,'#17212c');rect(27,27,46,46,accent,3)})
    }
  } else if(scene===4){
    const points: Point[]=[]
    for(let i=0;i<10;i++)for(let j=0;j<16;j++){
      const u=i*Math.PI/10+.15,w=j*tau/16+t*.45
      const radius=62+Math.sin(3*w+t+u*4)*6
      points.push([Math.sin(u)*Math.cos(w)*radius,Math.cos(u)*radius,Math.sin(u)*Math.sin(w)*radius])
    }
    light(0,0,75,accent)
    points.forEach((p,i)=>{
      const [x,y]=point(p)
      c.beginPath()
      for(const n of [points[i%16===15?i-15:i+1],points[i+16]])if(n){c.moveTo(x,y);c.lineTo(...point(n))}
      c.strokeStyle=accent+'65'
      c.lineWidth=.75
      c.stroke()
      orb(x,y,1.4+p[2]*.011,accent)
    })
  } else if(scene===5){
    for(let i=0;i<5;i++){
      const d=22+22*i+14*Math.sin(t*2+i)
      block(-90+i*37,41-d,13,24,d,26,i===4)
      orb(...point([-78+i*37,28-d,0]),2,accent)
    }
  } else {
    for(let i=0;i<3;i++){
      c.save()
      c.rotate(t*.32+i*tau/3)
      c.beginPath()
      c.ellipse(0,0,87,34,0,0,tau)
      c.strokeStyle=accent+'a0'
      c.lineWidth=1.3
      c.stroke()
      const x=87*Math.cos(t*1.4+i),y=34*Math.sin(t*1.4+i)
      light(x,y,17,accent)
      orb(x,y,4,accent)
      c.restore()
    }
    block(-15,-15,15,30,30,30,true)
  }
}
