const c=document.getElementById('globe'),x=c.getContext('2d'),S=600;c.width=c.height=S;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pts=Array.from({length:110},(_,i)=>{const y=1-2*(i+.5)/110,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
function draw(t){
  const a=t/6000;x.clearRect(0,0,S,S);
  const p=pts.map(([X,Y,Z])=>{const u=X*Math.cos(a)-Z*Math.sin(a),w=X*Math.sin(a)+Z*Math.cos(a);return[S/2+u*240,S/2+Y*240,w]});
  p.forEach((m,i)=>{
    for(let j=i+1;j<p.length;j++){const n=p[j],d=Math.hypot(m[0]-n[0],m[1]-n[1]);
      if(d<75){x.strokeStyle=`rgba(47,75,255,${(1-d/75)*.35})`;x.beginPath();x.moveTo(m[0],m[1]);x.lineTo(n[0],n[1]);x.stroke()}}
    x.fillStyle=m[2]>0?'#2f4bff':'#00c2d7';x.beginPath();x.arc(m[0],m[1],3+m[2]*1.5,0,7);x.fill();
  });
  if(!still)requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
