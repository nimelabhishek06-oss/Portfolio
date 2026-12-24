// Original character tiles extracted from the supplied background image.
const tileData = [{"file":"tile-0.png","x":0.46656,"y":0.06625,"w":0.105,"h":0.13333},{"file":"tile-1.png","x":0.89969,"y":0.14292,"w":0.14875,"h":0.19833},{"file":"tile-2.png","x":0.09156,"y":0.17458,"w":0.1625,"h":0.21667},{"file":"tile-3.png","x":0.06188,"y":0.74542,"w":0.12438,"h":0.17667},{"file":"tile-4.png","x":0.92563,"y":0.79458,"w":0.14813,"h":0.23333},{"file":"tile-5.png","x":0.24969,"y":0.91417,"w":0.13625,"h":0.17083},{"file":"tile-6.png","x":0.74719,"y":0.92333,"w":0.135,"h":0.1525}];
(() => {
  const field=document.getElementById("tile-field");
  const hero=field.parentElement;
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  let moving=!preference.matches, targetX=0, targetY=0, x=0, y=0, frame=0;
  const sprites=tileData.map((tile,i)=>{
    const wrap=document.createElement("div");
    wrap.className="tile-sprite";
    wrap.style.left=(tile.x*100)+"%";
    wrap.style.top=(tile.y*100)+"%";
    wrap.style.setProperty("--duration",(4+i*.43)+"s");
    wrap.style.setProperty("--delay",(-i*.71)+"s");
    const image=document.createElement("img");
    image.src="tiles/"+tile.file;image.alt="";image.draggable=false;
    wrap.append(image);field.append(wrap);
    return {wrap,tile};
  });
  function resize(){
    const {width,height}=hero.getBoundingClientRect();
    sprites.forEach(({wrap,tile})=>{
      const widthPx=Math.min(width*tile.w,height*tile.w*4/3);
      wrap.style.width=widthPx+"px";
    });
  }
  function animate(){
    frame=0;
    if(!moving)return;
    x+=(targetX-x)*.075;y+=(targetY-y)*.075;
    field.style.setProperty("--pointer-x",x+"px");
    field.style.setProperty("--pointer-y",y+"px");
    frame=requestAnimationFrame(animate);
  }
  function setMotion(value){
    moving=value;
    field.classList.toggle("paused",!moving);
    if(moving && !frame)frame=requestAnimationFrame(animate);
    if(!moving){cancelAnimationFrame(frame);frame=0;field.style.setProperty("--pointer-x","0px");field.style.setProperty("--pointer-y","0px");}
  }
  hero.addEventListener("pointermove",e=>{
    if(!moving)return;
    const r=hero.getBoundingClientRect();
    targetX=((e.clientX-r.left)/r.width-.5)*18;
    targetY=((e.clientY-r.top)/r.height-.5)*18;
  });
  hero.addEventListener("pointerleave",()=>{targetX=0;targetY=0;});
  preference.addEventListener("change",e=>setMotion(!e.matches));
  new ResizeObserver(resize).observe(hero);
  resize();setMotion(moving);
})();