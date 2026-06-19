'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────
   NOTE: Three.js ShaderMaterial automatically provides:
   cameraPosition, modelMatrix, viewMatrix, modelViewMatrix,
   projectionMatrix, normalMatrix — do NOT re-declare them.
───────────────────────────────────────────────────────── */

/* ── PLANET SHADERS ──────────────────────────────────────── */
const PLANET_VERT = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal   = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAG = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform vec3  uLight;
  uniform float uTime;

  float hash(vec3 p){p=fract(p*vec3(443.897,397.297,491.187));p+=dot(p.zxy,p.yxz+19.19);return fract(p.x*p.y*p.z);}
  float noise(vec3 p){
    vec3 i=floor(p);vec3 f=fract(p);f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  float fbm(vec3 p){float v=0.0;float a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.1;a*=0.5;}return v;}

  void main() {
    vec3 N  = normalize(vNormal);
    vec3 L  = normalize(uLight);
    vec3 lp = normalize(vWorldPos);

    float n    = fbm(lp * 2.0 + 0.5);
    float land = smoothstep(0.45, 0.52, n);
    vec3 ocean = vec3(0.05, 0.18, 0.46);
    vec3 grass = vec3(0.10, 0.30, 0.10);
    vec3 rock  = vec3(0.32, 0.24, 0.16);
    float lm   = noise(lp * 4.8 + 2.0);
    vec3 surf  = mix(ocean, mix(grass, rock, smoothstep(0.4,0.7,lm)), land);
    surf = mix(surf, vec3(0.88,0.92,0.96), smoothstep(0.62,0.80,abs(lp.y)));
    float cloud = fbm(lp*2.4 + vec3(uTime*0.008,0.0,uTime*0.003));
    surf = mix(surf, vec3(0.92,0.94,0.96), smoothstep(0.52,0.64,cloud)*0.88);

    float diff = max(dot(N, L), 0.0);
    float term = smoothstep(-0.04, 0.14, dot(N, L));

    vec3 vd = normalize(cameraPosition - vWorldPos);
    vec3 H  = normalize(L + vd);
    float spec = pow(max(dot(N,H),0.0),80.0) * (1.0-land) * diff;

    vec3 col = surf * (0.06 + diff*0.94) * term;
    col += vec3(0.6, 0.8, 1.0) * spec * 0.35;

    float rim = pow(1.0 - max(dot(N,vd),0.0), 4.5);
    col += vec3(0.12, 0.38, 0.90) * rim * max(dot(N,L)+0.35,0.0) * 0.55;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const MARS_FRAG = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform vec3  uLight;
  uniform float uTime;

  float hash(vec3 p){p=fract(p*vec3(443.897,397.297,491.187));p+=dot(p.zxy,p.yxz+19.19);return fract(p.x*p.y*p.z);}
  float noise(vec3 p){
    vec3 i=floor(p);vec3 f=fract(p);f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  float fbm(vec3 p){float v=0.0;float a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.1;a*=0.5;}return v;}

  void main() {
    vec3 N  = normalize(vNormal);
    vec3 L  = normalize(uLight);
    vec3 lp = normalize(vWorldPos);

    float n  = fbm(lp*2.5+1.2);
    vec3 rust = vec3(0.72,0.26,0.08);
    vec3 dark = vec3(0.48,0.15,0.05);
    vec3 dust = vec3(0.80,0.52,0.28);
    vec3 surf = mix(rust, dark, smoothstep(0.38,0.52,n));
    surf = mix(surf, dust, smoothstep(0.55,0.65,n)*0.4);
    surf = mix(surf, vec3(0.82,0.78,0.72), smoothstep(0.70,0.85,abs(lp.y)));

    float diff = max(dot(N,L),0.0);
    float term = smoothstep(-0.05,0.12,dot(N,L));
    vec3 vd = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0-max(dot(N,vd),0.0),5.0);

    vec3 col = surf * (0.05 + diff*0.95) * term;
    col += vec3(0.80,0.35,0.12) * rim * max(dot(N,L)+0.2,0.0) * 0.30;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ── ATMOSPHERE GLOW ─────────────────────────────────────── */
const ATM_VERT = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main(){
    vNormal   = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(position,1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`;
const mkAtmFrag = (r: number, g: number, b: number) => /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform vec3 uLight;
  void main(){
    vec3 N  = normalize(vNormal);
    vec3 vd = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0 - max(dot(N,vd),0.0), 3.2);
    float lit = max(dot(N,normalize(uLight))+0.5, 0.0);
    gl_FragColor = vec4(${r.toFixed(2)},${g.toFixed(2)},${b.toFixed(2)}, rim*lit*0.52);
  }
`;

/* ── PARTICLE SHADER ─────────────────────────────────────── */
const P_VERT = /* glsl */`
  attribute float aSize;
  varying vec3 vColor;
  void main(){
    vColor = color;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (100.0 / -mv.z);
    gl_Position  = projectionMatrix * mv;
  }
`;
const P_FRAG = /* glsl */`
  varying vec3 vColor;
  void main(){
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if(d > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.15, d);
    float halo = 1.0 - smoothstep(0.15, 0.50, d);
    float glow = exp(-d*10.0)*0.50;
    gl_FragColor = vec4(vColor*(1.0+glow*0.5), clamp(core*0.95+halo*0.40+glow*0.22,0.0,1.0));
  }
`;

function mkPts(pos: Float32Array, col: Float32Array, siz: Float32Array) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSize',    new THREE.BufferAttribute(siz, 1));
  return new THREE.Points(geo, new THREE.ShaderMaterial({
    vertexShader: P_VERT, fragmentShader: P_FRAG,
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
}

export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = mountRef.current;
    if (!node) return;

    /* ── RENDERER ────────────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, node.clientWidth / node.clientHeight, 0.1, 800);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setClearColor(0x020408, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(node.clientWidth, node.clientHeight);
    node.appendChild(renderer.domElement);

    const LIGHT_DIR = new THREE.Vector3(8, 4, 6).normalize();
    const pUni = () => ({ uLight: { value: LIGHT_DIR }, uTime: { value: 0.0 } });

    /* ── MOUSE ───────────────────────────────────────────── */
    const m = { tx: 0, ty: 0, x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      m.tx = (e.clientX / innerWidth  - 0.5) * 1.8;
      m.ty = -(e.clientY / innerHeight - 0.5) * 1.2;
    };
    addEventListener('mousemove', onMouse);

    /* ══════════════════════════════════════════════════════
       1. STAR FIELD
    ══════════════════════════════════════════════════════ */
    const NS = 5500, sp = new Float32Array(NS * 3), sc = new Float32Array(NS * 3), ss = new Float32Array(NS);
    const tints = [[0.72,0.82,1.0],[0.88,0.92,1.0],[0.96,0.97,1.0],[1.0,0.97,0.88],[0.86,0.84,1.0]];
    for (let i = 0; i < NS; i++) {
      const r = 22 + Math.random() * 30, θ = Math.random() * Math.PI * 2, φ = Math.acos(2 * Math.random() - 1);
      sp[i*3] = r*Math.sin(φ)*Math.cos(θ); sp[i*3+1] = r*Math.sin(φ)*Math.sin(θ); sp[i*3+2] = r*Math.cos(φ);
      const c = tints[Math.floor(Math.random() * tints.length)], d = 0.42 + Math.random() * 0.58;
      sc[i*3] = c[0]*d; sc[i*3+1] = c[1]*d; sc[i*3+2] = c[2]*d;
      ss[i] = 0.28 + Math.random() * 1.35;
    }
    const starField = mkPts(sp, sc, ss);
    scene.add(starField);

    /* ══════════════════════════════════════════════════════
       2. GALAXY — bright core + 4 arms + pink nebula clusters
    ══════════════════════════════════════════════════════ */
    const GT = 20000, GC = 3500, INN = 2000, ARM_N = Math.floor((GT - GC - INN) / 4);
    const gp = new Float32Array(GT * 3), gc = new Float32Array(GT * 3), gz = new Float32Array(GT);
    let gi = 0;

    for (let i = 0; i < GC; i++, gi++) {
      const r = Math.pow(Math.random(), 2.2) * 1.4, θ = Math.random() * Math.PI * 2, φ = Math.acos(2 * Math.random() - 1);
      gp[gi*3] = r*Math.sin(φ)*Math.cos(θ); gp[gi*3+1] = r*Math.sin(φ)*Math.sin(θ)*0.18; gp[gi*3+2] = r*Math.cos(φ);
      const h = 1 - r / 1.4, bv = 0.80 + h * 0.20;
      gc[gi*3] = bv; gc[gi*3+1] = bv*(0.90+h*0.10); gc[gi*3+2] = bv*(0.72+h*0.18); gz[gi] = 0.8 + h * 3.5;
    }
    for (let i = 0; i < INN; i++, gi++) {
      const r = 1.0 + Math.pow(Math.random(), 1.2) * 2.5, θ = Math.random() * Math.PI * 2;
      gp[gi*3] = r*Math.cos(θ)+(Math.random()-0.5)*0.4; gp[gi*3+1] = (Math.random()-0.5)*0.12; gp[gi*3+2] = r*Math.sin(θ)+(Math.random()-0.5)*0.4;
      const v = 0.55 + Math.random() * 0.25;
      gc[gi*3] = v; gc[gi*3+1] = v*0.92; gc[gi*3+2] = v*0.78; gz[gi] = 0.4 + Math.random() * 0.7;
    }
    for (let arm = 0; arm < 4; arm++) {
      const base = (arm / 4) * Math.PI * 2;
      for (let i = 0; i < ARM_N; i++, gi++) {
        const t = i / ARM_N, angle = base + t * Math.PI * 3.6, r = 1.2 + t * 9.0;
        const sc2 = (0.08 + t * 1.0) * (0.4 + Math.random() * 0.6);
        gp[gi*3] = r*Math.cos(angle)+(Math.random()-0.5)*sc2*2.2;
        gp[gi*3+1] = (Math.random()-0.5)*0.22*(0.3+t*0.7);
        gp[gi*3+2] = r*Math.sin(angle)+(Math.random()-0.5)*sc2*2.2;
        const bv = 0.70 - t * 0.35;
        if (t > 0.55 && Math.random() < 0.12) {
          gc[gi*3] = bv*0.95; gc[gi*3+1] = bv*0.38; gc[gi*3+2] = bv*0.52; gz[gi] = 0.5 + Math.random() * 1.2;
        } else {
          const cr = bv + Math.random() * 0.15;
          gc[gi*3] = cr; gc[gi*3+1] = cr*0.92; gc[gi*3+2] = cr*0.80; gz[gi] = 0.25 + Math.random() * 0.75;
        }
      }
    }
    const galaxyGroup = new THREE.Group();
    galaxyGroup.add(mkPts(gp, gc, gz));
    galaxyGroup.position.set(0.5, 2.8, -14);
    galaxyGroup.rotation.x = -0.38; galaxyGroup.rotation.z = 0.15;
    scene.add(galaxyGroup);

    /* ══════════════════════════════════════════════════════
       3. NEBULA VOLUMES
    ══════════════════════════════════════════════════════ */
    ([
      { pos: [-5.5, 1.8, -10] as [number,number,number], col: [0.18,0.14,0.65] as [number,number,number], n: 1200, r: 3.5 },
      { pos: [ 4.0, 1.2, -12] as [number,number,number], col: [0.55,0.10,0.38] as [number,number,number], n: 1000, r: 2.8 },
      { pos: [-1.0,-2.0, -11] as [number,number,number], col: [0.08,0.38,0.55] as [number,number,number], n: 900,  r: 3.0 },
    ]).forEach(({ pos, col, n, r }) => {
      const np = new Float32Array(n*3), nc = new Float32Array(n*3), nz = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const d = Math.pow(Math.random(), 0.55)*r, θ = Math.random()*Math.PI*2, φ = Math.acos(2*Math.random()-1);
        np[i*3] = pos[0]+d*Math.sin(φ)*Math.cos(θ); np[i*3+1] = pos[1]+d*Math.sin(φ)*Math.sin(θ)*0.5; np[i*3+2] = pos[2]+d*Math.cos(φ);
        const b = 0.35 + Math.random() * 0.35;
        nc[i*3] = col[0]*b; nc[i*3+1] = col[1]*b; nc[i*3+2] = col[2]*b; nz[i] = 0.5 + Math.random() * 1.6;
      }
      scene.add(mkPts(np, nc, nz));
    });

    /* ══════════════════════════════════════════════════════
       4. PLANETS (Earth + Mars)
    ══════════════════════════════════════════════════════ */
    const earthMat = new THREE.ShaderMaterial({ vertexShader: PLANET_VERT, fragmentShader: EARTH_FRAG, uniforms: pUni() });
    const earth    = new THREE.Mesh(new THREE.SphereGeometry(1.30, 128, 128), earthMat);
    earth.position.set(-3.0, -1.2, -0.5); earth.rotation.y = 0.6;
    scene.add(earth);

    const earthAtmMat = new THREE.ShaderMaterial({ vertexShader: ATM_VERT, fragmentShader: mkAtmFrag(0.15, 0.45, 0.95), uniforms: pUni(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const earthAtm = new THREE.Mesh(new THREE.SphereGeometry(1.39, 64, 64), earthAtmMat);
    earthAtm.position.copy(earth.position);
    scene.add(earthAtm);

    const marsMat = new THREE.ShaderMaterial({ vertexShader: PLANET_VERT, fragmentShader: MARS_FRAG, uniforms: pUni() });
    const mars    = new THREE.Mesh(new THREE.SphereGeometry(0.88, 128, 128), marsMat);
    mars.position.set(4.2, 1.0, -2.5); mars.rotation.y = -0.4;
    scene.add(mars);

    const marsAtmMat = new THREE.ShaderMaterial({ vertexShader: ATM_VERT, fragmentShader: mkAtmFrag(0.75, 0.28, 0.10), uniforms: pUni(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const marsAtm = new THREE.Mesh(new THREE.SphereGeometry(0.93, 64, 64), marsAtmMat);
    marsAtm.position.copy(mars.position);
    scene.add(marsAtm);

    const earthBase = earth.position.clone();
    const marsBase  = mars.position.clone();

    /* ══════════════════════════════════════════════════════
       5. SHOOTING STARS
    ══════════════════════════════════════════════════════ */
    type Trail = { timer: number; delay: number; start: THREE.Vector3; dir: THREE.Vector3; active: boolean };
    const trails: Trail[] = [], tLines: THREE.Line[] = [];
    for (let i = 0; i < 4; i++) {
      const buf = new Float32Array(6), geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(buf, 3));
      const mat = new THREE.LineBasicMaterial({ color: 0xe8f0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
      const line = new THREE.Line(geo, mat);
      scene.add(line); tLines.push(line);
      trails.push({ timer: 0, delay: i * 85 + Math.random() * 80, start: new THREE.Vector3(), dir: new THREE.Vector3(), active: false });
    }
    const resetTrail = (d: Trail) => {
      d.start.set((Math.random()-0.5)*28, 5+Math.random()*5, (Math.random()-0.5)*8);
      d.dir.set((Math.random()-0.5)*0.4, -(0.04+Math.random()*0.12), (Math.random()-0.5)*0.07).normalize();
      d.timer = 0; d.active = true; d.delay = 110 + Math.random() * 260;
    };

    /* ── ANIMATION LOOP ──────────────────────────────────── */
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      m.x += (m.tx - m.x) * 0.013; m.y += (m.ty - m.y) * 0.013;
      camera.position.x = m.x * 0.32;
      camera.position.y = m.y * 0.22 + Math.sin(t * 0.08) * 0.12;
      camera.lookAt(0, 0, 0);

      starField.rotation.y = t * 0.0028; starField.rotation.x = t * 0.0008;
      galaxyGroup.rotation.y = t * 0.012;

      earth.rotation.y = 0.6 + t * 0.035;
      mars.rotation.y  = -0.4 + t * 0.022;

      earth.position.x = Math.sin(t * 0.038) * 5.5;
      earth.position.y = Math.cos(t * 0.022) * 2.4 - 0.6;
      earth.position.z = earthBase.z + Math.sin(t * 0.016) * 1.2;
      earthAtm.position.copy(earth.position);

      mars.position.x = Math.cos(t * 0.052 + Math.PI * 0.7) * 4.8;
      mars.position.y = Math.sin(t * 0.034 + Math.PI * 1.3) * 2.0 + 0.5;
      mars.position.z = marsBase.z + Math.cos(t * 0.021) * 1.0;
      marsAtm.position.copy(mars.position);

      (earthMat.uniforms as Record<string,{value:number}>).uTime.value = t;
      (marsMat.uniforms  as Record<string,{value:number}>).uTime.value = t;

      trails.forEach((d, i) => {
        const mat = tLines[i].material as THREE.LineBasicMaterial;
        if (!d.active) { d.delay--; if (d.delay <= 0) resetTrail(d); return; }
        d.timer++;
        const dur = 62, frac = d.timer / dur;
        const alpha = frac < 0.2 ? frac/0.2 : frac > 0.72 ? (1-frac)/0.28 : 1.0;
        mat.opacity = alpha * 0.78;
        const tip  = d.start.clone().addScaledVector(d.dir, d.timer * 0.16);
        const tail = tip.clone().addScaledVector(d.dir, -1.0);
        const buf  = tLines[i].geometry.attributes.position.array as Float32Array;
        buf[0]=tip.x; buf[1]=tip.y; buf[2]=tip.z;
        buf[3]=tail.x; buf[4]=tail.y; buf[5]=tail.z;
        tLines[i].geometry.attributes.position.needsUpdate = true;
        if (d.timer >= dur) { d.active = false; d.delay = 90 + Math.random() * 200; mat.opacity = 0; }
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = node.clientWidth / node.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(node.clientWidth, node.clientHeight);
    };
    addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      removeEventListener('resize', onResize);
      removeEventListener('mousemove', onMouse);
      renderer.dispose();
      if (renderer.domElement.parentNode === node) node.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'fixed', inset: 0, zIndex: -1 }}
      aria-hidden="true"
    />
  );
}
