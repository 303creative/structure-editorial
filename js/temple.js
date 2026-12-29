/* The temple: the Structure emblem as a place you can walk through. */
(() => {
  const S_GLYPH = [[0.2505,0.4863],[0.1612,0.4863],[0.123,0.491],[0.0831,0.4948],[0.0367,0.4983],[0.0114,0.4996],[-0.0006,0.4996],[-0.0011,0.5],[-0.0346,0.5],[-0.0569,0.4987],[-0.0827,0.4957],[-0.1076,0.491],[-0.1342,0.4837],[-0.1475,0.479],[-0.1629,0.4725],[-0.187,0.4601],[-0.2093,0.4455],[-0.2269,0.4313],[-0.2462,0.412],[-0.2634,0.3901],[-0.2767,0.3686],[-0.2823,0.3579],[-0.2905,0.3394],[-0.2978,0.3184],[-0.3025,0.3008],[-0.3068,0.2784],[-0.3089,0.2617],[-0.3102,0.2411],[-0.3102,0.2269],[-0.3094,0.2119],[-0.3072,0.1939],[-0.3038,0.1763],[-0.2999,0.1617],[-0.2939,0.1441],[-0.2862,0.126],[-0.2772,0.1088],[-0.2664,0.0921],[-0.2501,0.0715],[-0.2347,0.0556],[-0.2183,0.0414],[-0.2046,0.0311],[-0.187,0.0195],[-0.1763,0.0135],[0.0629,-0.1453],[0.0874,-0.1595],[0.105,-0.1715],[0.1226,-0.1857],[0.135,-0.1977],[0.1436,-0.2076],[0.1522,-0.2196],[0.1612,-0.2364],[0.1668,-0.2514],[0.1702,-0.266],[0.172,-0.2819],[0.172,-0.296],[0.1707,-0.3098],[0.1664,-0.3295],[0.1599,-0.3467],[0.1501,-0.3647],[0.1385,-0.3802],[0.1222,-0.397],[0.1076,-0.4085],[0.093,-0.4176],[0.0818,-0.4231],[0.0693,-0.4283],[0.0517,-0.4339],[0.0303,-0.4386],[0.0071,-0.4416],[-0.0182,-0.4429],[-0.0492,-0.442],[-0.0749,-0.439],[-0.0981,-0.4343],[-0.1119,-0.4304],[-0.132,-0.4231],[-0.1479,-0.4158],[-0.1668,-0.4051],[-0.1814,-0.3952],[-0.199,-0.3811],[-0.2145,-0.366],[-0.2291,-0.3489],[-0.2394,-0.3343],[-0.2488,-0.3184],[-0.2561,-0.3038],[-0.2643,-0.2836],[-0.2716,-0.2583],[-0.2754,-0.2364],[-0.2772,-0.2162],[-0.2767,-0.187],[-0.2776,-0.1853],[-0.2793,-0.1844],[-0.2866,-0.1844],[-0.2883,-0.1853],[-0.2918,-0.1896],[-0.3021,-0.2102],[-0.3098,-0.2299],[-0.3179,-0.2565],[-0.3244,-0.2845],[-0.3283,-0.3085],[-0.3304,-0.33],[-0.3313,-0.3549],[-0.3308,-0.3553],[-0.3304,-0.3738],[-0.3287,-0.3879],[-0.3252,-0.4043],[-0.3218,-0.415],[-0.3171,-0.4206],[-0.3059,-0.43],[-0.2913,-0.4403],[-0.2806,-0.4468],[-0.2604,-0.4571],[-0.2475,-0.4626],[-0.2269,-0.4704],[-0.208,-0.4764],[-0.169,-0.4863],[-0.1466,-0.4906],[-0.1183,-0.4948],[-0.0947,-0.4974],[-0.0711,-0.4991],[-0.05,-0.4996],[-0.0496,-0.5],[-0.0165,-0.5],[0.0277,-0.4974],[0.047,-0.4953],[0.0719,-0.4914],[0.0947,-0.4867],[0.1114,-0.4824],[0.1466,-0.4708],[0.1651,-0.4631],[0.1827,-0.4545],[0.2076,-0.4399],[0.2201,-0.4313],[0.2381,-0.4171],[0.2454,-0.4107],[0.2617,-0.3944],[0.2793,-0.3729],[0.2892,-0.3583],[0.296,-0.3467],[0.3033,-0.3325],[0.3119,-0.3124],[0.3188,-0.2918],[0.3235,-0.2733],[0.3274,-0.2527],[0.33,-0.2321],[0.3313,-0.2136],[0.3313,-0.184],[0.33,-0.1677],[0.3274,-0.1501],[0.3231,-0.1307],[0.3192,-0.1179],[0.3132,-0.102],[0.3055,-0.0857],[0.2973,-0.0715],[0.2905,-0.0612],[0.2772,-0.044],[0.2596,-0.0255],[0.2484,-0.0157],[0.2304,-0.0019],[0.1999,0.017],[-0.0389,0.1724],[-0.0642,0.1883],[-0.0775,0.1973],[-0.0955,0.211],[-0.108,0.2218],[-0.1256,0.2394],[-0.135,0.2514],[-0.1402,0.26],[-0.1458,0.2724],[-0.1492,0.2845],[-0.1514,0.2995],[-0.1514,0.3132],[-0.1492,0.3291],[-0.1453,0.3433],[-0.138,0.36],[-0.1316,0.3708],[-0.1213,0.3841],[-0.1076,0.3978],[-0.0977,0.406],[-0.0809,0.4171],[-0.0659,0.4249],[-0.0496,0.4313],[-0.0367,0.4352],[-0.0191,0.439],[-0.0002,0.4416],[0.0204,0.4429],[0.0376,0.4429],[0.0543,0.442],[0.0762,0.4395],[0.0938,0.436],[0.1067,0.4326],[0.1239,0.4266],[0.1415,0.4184],[0.1526,0.412],[0.1694,0.4],[0.1754,0.3948],[0.1904,0.3793],[0.1977,0.3699],[0.205,0.3583],[0.2119,0.3441],[0.2175,0.3278],[0.2218,0.3059],[0.2231,0.287],[0.2252,0.2849],[0.2338,0.2849],[0.2359,0.2866],[0.2368,0.2896],[0.2527,0.4682],[0.2535,0.4837],[0.2527,0.4854]];
  const T = window.THREE, X = window.TEX, wrap = document.querySelector('[data-temple]'), cv = document.getElementById('temple');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!T || !X || !wrap || !cv || calm) return;
  const small = Math.min(innerWidth, innerHeight) < 600;
  let R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return; }
  let dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false;
  const E = new T.Scene(), C = new T.PerspectiveCamera(35, 1, .1, 220), PI = Math.PI, lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), soft = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const DAY = new T.Color('#dcd9d4'), NIGHT = new T.Color('#0d0d0e'), mix = new T.Color();
  E.fog = new T.FogExp2(DAY.clone(), .034); E.background = DAY.clone();

  const tex = (k, srgb) => new Promise(ok => new T.TextureLoader().load(X[k], t => { if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; ok(t); }));
  Promise.all([tex('stone', 1), tex('mist', 1), tex('steam1'), tex('steam2'), tex('script'), tex('ivy', 1)]).then(([stone, mist, st1, st2, script, ivy]) => {
    stone.wrapS = stone.wrapT = T.RepeatWrapping;

    /* reflections for the metal S and the polished bands */
    { const s = new T.Scene(), p = new T.PMREMGenerator(R); s.background = new T.Color('#8d8a86');
      const panel = (w, h, x, y, z, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c, c, c), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
      panel(8, 10, -7, 4, 5, 5); panel(3, 12, 7, 1, 4, 3.2); panel(16, 16, 0, 10, 0, 2.4); panel(16, 16, 0, -8, 0, .12); panel(5, 9, 1, 0, 9, .1);
      E.environment = p.fromScene(s, .02).texture; E.environmentIntensity = .42; }

    const hemi = new T.HemisphereLight('#ffffff', '#c4bdb3', .92), sun = new T.DirectionalLight('#fff6ea', 3.5), inside = new T.PointLight('#ffffff', 0, 26, 1.5), rim = new T.DirectionalLight('#dfe6f2', .35);
    sun.position.set(-10, 12, 14); sun.target.position.set(0, 2, -5); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -14, near: 1, far: 50 }); sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .075; sun.shadow.radius = 5;
    inside.position.set(0, 4.4, -4.2); rim.position.set(9, 5, -8); E.add(hemi, sun, sun.target, inside, rim);

    const pale = new T.MeshStandardMaterial({ map: stone, color: '#e6e2db', roughness: .86, bumpMap: stone, bumpScale: .5 }), dark = new T.MeshStandardMaterial({ map: stone, color: '#2b2b2d', roughness: .42, bumpMap: stone, bumpScale: .3 });
    const temple = new T.Group(); E.add(temple);
    const add = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; temple.add(o); return o; };
    const box = (w, h, d) => { const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv, k = .22, D = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < 24; i++) { const [a, b] = D[i >> 2]; u.setXY(i, u.getX(i) * a * k + i * .13, u.getY(i) * b * k); } return g; };

    /* ground, steps, floor */
    const ground = new T.Mesh(new T.CircleGeometry(90, 40), new T.MeshStandardMaterial({ color: '#cfcac2', roughness: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -.96; ground.receiveShadow = true; E.add(ground);
    for (let i = 0; i < 3; i++) add(box(8.6 + i * .9, .32, 29 + i * .9), pale, 0, -.16 - i * .32, -12.6);

    /* columns */
    const H = 6, turned = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 48), prof = v => .47 * (1 - .13 * v + .035 * Math.sin(v * PI));
    function shaft(kind) { const A = kind === 'rope' ? 112 : 192, V = kind === 'rope' ? 64 : 12, pos = [], uv = [], band = [], idx = [], N = 2;
      for (let j = 0; j <= V; j++) { const v = j / V, y = v * H; for (let i = 0; i <= A; i++) { const tw = kind === 'rope' ? y / 3.1 : 0, a = (i / A - tw) * PI * 2, b = N * i / A; let r = prof(v); if (kind === 'rope') r *= .95 + .1 * Math.pow(Math.abs(Math.sin(b * PI * 2)), .7); else r *= 1 - .075 * Math.pow(Math.abs(Math.sin(a * 10)), 1.6) * soft(0, .04, v) * soft(1, .96, v); pos.push(Math.cos(a) * r, y, -Math.sin(a) * r); uv.push((i / A - tw) * 1.2, y * .3); band.push(b); } }
      for (let j = 0; j < V; j++) for (let i = 0; i < A; i++) { const p = j * (A + 1) + i, q = p + A + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('band', new T.Float32BufferAttribute(band, 1)); g.setIndex(idx); g.computeVertexNormals(); return g; }
    const rope = new T.MeshStandardMaterial({ map: stone, color: '#e6e2db', roughness: .8 });
    rope.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float band; varying float vBand;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBand=band;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBand; float kD;').replace('#include <map_fragment>', '#include <map_fragment>\n{ float f=fract(vBand), w=fwidth(vBand)*1.2+.004; kD=smoothstep(.5-w,.5+w,f)*(1.-smoothstep(1.-w,1.,f))+(1.-smoothstep(0.,w,f))*.5; diffuseColor.rgb=mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.030,.030,.032), kD); }').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.3,kD);'); };
    const spots = [[-3, 0], [3, 0]]; for (let i = 1; i <= 7; i++) spots.push([-3, -3.6 * i], [3, -3.6 * i]);
    const many = (g, m, n) => { const o = new T.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; temple.add(o); return o; }, M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), U = new T.Vector3(1, 1, 1), UP = new T.Vector3(0, 1, 0);
    const ropes = many(shaft('rope'), rope, spots.length), base = turned([[0, 0], [.66, 0], [.68, .05], [.68, .11], [.62, .16], [.56, .19], [.57, .23], [.61, .26], [.61, .31], [.55, .35], [.48, .37], [0, .37]]), cap = turned([[0, 0], [.42, 0], [.46, .03], [.46, .08], [.43, .11], [.43, .17], [.5, .24], [.6, .31], [.63, .37], [.63, .4], [0, .4]]);
    const bases = many(base, pale, spots.length + 1), caps = many(cap, pale, spots.length + 1), plinths = many(box(1.42, .16, 1.42), pale, spots.length + 1), abaci = many(box(1.38, .17, 1.38), pale, spots.length + 1);
    [...spots, [0, 0]].forEach(([x, z], i) => { const set = (o, y) => o.setMatrixAt(i, M.makeTranslation(x, y, z)); set(plinths, .08); set(bases, .16); set(caps, .5 + H - .02); set(abaci, .5 + H + .46); });
    const turn = a => { spots.forEach(([x, z], i) => { Q.setFromAxisAngle(UP, a * (x < 0 ? 1 : 1) + i * .7); ropes.setMatrixAt(i, M.compose(P.set(x, .5, z), Q, U)); }); ropes.instanceMatrix.needsUpdate = true; }; turn(0);
    add(shaft('flute'), dark, 0, .5, 0);
    /* scrolls on the centre capital */
    { const pts = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * PI * 4.6, r = .3 * Math.exp(-a * .125); pts.push(new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)); } const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 150, .045, 8);
      for (const z of [.62, -.62]) for (const s of [-1, 1]) { const o = add(g, pale, s * .62, .5 + H + .1, z); o.scale.x = s * 1; o.rotation.z = s * PI / 2; add(new T.SphereGeometry(.085, 16, 12), pale, s * .62, .5 + H + .1, z); }
      add(box(1.3, .2, 1.24), pale, 0, .5 + H + .29, 0); for (const s of [-1, 1]) { const c = add(new T.CylinderGeometry(.27, .27, 1.2, 28), pale, s * .62, .5 + H + .1, 0); c.rotation.x = PI / 2; } }

    /* beams, dentils, pediment */
    const TOP = .5 + H + .55; add(box(8.1, .62, 1.3), pale, 0, TOP + .31, 0); add(box(8.3, .1, 1.5), pale, 0, TOP + .67, 0); add(box(8.1, .5, 1.24), pale, 0, TOP + .95, 0); add(box(8.9, .2, 2), pale, 0, TOP + 1.42, 0);
    { const n = 30, d = many(box(.15, .16, .16), pale, n); for (let i = 0; i < n; i++) d.setMatrixAt(i, M.makeTranslation(-3.99 + i * 7.98 / (n - 1), TOP + 1.24, .7)); }
    for (const x of [-3, 3]) add(box(1.1, .62, 26.4), pale, x, TOP + .31, -13.6); for (let i = 1; i <= 7; i++) add(box(5, .46, .8), pale, 0, TOP + .36, -3.6 * i);
    { const a = 4.45, h = 1.75, y = TOP + 1.52, tri = (w, hh) => { const s = new T.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, hh); s.closePath(); return s; }, uvs = g => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * .22, u.getY(i) * .22); return g; };
      add(uvs(new T.ExtrudeGeometry(tri(a - .3, h - .12), { depth: 1.1, bevelEnabled: false })), pale, 0, y, -.55);
      const L = Math.hypot(a, h), ang = Math.atan2(h, a); for (const s of [-1, 1]) { const o = add(box(L + .16, .2, 2), pale, s * a / 2, y + h / 2 + .06, 0); o.rotation.z = -s * ang; const q = add(box(L - .1, .13, 1.5), pale, s * a / 2, y + h / 2 - .1, 0); q.rotation.z = -s * ang; } }

    /* the S */
    { const s = new T.Shape(); S_GLYPH.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelThickness: .035, bevelSize: .022, bevelSegments: 5, curveSegments: 4 }); g.translate(0, 0, -.05);
      const m = add(g, new T.MeshStandardMaterial({ color: '#eceae6', metalness: 1, roughness: .2, envMapIntensity: 2.6 }), 0, 4.35, .74); m.scale.setScalar(1.75); }
    /* ivy on the left column, as in the emblem */
    { const g = new T.CylinderGeometry(.6, .66, 3.5, 24, 1, true, -.75, 1.5), m = new T.Mesh(g, new T.MeshStandardMaterial({ map: ivy, alphaTest: .45, side: T.DoubleSide, roughness: .7, color: '#b9bdb2' })); m.position.set(-3, 1.95, .02); m.castShadow = true; temple.add(m); }

    /* the signature runs behind the columns */
    const word = new T.Mesh(new T.PlaneGeometry(12.6, 12.6 * 330 / 1144), new T.MeshBasicMaterial({ alphaMap: script, color: '#111112', transparent: true, depthWrite: false, fog: false })); word.position.set(-.15, 2.75, -1.15); word.renderOrder = 1; E.add(word);
    mist.wrapS = T.MirroredRepeatWrapping || 1002; mist.repeat.set(3, 1);
    const veil = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#fff'); g.addColorStop(.42, '#fff'); g.addColorStop(.78, '#000'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); return new T.CanvasTexture(c); })();
    const sky = new T.Mesh(new T.CylinderGeometry(120, 120, 110, 48, 1, true), new T.MeshBasicMaterial({ map: mist, alphaMap: veil, transparent: true, fog: false, depthWrite: false, side: T.BackSide, toneMapped: false })); sky.position.y = 28; sky.renderOrder = -2; E.add(sky);

    /* the gallery: real work in museum frames, one side at a time so nothing overlaps */
    const FW = 1.71, FH = 2.12, IW = 1.25, IH = IW * 720 / 560, BAR = .055, RAIL = TOP + .1, FY = 2.85, FX = 2.15, TILT = .66, glow = []; let warm = 4;
    const hang = [['swept-back', -1, 0], ['curly-fade', 1, 1], ['clean-part', -1, 2], ['beard-scissors', 1, 3], ['client-laughing', -1, 4], ['razor-beard', 1, 5], ['curls-mono', -1, 5], ['hot-towel', 1, 6], ['texture-top', -1, 6]].map(([n, s, g]) => ({ n, s, x: s * FX, z: -1.8 - 3.6 * g }));
    const gallery = new T.Group(); gallery.visible = false; E.add(gallery);
    { const see = m => { m.transparent = true; glow.push(m); return m; }, lacquer = see(new T.MeshStandardMaterial({ color: '#0d0d0f', roughness: .26, metalness: .1, envMapIntensity: 1.7 })), steel = see(new T.MeshStandardMaterial({ color: '#d6d3cd', roughness: .24, metalness: 1, envMapIntensity: 2.4 })), light = see(new T.MeshBasicMaterial({ color: '#fff4e0', toneMapped: false }));
      const ring = (w, h, b, d, v) => { const s = new T.Shape(), o = new T.Shape(), r = (p, x, y) => { p.moveTo(-x, -y); p.lineTo(x, -y); p.lineTo(x, y); p.lineTo(-x, y); p.closePath(); }; r(s, w / 2 - v, h / 2 - v); r(o, w / 2 - b + v, h / 2 - b + v); s.holes.push(o); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: v, bevelSize: v, bevelSegments: 3 }); };
      const parts = (g, m, L) => { const o = new T.InstancedMesh(g, m, hang.length * L.length); o.frustumCulled = false; o.renderOrder = 2; let i = 0; const a = new T.Matrix4(), b = new T.Matrix4(); for (const h of hang) { a.makeRotationY(-h.s * TILT).setPosition(h.x, FY, h.z); for (const l of L) o.setMatrixAt(i++, b.multiplyMatrices(a, l)); } gallery.add(o); }, at0 = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z);
      parts(ring(FW, FH, BAR, .075, .012), lacquer, [at0(0, 0, -.02)]);
      parts(ring(FW - BAR * 2 + .004, FH - BAR * 2 + .004, .02, .03, .005), steel, [at0(0, 0, .004)]);
      parts(new T.BoxGeometry(FW - .04, FH - .04, .03), lacquer, [at0(0, 0, -.03)]);
      /* picture light: arm, slim bar, warm strip underneath */
      const bar = new T.CylinderGeometry(.024, .024, .74, 16); bar.rotateZ(PI / 2);
      parts(bar, steel, [at0(0, FH / 2 + .11, .25)]); parts(new T.BoxGeometry(.68, .008, .022), light, [at0(0, FH / 2 + .086, .247)]);
      { const c = new T.CatmullRomCurve3([new T.Vector3(0, FH / 2 - .01, .02), new T.Vector3(0, FH / 2 + .17, .06), new T.Vector3(0, FH / 2 + .11, .25)]); parts(new T.TubeGeometry(c, 14, .011, 8), steel, [at0(0, 0, 0)]); }
      /* two cables up to one hook on the rail */
      { const up = RAIL - FY - FH / 2, dx = FW * .36, len = Math.hypot(dx, up); parts(new T.CylinderGeometry(.0085, .0085, len, 6), steel, [-1, 1].map(s => new T.Matrix4().makeRotationZ(s * Math.atan2(dx, up)).setPosition(s * dx / 2, FH / 2 + up / 2, 0))); }
      for (const s of [-1, 1]) { const r = new T.Mesh(new T.BoxGeometry(.05, .05, 21), lacquer); r.position.set(s * FX, RAIL, -13); r.renderOrder = 2; gallery.add(r); } }
    const load = document.createElement('script'); load.src = cv.dataset.gallery; load.onload = () => hang.forEach(h => { const im = new Image(); im.onload = () => {
      const k = 560 / IW, w = Math.round((FW - BAR * 2) * k), hh = Math.round((FH - BAR * 2) * k), c = document.createElement('canvas'), x = c.getContext('2d'), ix = Math.round((w - 560) / 2), iy = Math.round((hh - 720) * .44); c.width = w; c.height = hh;
      /* ivory mat, lit from above, with a cut bevel around the photograph */
      let g = x.createRadialGradient(w / 2, -40, 60, w / 2, 0, hh * 1.05); g.addColorStop(0, '#fffdf8'); g.addColorStop(.5, '#f4f1ea'); g.addColorStop(1, '#dedad1'); x.fillStyle = g; x.fillRect(0, 0, w, hh);
      g = x.createLinearGradient(0, 0, 0, 26); g.addColorStop(0, 'rgba(30,26,20,.34)'); g.addColorStop(1, 'rgba(30,26,20,0)'); x.fillStyle = g; x.fillRect(0, 0, w, 26);
      const B = 7, edge = (p, col) => { x.fillStyle = col; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.fill(); }, l = ix, r = ix + 560, o = iy, d = iy + 720;
      edge([[l - B, o - B], [r + B, o - B], [r, o], [l, o]], '#b5afa4'); edge([[l - B, o - B], [l, o], [l, d], [l - B, d + B]], '#cfcac0'); edge([[r + B, o - B], [r, o], [r, d], [r + B, d + B]], '#d8d3ca'); edge([[l - B, d + B], [l, d], [r, d], [r + B, d + B]], '#ffffff');
      h.n === 'clean-part' ? x.drawImage(im, 24, 64, 510, 656, l, o, 560, 720) : x.drawImage(im, l, o, 560, 720); g = x.createLinearGradient(0, o, 0, o + 16); g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(l, o, 560, 16);
      const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; const mt = new T.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }); glow.push(mt);
      const m = new T.Mesh(new T.PlaneGeometry(FW - BAR * 2, FH - BAR * 2), mt); m.position.set(h.x, FY, h.z); m.rotation.y = -h.s * TILT; m.translateZ(.004); m.renderOrder = 2; m.frustumCulled = false; gallery.add(m); warm = 4; }; im.src = window.TEXG[h.n]; }); document.body.append(load);

    /* steam */
    const plane = new T.PlaneGeometry(1, 1), puffs = [], rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    const puff = (x, y, z, s, o, k) => { const m = new T.Mesh(plane, new T.MeshBasicMaterial({ alphaMap: k ? st2 : st1, color: '#ffffff', transparent: true, depthWrite: false, fog: false, opacity: 0 })); m.position.set(x, y, z); m.scale.set(s * (k ? 1.7 : 1), s, 1); m.renderOrder = 3; m.userData = { x, y, o, v: .1 + rnd() * .16, f: rnd() * 6, r: (rnd() - .5) * .5 }; E.add(m); puffs.push(m); };
    for (let i = 0; i < (small ? 9 : 15); i++) puff((rnd() - .5) * 22, -.2 + rnd() * 1.4, 1 + rnd() * 6, 5 + rnd() * 6, .26, i % 2);
    for (let i = 0; i < (small ? 6 : 12); i++) puff((rnd() - .5) * 7, .3 + rnd() * 2.6, -4 - rnd() * 13, 3 + rnd() * 4, .2, i % 2);
    for (let i = 0; i < (small ? 7 : 12); i++) puff((rnd() - .5) * 7, .6 + rnd() * 4.4, -18.5 - rnd() * 6, 5 + rnd() * 5, .62, 0);

    /* camera path: one stop per block of text */
    const K = [[0, 1.5, 20.5, 0, 4.1, 0], [3.2, .8, 11.2, -2.3, 4.7, 0], [1, 2.3, 0, 0, 0, 0], [-.35, 2.35, 0, 0, 0, 0], [.35, 2.3, 0, 0, 0, 0], [-.35, 2.35, 0, 0, 0, 0], [0, 2.7, -18, 0, 2.9, -30]];
    /* stops 2 to 5 stand in front of one frame each, leaving the text side free */
    let hold = .25; const aim = tall => { hold = tall ? .5 : .28; const F = [1, 2, 3, 4].map(g => -1.8 - 3.6 * g); F.forEach((z, i) => { K[i + 2][2] = z + (tall ? 6.5 : 5.6); }); F.forEach((z, i) => { const s = i % 2 ? -1 : 1, p = at(i + 2 + hold * .6), dx = s * FX - p[0], dz = z - p[2], d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz) - (tall ? 0 : s * .16), k = K[i + 2]; k[3] = p[0] + Math.sin(a) * d; k[5] = p[2] - Math.cos(a) * d; k[4] = FY + (tall ? -d * .13 : .1); }); };
    /* the eye rests on a frame while its text is on screen, then turns to the next */
    const look = u => { const i = Math.floor(u), f = u - i; return i < 2 || i > 5 ? u : i + soft(hold, 1, f); };
    const at = u => { u = clamp(u, 0, K.length - 1); const i = Math.min(K.length - 2, Math.floor(u)), f = u - i, g = k => K[clamp(k, 0, K.length - 1)]; return K[0].map((_, c) => { const a = g(i - 1)[c], b = g(i)[c], d = g(i + 1)[c], e = g(i + 2)[c]; return b + .5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }); };
    const blocks = [...wrap.querySelectorAll('[data-stop]')], foot = document.querySelector('[data-night]'), white = document.querySelector('.whiteout');
    let W = 0, HH = 0, u = 0, uT = 0, night = 0, stops = [], footTop = 1e9, on = false, mx = 0, my = 0, px = 0, py = 0, spin = 0, lastY = scrollY;
    let dayD = 20.5, nightD = 27, ox = 0, oy = 0, nx = 0, ny = 0; const panel = wrap.querySelector('.hero .panel');
    const fit = (x0, x1, y0, y1, w) => { const ppu = Math.min((x1 - x0) / w, (y1 - y0) / 11.6); return [HH / (2 * Math.tan(C.fov * PI / 360) * ppu), (x0 + x1) / 2 - W / 2, (y0 + y1) / 2 - HH / 2]; };
    const measure = () => { const r = cv.getBoundingClientRect(); W = r.width; HH = r.height; const vh = innerHeight, tall = W < vh * 1.05; R.setPixelRatio(dpr); R.setSize(W, HH, false); C.aspect = W / HH; C.fov = tall ? 50 : 35; aim(tall); word.scale.setScalar(tall ? .84 : .95); const y = scrollY;
      const b = panel.getBoundingClientRect(), top = b.top + y, wide = tall ? 11.4 : 13.4; [dayD, ox, oy] = tall ? fit(W * .03, W * .97, 76, top - 6, wide) : fit(b.right + 26, W - 26, 74, vh - 20, wide); [nightD, nx, ny] = fit(W * .04, W * .96, 76, vh * (tall ? .5 : .6), wide);
      C.updateProjectionMatrix(); stops = blocks.map(b => b.getBoundingClientRect().top + y); footTop = foot ? foot.getBoundingClientRect().top + y : 1e9; };
    const read = () => { const y = scrollY; let i = 0; while (i < stops.length - 1 && y >= stops[i + 1]) i++; uT = i >= stops.length - 1 ? stops.length - 1 : i + clamp((y - stops[i]) / (stops[i + 1] - stops[i])); };
    addEventListener('resize', () => { measure(); read(); }); addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    let slow = 0, frames = 0, prev = 0;
    const frame = now => {
      requestAnimationFrame(frame); const y = scrollY, end = wrap.offsetTop + wrap.offsetHeight, top = y < end, bottom = y + innerHeight > footTop; const show = (top || bottom) && !document.hidden;
      if (show !== on) { on = show; cv.style.visibility = show ? 'visible' : 'hidden'; } if (!show) { prev = now; lastY = y; return; }
      const dt = Math.min(.05, (now - prev) / 1000); if (prev && now - prev > 30 && now - prev < 200) slow++; frames++; if (frames === 90) { if (slow > 45 && dpr > 1) { dpr = Math.max(1, dpr * .75); measure(); } frames = slow = 0; } prev = now;
      read(); const isNight = bottom && !top; if (isNight !== !!night) { night = isNight ? 1 : 0; u = uT; }
      u += (uT - u) * (1 - Math.exp(-dt * 5.5)); if (window.__jump) u = uT; px += (mx - px) * .04; py += (my - py) * .04; spin += dt * .16 + (y - lastY) * .0016; lastY = y; turn(-spin);
      K[0][2] = dayD; const k = night ? [-.13 * nightD, .7, nightD, .2, 4.1, 0] : [...at(u).slice(0, 3), ...at(look(u)).slice(3)], first = night ? 1 : clamp(1 - u * 1.15), t = now / 1000;
      C.position.set(k[0] + px * .7, k[1] - py * .35, k[2]); C.lookAt(k[3] + px * .25, k[4], k[5]); { const f = first * first * (3 - 2 * first); C.setViewOffset(W, HH, -(night ? nx : ox * f), -(night ? ny : oy * f), W, HH); }
      E.fog.density = .034 / lerp(1, Math.max(1, (night ? nightD : dayD) / 20.5), first); mix.copy(night ? NIGHT : DAY); E.fog.color.copy(mix); E.background.copy(mix); sky.material.color.setScalar(night ? .02 : .985); sky.position.x = C.position.x; sky.position.z = C.position.z;
      hemi.intensity = night ? .16 : .92; sun.intensity = night ? 2.3 : 3.5; inside.intensity = night ? 120 : 0; rim.intensity = night ? 1.1 : .35; ground.material.color.set(night ? '#1d1d1f' : '#c5c4c3'); E.environmentIntensity = night ? .12 : .42;
      word.material.color.set(night ? '#f4f2ee' : '#111112'); word.material.opacity = night ? .96 : 1 - soft(.2, .8, u);
      for (const p of puffs) { const q = p.userData; p.position.x = q.x + Math.sin(t * q.v + q.f) * 1.3; p.position.y = q.y + Math.sin(t * q.v * .8 + q.f * 2) * .25; p.quaternion.copy(C.quaternion); p.rotateZ(q.r + t * .018 * (q.f > 3 ? 1 : -1)); const z = C.position.distanceTo(p.position); p.material.opacity = q.o * soft(.7, 4.2, z) * (night ? .22 : 1); }
      /* drawn unseen for a few frames after loading, so nothing stutters later */ gallery.visible = warm > 0 || !night && u > .5; if (warm) warm--; if (gallery.visible) { const o = night ? 0 : soft(.5, 1.1, u); for (const m of glow) m.opacity = o; }
      if (white) white.style.opacity = night ? 0 : soft(5.1, 5.95, u);
      R.render(E, C); if (!cv.dataset.ready) { cv.dataset.ready = '1'; document.documentElement.classList.add('gl'); }
    };
    measure(); read(); u = uT; R.shadowMap.needsUpdate = true; requestAnimationFrame(frame); if (document.fonts) document.fonts.ready.then(measure); addEventListener('load', measure); if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
  });
})();
