import * as THREE from '../assets/vendor/three/three.module.min.js';
import { createCrest, CREST_MOTION } from './entrada-crest.js?v=20261104-3';

// Original, lightweight garment geometry. No scanned/manufacturer models.
export async function mountScene(host, config, initiallyPaused, onFailure) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 3, -3, .1, 50);
  camera.position.set(0, 0, 12);
  const light = (color, power, x, y, z) => {
    const l = new THREE.DirectionalLight(color, power); l.position.set(x,y,z); scene.add(l);
  };
  scene.add(new THREE.HemisphereLight(0xe9f5ff, 0x17262d, 2.3));
  light(0xffe6b4, 3.2, -4, 5, 6);
  light(0x99cfff, 3.5, 5, 3, -2);
  light(0xffffff, 1.1, 2, 0, 6);
  const crestKey = new THREE.DirectionalLight(0xffdf9b, 2.2);
  scene.add(crestKey);scene.add(crestKey.target);
  crestKey.castShadow=true;crestKey.shadow.mapSize.set(1024,1024);
  Object.assign(crestKey.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:12});
  crestKey.shadow.normalBias=.012;crestKey.shadow.bias=-.0003;

  const loader = new THREE.TextureLoader();
  const textures = new Map();
  async function texture(url) {
    if (!textures.has(url)) textures.set(url, loader.loadAsync(url).then(t => {t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); return t;}));
    return textures.get(url);
  }
  // Texture-coordinate framing only; source crest and sponsor files stay intact.
  const crestTexture = (await texture(config.crest)).clone();
  crestTexture.repeat.set(.64, .59); crestTexture.offset.set(.18, .24); crestTexture.needsUpdate = true;
  const cloth = color => new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: .02, side: THREE.DoubleSide });
  function mesh(geometry, material, parent, x=0, y=0, z=0) {
    const m = new THREE.Mesh(geometry, material); m.position.set(x,y,z); parent.add(m); return m;
  }
  function tube(rings, mat, parent) {
    const pos=[],uv=[],idx=[],segments=56;
    rings.forEach(([y,w,d],row)=>{
      for(let i=0;i<=segments;i++) {
        const a=i/segments*Math.PI*2;
        const fold=(Math.sin(a*9+y*2.5)*.009 + Math.sin(a*17-y*3)*.004) * (1-row/rings.length*.4);
        pos.push(Math.sin(a)*(w+fold),y,Math.cos(a)*(d+fold)); uv.push(i/segments,row/(rings.length-1));
        if(row<rings.length-1&&i<segments){const n=row*(segments+1)+i; idx.push(n,n+segments+1,n+1,n+1,n+segments+1,n+segments+2);}
      }
    });
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    return mesh(g,mat,parent);
  }
  function labelMap(text, color, size=96, square=false) {
    const c=document.createElement('canvas'); c.width=square?256:1024;c.height=256;
    const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.font=`800 ${size}px Arial, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,c.width/2,138);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
  }
  function decal(map,w,h,parent,x,y,z) {
    return mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),parent,x,y,z);
  }
  function polygon(points,material,parent,z) {
    const s=new THREE.Shape(); points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
    return mesh(new THREE.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2,steps:1}),material,parent,0,0,z);
  }
  async function kit(data) {
    const group=new THREE.Group(); scene.add(group);
    const fabric=cloth(data.base),trim=cloth(data.trim),dark=cloth('#10151d');
    // Full elliptical torso, rounded shoulder taper, subtle woven folds.
    const rings=[];
    for(let i=0;i<=28;i++){
      const t=i/28,y=-.28+t*1.85;
      const width=t<.78?.57-.04*Math.sin(t*Math.PI*1.8):.66-(t-.78)*1.5;
      const depth=.215+.025*Math.sin(t*Math.PI);
      rings.push([y,width,depth]);
    }
    tube(rings,fabric,group);
    for(const side of [-1,1]) {
      const sleeve=new THREE.Group(); sleeve.position.set(side*.53,1.18,0);sleeve.rotation.z=side*.84;group.add(sleeve);
      const sr=[];for(let i=0;i<=12;i++){const t=i/12;sr.push([-.69+t*.78,.23+.035*t,.2+.025*t]);}
      tube(sr,fabric,sleeve);tube([[-.72,.232,.202],[-.60,.235,.205]],trim,sleeve);
      const sponsor=await texture('/assets/images/patrocinadores/'+data.sponsors[side<0?0:1]);
      const aspect=sponsor.image.width/sponsor.image.height;
      decal(sponsor,.28,.28/aspect,sleeve,0,-.25,.233);
      if(data.sponsors[side<0?0:1]==='envite-canario.png') decal(labelMap('envitecanario.es',data.ink,68),.40,.10,sleeve,0,-.47,.24);
    }
    // Open collar band with two folded polo leaves, placket and three buttons.
    tube([[1.50,.28,.18],[1.64,.27,.17]],trim,group);
    polygon([[-.28,1.61],[-.03,1.43],[-.14,1.25],[-.34,1.42]],trim,group,.19);
    polygon([[.28,1.61],[.34,1.42],[.14,1.25],[.03,1.43]],trim,group,.19);
    mesh(new THREE.BoxGeometry(.095,.45,.02),trim,group,0,1.18,.25);
    for(let i=0;i<3;i++)mesh(new THREE.SphereGeometry(.019,10,8),cloth(data.base),group,0,1.31-i*.12,.275);
    decal(crestTexture,.22,.22,group,.32,.94,.229);
    decal(labelMap('Malibu',data.ink,178),1.07,.31,group,0,.47,.27);
    // Stitch lines and small season label, no invented manufacturer logos.
    decal(labelMap('26 / 27',data.ink,74),.22,.065,group,-.36,-.15,.22);
    // Shorts are two true-volume legs plus waistband, not a flat silhouette.
    tube([[-.45,.57,.22],[-.30,.55,.21]],dark,group);
    for(const side of [-1,1]) {
      const leg=tube([[-1.33,.29,.24],[-1.15,.29,.24],[-.85,.28,.25],[-.46,.285,.23]],dark,group);
      leg.position.x=side*.28;leg.rotation.z=side*-.055;
    }
    decal(crestTexture,.20,.20,group,-.29,-1.02,.25);
    decal(labelMap(data.number,'#f5edc3',160,true),.22,.24,group,.29,-1.02,.26);
    const backNumber=decal(labelMap(data.number,data.ink,180,true),.65,.75,group,0,.55,-.26);backNumber.rotation.y=Math.PI;
    const backName=decal(labelMap('MALIBÚ',data.ink,110),.8,.2,group,0,1.12,-.25);backName.rotation.y=Math.PI;
    const cord=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.06,-.37,.235),new THREE.Vector3(0,-.48,.255),new THREE.Vector3(.06,-.37,.235)]),new THREE.LineBasicMaterial({color:data.trim}));group.add(cord);
    return group;
  }
  const kits=await Promise.all(config.kits.map(kit));
  const crest=createCrest();scene.add(crest);

  let paused=initiallyPaused,failed=false,frame=0,last=0,phase=0,width=0,height=0;
  let targetX=0,targetY=0,pointerX=0,pointerY=0;
  let drag=null;
  const turns=[0,0];
  const bases=[];
  function layout() {
    const bounds=host.getBoundingClientRect();width=bounds.width;height=bounds.height;
    if(!width||!height)return;
    const worldH=6,worldW=worldH*width/height;
    camera.left=-worldW/2;camera.right=worldW/2;camera.top=3;camera.bottom=-3;camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    const mobile=window.innerWidth<=700||(window.innerWidth<=900&&window.innerHeight>window.innerWidth);
    kits.forEach((k,i)=>{
      const scale=mobile?Math.min(worldW*.38/2.35,worldH*.39/3):Math.min(worldW*.27/2.35,worldH*.76/3);
      k.scale.setScalar(scale);k.position.set((i?1:-1)*worldW*(mobile?.3:.33),mobile?worldH*.27:.15,0);
      bases[i]=k.position.y;k.rotation.y=(i?-1:1)*.20+turns[i];
    });
    const r=document.querySelector('.crest-target').getBoundingClientRect();
    crest.position.set(((r.left+r.width/2-bounds.left)/width-.5)*worldW,(.5-(r.top+r.height/2-bounds.top)/height)*worldH,1);
    crest.scale.setScalar(Math.min(r.width,r.height)/height*worldH*.47);
    crestKey.target.position.copy(crest.position);
    crestKey.position.copy(crest.position).add(new THREE.Vector3(-2,3,4));
    render();
  }
  function render(){if(!failed)renderer.render(scene,camera);}
  function tick(now) {
    frame=0;if(paused||document.hidden||failed)return;
    if(now-last>=1000/30){
      phase+=Math.min((now-last)/1000,.08);last=now;
      pointerX+=(targetX-pointerX)*.07;pointerY+=(targetY-pointerY)*.07;
      kits.forEach((k,i)=>{k.rotation.y=(i?-1:1)*.20+turns[i]+Math.sin(phase*.45+i)*.11+pointerX*.22;k.rotation.x=pointerY*.035;k.position.y=bases[i]+Math.sin(phase*.8+i*2)*.045;});
      crest.rotation.y=CREST_MOTION.yaw+pointerX*CREST_MOTION.pointerYaw+Math.sin(phase*.45)*CREST_MOTION.swayYaw;
      crest.rotation.x=CREST_MOTION.pitch+pointerY*CREST_MOTION.pointerPitch;
      render();
    }
    frame=requestAnimationFrame(tick);
  }
  function schedule(){if(!frame&&!paused&&!document.hidden&&!failed){last=performance.now();frame=requestAnimationFrame(tick);}}
  const move=e=>{const r=host.getBoundingClientRect();targetX=THREE.MathUtils.clamp((e.clientX-r.left)/r.width*2-1,-1,1);targetY=THREE.MathUtils.clamp((e.clientY-r.top)/r.height*2-1,-1,1);
    if(drag){turns[drag.index]+=(e.clientX-drag.x)*.012;drag.x=e.clientX;kits[drag.index].rotation.y=turns[drag.index];render();}
  };
  renderer.domElement.addEventListener('pointerdown',e=>{
    const r=host.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
    if(x>.37&&x<.63)return;
    drag={index:x<.5?0:1,x:e.clientX};renderer.domElement.setPointerCapture(e.pointerId);
  });
  renderer.domElement.addEventListener('pointerup',()=>{drag=null;});
  renderer.domElement.addEventListener('pointercancel',()=>{drag=null;});
  const leave=()=>{targetX=0;targetY=0;};
  host.parentElement.addEventListener('pointermove',move,{passive:true});
  host.parentElement.addEventListener('pointerleave',leave);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else schedule();});
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;cancelAnimationFrame(frame);frame=0;onFailure();});
  const observer=new ResizeObserver(layout);observer.observe(host);layout();schedule();
  // Recalculate after the pause control becomes visible (changes mobile footer height).
  document.fonts?.ready.then(layout);
  return {setPaused(value){paused=value;if(paused){cancelAnimationFrame(frame);frame=0;}else schedule();render();}};
}
