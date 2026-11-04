import * as THREE from '../assets/vendor/three/three.module.min.js';

export const CREST_MOTION = Object.freeze({yaw:-.10,pointerYaw:.26,swayYaw:.045,pitch:-.055,pointerPitch:.15});

// Sculptural interpretation of the official dice crest. Actual solids, not a decal.
// Original PNG remains the source used on the kits and as the no-WebGL fallback.
export function createCrest() {
  const group = new THREE.Group();
  group.name = 'malibu-sculpted-crest';
  const gold = new THREE.MeshPhysicalMaterial({color:0xe6ae18, metalness:.48, roughness:.28, clearcoat:.8, clearcoatRoughness:.2});
  const edge = new THREE.MeshStandardMaterial({color:0x95600b, metalness:.65, roughness:.32});
  const enamel = new THREE.MeshPhysicalMaterial({color:0x03162a, metalness:.22, roughness:.29, clearcoat:1});
  const black = new THREE.MeshPhysicalMaterial({color:0x101318, metalness:.15, roughness:.26, clearcoat:1});
  function solid(shape, depth, bevel, material, parent=group) {
    const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:18,steps:1});
    const m=new THREE.Mesh(g,material);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function shield() {
    const s=new THREE.Shape();s.moveTo(-.94,1);s.lineTo(.94,1);s.quadraticCurveTo(1,1,1,.94);s.lineTo(1,-.02);
    s.bezierCurveTo(1,-.55,.57,-.98,0,-1.07);s.bezierCurveTo(-.57,-.98,-1,-.55,-1,-.02);
    s.lineTo(-1,.94);s.quadraticCurveTo(-1,1,-.94,1);return s;
  }
  const base=solid(shield(),.19,.045,[gold,edge]);base.position.z=-.17;base.name='solid-gold-rim';
  const inset=solid(shield(),.045,.018,enamel);inset.scale.set(.951,.951,1);inset.position.z=.044;
  const innerRim=solid(shield(),.016,.008,gold);innerRim.scale.set(.912,.912,1);innerRim.position.z=.092;
  const face=solid(shield(),.018,.008,enamel);face.scale.set(.895,.895,1);face.position.z=.113;

  function outline(points, Constructor=THREE.Shape) {
    const s=new Constructor();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s;
  }
  // Bold capitals built as individual extruded paths, including real counters.
  const M=outline([[0,0],[0,1],[.24,1],[.5,.47],[.76,1],[1,1],[1,0],[.75,0],[.75,.57],[.57,.2],[.43,.2],[.25,.57],[.25,0]]);
  const A=outline([[0,0],[.30,1],[.70,1],[1,0],[.73,0],[.66,.24],[.34,.24],[.27,0]]);
  A.holes.push(outline([[.41,.46],[.59,.46],[.5,.79]],THREE.Path));
  const L=outline([[0,0],[0,1],[.28,1],[.28,.24],[.88,.24],[.88,0]]);
  const I=outline([[0,0],[0,1],[.34,1],[.34,0]]);
  const B=new THREE.Shape();B.moveTo(0,0);B.lineTo(0,1);B.lineTo(.57,1);B.bezierCurveTo(1.01,1,1,.59,.73,.52);B.bezierCurveTo(1.09,.40,1.03,0,.58,0);B.closePath();
  for(const y of [.18,.59]){const p=new THREE.Path();p.moveTo(.27,y);p.lineTo(.53,y);p.bezierCurveTo(.75,y,.75,y+.22,.53,y+.22);p.lineTo(.27,y+.22);p.closePath();B.holes.push(p);}
  const U=new THREE.Shape();U.moveTo(0,1);U.lineTo(.27,1);U.lineTo(.27,.35);U.bezierCurveTo(.27,.12,.69,.12,.69,.35);U.lineTo(.69,1);U.lineTo(.96,1);U.lineTo(.96,.32);U.bezierCurveTo(.96,-.12,0,-.12,0,.32);U.closePath();
  const widths=[1,1,.88,.34,.96,.96];
  let x=-.83;
  [M,A,L,I,B,U].forEach((path,i)=>{
    const letter=solid(path,.095,.009,[gold,edge]);letter.name='letter-'+'MALIBU'[i];
    letter.scale.set(.283,.38,1);letter.position.set(x,.48,.15);x+=widths[i]*.283+.04;
  });

  function heart() {
    const s=new THREE.Shape();s.moveTo(0,-.1);s.bezierCurveTo(-.025,-.077,-.11,-.012,-.11,.035);
    s.bezierCurveTo(-.11,.11,-.025,.13,0,.065);s.bezierCurveTo(.025,.13,.11,.11,.11,.035);
    s.bezierCurveTo(.11,-.012,.025,-.077,0,-.1);return s;
  }
  const pipGeometry=new THREE.ExtrudeGeometry(heart(),{depth:.008,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});
  function roundedSquare() {
    const s=new THREE.Shape(),a=.43,r=.075;
    s.moveTo(-a+r,-a);s.lineTo(a-r,-a);s.quadraticCurveTo(a,-a,a,-a+r);s.lineTo(a,a-r);s.quadraticCurveTo(a,a,a-r,a);
    s.lineTo(-a+r,a);s.quadraticCurveTo(-a,a,-a,a-r);s.lineTo(-a,-a+r);s.quadraticCurveTo(-a,-a,-a+r,-a);return s;
  }
  const layouts={1:[[0,0]],2:[[-.22,.22],[.22,-.22]],3:[[-.22,.22],[0,0],[.22,-.22]],4:[[-.22,.22],[.22,.22],[-.22,-.22],[.22,-.22]],5:[[-.22,.22],[.22,.22],[0,0],[-.22,-.22],[.22,-.22]],6:[[-.22,.24],[.22,.24],[-.22,0],[.22,0],[-.22,-.24],[.22,-.24]]};
  function die(material,pipMaterial,counts) {
    const d=new THREE.Group();group.add(d);
    const cube=solid(roundedSquare(),.79,.035,material,d);cube.position.z=-.395;
    const faces=[{pos:[0,0,.435],rot:[0,0,0]},{pos:[0,.47,0],rot:[-Math.PI/2,0,0]},{pos:[.47,0,0],rot:[0,Math.PI/2,0]},{pos:[-.47,0,0],rot:[0,-Math.PI/2,0]},{pos:[0,0,-.435],rot:[0,Math.PI,0]},{pos:[0,-.47,0],rot:[Math.PI/2,0,0]}];
    faces.forEach((f,i)=>{
      const surface=new THREE.Group();surface.position.set(...f.pos);surface.rotation.set(...f.rot);d.add(surface);
      layouts[counts[i]].forEach(([x,y])=>{const p=new THREE.Mesh(pipGeometry,pipMaterial);p.position.set(x,y,0);p.castShadow=true;surface.add(p);});
    });
    return d;
  }
  const left=die(gold,black,[3,6,2,4,5,1]);left.name='gold-die';left.scale.setScalar(.58);left.position.set(-.46,-.16,.50);left.rotation.set(.43,-.52,-.20);
  const right=die(black,gold,[3,2,5,4,6,1]);right.name='black-die';right.scale.setScalar(.58);right.position.set(.46,-.37,.50);right.rotation.set(.43,.51,-.24);
  group.rotation.set(CREST_MOTION.pitch,CREST_MOTION.yaw,0);
  return group;
}
