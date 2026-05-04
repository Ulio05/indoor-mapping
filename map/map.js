// ============================================================
//   DONNEES (remplacer par le JSON exporté depuis l'éditeur)
//   Format: { building, floors:[{ id, label, rooms:[...] }] }
//   Chaque room: { id, points:[[x,y],...], name, dept, icon, person:{...}|null }
// ============================================================

const DATA = {
  building: "Bâtiment A",
  floors: [
    {
      id: 0, label: "RDC",
      // couloirs optionnels — polygones gris, pas cliquables
      corridors: [
        { points: [[460,440],[600,60],[740,440],[680,490],[520,490]] }
      ],
      rooms: [
        {
          id:"r0_1",
          points:[[600,60],[740,440],[680,490],[620,400],[560,400],[500,490],[460,440]],
          name:"Hall entrée", dept:"common", icon:"🚪", person: null
        },
        {
          id:"r0_2",
          points:[[100,900],[350,900],[440,700],[280,600]],
          name:"B.001 — Accueil", dept:"Administration",
          person:{ name:"Léa Bernard",  role:"Chargée d'accueil",   email:"l.bernard@bat-a.fr",  phone:"04 76 01 00 00" }
        },
        {
          id:"r0_3",
          points:[[350,900],[520,900],[480,720],[440,700]],
          name:"B.002 — Comptabilité", dept:"Finance",
          person:{ name:"Alain Morel",  role:"Comptable",           email:"a.morel@bat-a.fr",    phone:"04 76 01 00 01" }
        },
        {
          id:"r0_4",
          points:[[280,600],[440,700],[480,720],[380,760],[200,700]],
          name:"B.003 — RH", dept:"Ressources Humaines",
          person:{ name:"Claire Sion",  role:"DRH",                 email:"c.sion@bat-a.fr",     phone:"04 76 01 00 02" }
        },
        {
          id:"r0_5",
          points:[[100,900],[280,600],[200,700],[130,800]],
          name:"Salle réunion A", dept:"common", icon:"📋", person: null
        },
        {
          id:"r0_6",
          points:[[520,900],[700,900],[700,720],[480,720]],
          name:"Cafétéria", dept:"common", icon:"☕", person: null
        },
        {
          id:"r0_7",
          points:[[700,900],[880,900],[860,720],[700,720]],
          name:"B.004 — DSI", dept:"DSI",
          person:{ name:"Pierre Kim",   role:"Directeur SI",        email:"p.kim@bat-a.fr",      phone:"04 76 01 00 03" }
        },
        {
          id:"r0_8",
          points:[[880,900],[1100,900],[960,700],[860,720]],
          name:"B.005 — Développement", dept:"Développement",
          person:{ name:"Sara Ouali",   role:"Dev Senior",          email:"s.ouali@bat-a.fr",    phone:"04 76 01 00 04" }
        },
        {
          id:"r0_9",
          points:[[1100,900],[960,700],[900,600],[1020,700]],
          name:"B.006 — Recherche", dept:"Recherche",
          person:{ name:"Dr. Yves Forêt","role":"Chercheur",        email:"y.foret@bat-a.fr",    phone:"04 76 01 00 05" }
        },
        {
          id:"r0_10",
          points:[[460,440],[500,490],[380,560],[280,600]],
          name:"B.007 — Direction", dept:"Direction",
          person:{ name:"Marie Fontan", role:"PDG",                 email:"m.fontan@bat-a.fr",   phone:"04 76 01 00 00" }
        },
        {
          id:"r0_11",
          points:[[740,440],[820,600],[960,700],[900,600],[800,490]],
          name:"Salle conf.", dept:"common", icon:"📋", person: null
        },
        {
          id:"r0_12",
          points:[[500,490],[520,490],[680,490],[740,440],[800,490],[820,600],[700,640],[380,640],[280,600],[380,560]],
          name:"Open Space RDC", dept:"Développement", icon:"💻",
          person:{ name:"Équipe Dev",   role:"Développeurs",        email:"dev@bat-a.fr",         phone:"04 76 01 00 10" }
        },
      ]
    },

    {
      id: 1, label: "R+1",
      corridors: [
        { points: [[520,200],[600,60],[680,200],[640,240],[560,240]] }
      ],
      rooms: [
        {
          id:"r1_1",
          points:[[600,60],[680,200],[640,240],[600,180],[560,240],[520,200]],
          name:"Cage escalier", dept:"common", icon:"🪜", person: null
        },
        {
          id:"r1_2",
          points:[[600,60],[520,200],[420,320],[340,260]],
          name:"B.101 — Direction", dept:"Direction",
          person:{ name:"Marie Fontan", role:"PDG",                 email:"m.fontan@bat-a.fr",   phone:"04 76 01 00 00" }
        },
        {
          id:"r1_3",
          points:[[340,260],[420,320],[360,420],[240,380]],
          name:"B.102 — Admin", dept:"Administration",
          person:{ name:"Julien Roux",  role:"Responsable Admin",   email:"j.roux@bat-a.fr",     phone:"04 76 01 01 01" }
        },
        {
          id:"r1_4",
          points:[[240,380],[360,420],[300,560],[160,540],[140,440]],
          name:"B.103 — Finance", dept:"Finance",
          person:{ name:"Nadia Levy",   role:"DAF",                 email:"n.levy@bat-a.fr",     phone:"04 76 01 01 02" }
        },
        {
          id:"r1_5",
          points:[[160,540],[300,560],[260,700],[100,720],[100,620]],
          name:"B.104 — RH", dept:"Ressources Humaines",
          person:{ name:"Thomas Brun",  role:"RRH",                 email:"t.brun@bat-a.fr",     phone:"04 76 01 01 03" }
        },
        {
          id:"r1_6",
          points:[[100,720],[260,700],[300,860],[100,900]],
          name:"Salle réunion R+1", dept:"common", icon:"📋", person: null
        },
        {
          id:"r1_7",
          points:[[600,60],[680,200],[760,320],[860,260]],
          name:"B.105 — Conf.", dept:"common", icon:"📹", person: null
        },
        {
          id:"r1_8",
          points:[[860,260],[760,320],[820,440],[960,400],[980,320]],
          name:"B.106 — Dev Frontend", dept:"Développement",
          person:{ name:"Camille Verne","role":"Dev Frontend",      email:"c.verne@bat-a.fr",    phone:"04 76 01 01 04" }
        },
        {
          id:"r1_9",
          points:[[960,400],[820,440],[860,580],[1000,560],[1020,480]],
          name:"B.107 — Recherche", dept:"Recherche",
          person:{ name:"Dr. Ana Solis","role":"Chercheuse",        email:"a.solis@bat-a.fr",    phone:"04 76 01 01 05" }
        },
        {
          id:"r1_10",
          points:[[1000,560],[860,580],[900,740],[1060,700],[1080,620]],
          name:"B.108 — DSI", dept:"DSI",
          person:{ name:"Marc Duval",   role:"SysAdmin",            email:"m.duval@bat-a.fr",    phone:"04 76 01 01 06" }
        },
        {
          id:"r1_11",
          points:[[900,740],[1060,700],[1100,900],[700,900]],
          name:"Open Space R+1", dept:"Développement", icon:"💻",
          person:{ name:"Équipe Dev R+1","role":"Dev / UX",         email:"dev@bat-a.fr",         phone:"04 76 01 01 00" }
        },
        {
          id:"r1_12",
          points:[[300,860],[500,840],[500,900],[100,900]],
          name:"Kitchenette R+1", dept:"common", icon:"☕", person: null
        },
        {
          id:"r1_13",
          points:[[420,320],[560,240],[640,240],[760,320],[820,440],[560,500],[420,500],[360,420]],
          name:"Open Space central", dept:"Développement", icon:"💻",
          person:{ name:"Équipe R+1",   role:"Dev / Design",        email:"dev@bat-a.fr",         phone:"04 76 01 01 10" }
        },
        {
          id:"r1_14",
          points:[[420,500],[560,500],[500,840],[300,860],[260,700],[300,560],[360,420]],
          name:"Cafétéria / Repos", dept:"common", icon:"🛋️", person: null
        },
        {
          id:"r1_15",
          points:[[560,500],[820,440],[860,580],[700,700],[500,840]],
          name:"Salle formation", dept:"common", icon:"🎓", person: null
        },
      ]
    },

    {
      id: 2, label: "R+2",
      corridors: [],
      rooms: [
        {
          id:"r2_1",
          points:[[600,60],[700,260],[500,260]],
          name:"Terrasse sommet", dept:"common", icon:"🌿", person: null
        },
        {
          id:"r2_2",
          points:[[600,60],[500,260],[360,340],[280,200]],
          name:"B.201 — DG", dept:"Direction",
          person:{ name:"Marie Fontan", role:"PDG",                 email:"m.fontan@bat-a.fr",   phone:"04 76 01 00 00" }
        },
        {
          id:"r2_3",
          points:[[600,60],[700,260],[840,340],[920,200]],
          name:"B.202 — DRH", dept:"Ressources Humaines",
          person:{ name:"Claire Sion",  role:"DRH",                 email:"c.sion@bat-a.fr",     phone:"04 76 01 00 02" }
        },
        {
          id:"r2_4",
          points:[[280,200],[360,340],[280,480],[140,400],[100,300]],
          name:"B.203 — Juridique", dept:"Administration",
          person:{ name:"Isabelle Fort","role":"Juriste",           email:"i.fort@bat-a.fr",     phone:"04 76 01 02 01" }
        },
        {
          id:"r2_5",
          points:[[140,400],[280,480],[220,640],[100,680],[100,540]],
          name:"B.204 — Compta R+2", dept:"Finance",
          person:{ name:"Luc Besnard",  role:"Expert-comptable",    email:"l.besnard@bat-a.fr",  phone:"04 76 01 02 02" }
        },
        {
          id:"r2_6",
          points:[[100,680],[220,640],[260,800],[100,900]],
          name:"Salle archives", dept:"common", icon:"📂", person: null
        },
        {
          id:"r2_7",
          points:[[920,200],[840,340],[960,480],[1060,400],[1100,300]],
          name:"B.205 — Innovation", dept:"Recherche",
          person:{ name:"Julien Côté",  role:"Innovation Manager",  email:"j.cote@bat-a.fr",     phone:"04 76 01 02 03" }
        },
        {
          id:"r2_8",
          points:[[1060,400],[960,480],[1020,640],[1100,600],[1100,480]],
          name:"B.206 — Veille", dept:"Recherche",
          person:{ name:"Nora Dumont",  role:"Veille stratégique",  email:"n.dumont@bat-a.fr",   phone:"04 76 01 02 04" }
        },
        {
          id:"r2_9",
          points:[[1020,640],[900,800],[1100,900],[1100,760]],
          name:"B.207 — Recherche", dept:"Recherche",
          person:{ name:"Dr. Paul Remy","role":"Chercheur principal",email:"p.remy@bat-a.fr",    phone:"04 76 01 02 05" }
        },
        {
          id:"r2_10",
          points:[[360,340],[500,260],[700,260],[840,340],[700,460],[500,460]],
          name:"Grande salle conf.", dept:"common", icon:"📹", person: null
        },
        {
          id:"r2_11",
          points:[[280,480],[360,340],[500,460],[440,620],[300,580]],
          name:"B.208 — Dev R+2", dept:"Développement",
          person:{ name:"Hugo Blanc",   role:"Architect logiciel",  email:"h.blanc@bat-a.fr",    phone:"04 76 01 02 06" }
        },
        {
          id:"r2_12",
          points:[[700,460],[840,340],[960,480],[880,620],[740,620]],
          name:"B.209 — UX/Design", dept:"Développement",
          person:{ name:"Eva Moreau",   role:"Designer UX/UI",      email:"e.moreau@bat-a.fr",   phone:"04 76 01 02 07" }
        },
        {
          id:"r2_13",
          points:[[300,580],[440,620],[500,800],[260,800],[220,640]],
          name:"Espace détente", dept:"common", icon:"🌿", person: null
        },
        {
          id:"r2_14",
          points:[[500,460],[700,460],[740,620],[600,700],[500,800],[440,620]],
          name:"Bibliothèque R+2", dept:"common", icon:"📚", person: null
        },
        {
          id:"r2_15",
          points:[[740,620],[880,620],[900,800],[500,800],[600,700]],
          name:"Open Space R+2", dept:"Développement", icon:"💻",
          person:{ name:"Équipe R+2",   role:"Dev / Architecture",  email:"dev@bat-a.fr",         phone:"04 76 01 02 00" }
        },
      ]
    }
  ]
};


// ============================================================
//   COULEURS par departement
// ============================================================

const DEPT_C = {
  "Direction"          : { fill:"#B5D4F4", stroke:"#185FA5", textFill:"#0C447C", badge:"#daeaf7", badgeText:"#185FA5" },
  "Développement"      : { fill:"#C0DD97", stroke:"#3B6D11", textFill:"#27500A", badge:"#d5eab8", badgeText:"#3B6D11" },
  "Ressources Humaines": { fill:"#FAC775", stroke:"#854F0B", textFill:"#633806", badge:"#f5d89a", badgeText:"#854F0B" },
  "Administration"     : { fill:"#FAC775", stroke:"#8a5200", textFill:"#633806", badge:"#f5d89a", badgeText:"#8a5200" },
  "Finance"            : { fill:"#FAC775", stroke:"#8a5200", textFill:"#633806", badge:"#f5d89a", badgeText:"#8a5200" },
  "Recherche"          : { fill:"#F4C0D1", stroke:"#993556", textFill:"#72243E", badge:"#f0bdd0", badgeText:"#993556" },
  "DSI"                : { fill:"#D3D1C7", stroke:"#5F5E5A", textFill:"#3a3a38", badge:"#dddbd3", badgeText:"#5F5E5A" },
  "common"             : { fill:"#E8E5DF", stroke:"#A8A59E", textFill:"#555452", badge:"#dddbd3", badgeText:"#777" },
};

function getColor(dept) {
  return DEPT_C[dept] || DEPT_C["common"];
}


// ============================================================
//   ETAT
// ============================================================

let curFloor   = 0;
let scale      = 1;
let panX       = 0;
let panY       = 0;
let isDragging = false;
let dragStart  = { x:0, y:0 };
let hlRoom     = null;   // id de la piece surlignee
let hlTimer    = null;

const mapSvg  = document.getElementById('map-svg');
const mapArea = document.getElementById('map-area');
const roomsG  = document.getElementById('rooms-g');
const corrG   = document.getElementById('corridors-g');


// ============================================================
//   GRILLE
// ============================================================

function drawGrid() {
  const g    = document.getElementById('grid-g');
  g.innerHTML = '';
  const step = 40;
  const W    = 1200, H = 960;

  for (let x = 0; x <= W; x += step) {
    const big = x % (step * 5) === 0;
    const l   = makeSvgEl('line');
    l.setAttribute('x1', x); l.setAttribute('y1', 0);
    l.setAttribute('x2', x); l.setAttribute('y2', H);
    l.setAttribute('class', big ? 'gcm' : 'gc');
    g.appendChild(l);
  }
  for (let y = 0; y <= H; y += step) {
    const big = y % (step * 5) === 0;
    const l   = makeSvgEl('line');
    l.setAttribute('x1', 0);  l.setAttribute('y1', y);
    l.setAttribute('x2', W);  l.setAttribute('y2', y);
    l.setAttribute('class', big ? 'gcm' : 'gc');
    g.appendChild(l);
  }
}


// ============================================================
//   RENDU DES PIECES
// ============================================================

function renderFloor() {
  roomsG.innerHTML = '';
  corrG.innerHTML  = '';

  const fl = DATA.floors[curFloor];

  // couloirs en premier (sous les pieces)
  (fl.corridors || []).forEach(corr => {
    const poly = makeSvgEl('polygon');
    poly.setAttribute('points', ptsToStr(corr.points));
    poly.setAttribute('class', 'couloir');
    corrG.appendChild(poly);
  });

  // pieces
  fl.rooms.forEach(room => {
    const c    = getColor(room.dept);
    const isHl = room.id === hlRoom;

    const poly = makeSvgEl('polygon');
    poly.setAttribute('points', ptsToStr(room.points));
    poly.setAttribute('fill',   c.fill);
    poly.setAttribute('stroke', isHl ? '#378ADD' : c.stroke);
    poly.setAttribute('class',  'room-shape' + (isHl ? ' hl' : ''));
    poly.setAttribute('data-id', room.id);
    poly.onclick = () => selectRoom(room);
    roomsG.appendChild(poly);

    // label au centroide
    const [cx, cy] = centroid(room.points);

    if (room.icon) {
      const ico = makeSvgEl('text');
      ico.setAttribute('x', cx);
      ico.setAttribute('y', cy - 7);
      ico.setAttribute('text-anchor', 'middle');
      ico.setAttribute('dominant-baseline', 'middle');
      ico.setAttribute('font-size', '14');
      ico.setAttribute('font-family', 'sans-serif');
      ico.setAttribute('pointer-events', 'none');
      ico.textContent = room.icon;
      roomsG.appendChild(ico);
    }

    const lbl = makeSvgEl('text');
    lbl.setAttribute('x', cx);
    lbl.setAttribute('y', room.icon ? cy + 9 : cy);
    lbl.setAttribute('class', 'room-lbl');
    lbl.setAttribute('fill', c.textFill);

    // nom court pour pas depasser la piece
    const short = room.name.length > 20 ? room.name.slice(0, 18) + '…' : room.name;
    lbl.textContent = short;
    roomsG.appendChild(lbl);

    // petit point si personne associee
    if (room.person && !isHl) {
      const dot = makeSvgEl('circle');
      // coin haut droit approximatif — prend le x max et le y min du polygone
      const xmax = Math.max(...room.points.map(p => p[0]));
      const ymin = Math.min(...room.points.map(p => p[1]));
      dot.setAttribute('cx', xmax - 8);
      dot.setAttribute('cy', ymin + 8);
      dot.setAttribute('r',  4);
      dot.setAttribute('fill',   c.stroke);
      dot.setAttribute('class',  'person-dot');
      dot.setAttribute('opacity', '0.7');
      roomsG.appendChild(dot);
    }
  });
}


// ============================================================
//   SELECTION
// ============================================================

function selectRoom(room) {
  const empty = document.getElementById('info-empty');
  const card  = document.getElementById('info-card');

  if (!room) {
    empty.classList.remove('hide');
    card.classList.remove('show');
    return;
  }

  const c = getColor(room.dept);
  const p = room.person;

  if (!p) {
    // espace commun sans personne — affiche quand meme le nom
    empty.classList.add('hide');
    card.classList.add('show');
    document.getElementById('ic-av').textContent   = room.icon || '🏢';
    document.getElementById('ic-av').style.background = c.fill;
    document.getElementById('ic-av').style.color   = c.stroke;
    document.getElementById('ic-name').textContent = room.name;
    document.getElementById('ic-role').textContent = 'Espace commun';
    document.getElementById('ic-room').textContent = room.name;
    document.getElementById('ic-floor').textContent = DATA.floors[curFloor].label;
    const dp = document.getElementById('ic-dept');
    dp.textContent       = room.dept || 'Commun';
    dp.style.background  = c.badge || '#eee';
    dp.style.color       = c.badgeText || '#555';
    document.getElementById('ic-email').textContent = '—';
    document.getElementById('ic-phone').textContent = '—';
    return;
  }

  // initiales pour l'avatar
  const initials = p.name.split(' ').map(w => w[0] || '').join('').slice(0,2).toUpperCase();

  empty.classList.add('hide');
  card.classList.add('show');

  document.getElementById('ic-av').textContent   = initials;
  document.getElementById('ic-av').style.background = c.badge;
  document.getElementById('ic-av').style.color   = c.badgeText;
  document.getElementById('ic-name').textContent = p.name;
  document.getElementById('ic-role').textContent = p.role;
  document.getElementById('ic-room').textContent = room.name;
  document.getElementById('ic-floor').textContent = DATA.floors[curFloor].label;

  const dp = document.getElementById('ic-dept');
  dp.textContent       = p.dept || room.dept;
  dp.style.background  = c.badge;
  dp.style.color       = c.badgeText;

  document.getElementById('ic-email').textContent = p.email || '—';
  document.getElementById('ic-phone').textContent = p.phone || '—';
}


// ============================================================
//   ONGLETS ETAGE
// ============================================================

function buildTabs() {
  const tabs = document.getElementById('floor-tabs');
  tabs.innerHTML = '';
  DATA.floors.forEach((f, i) => {
    const btn = document.createElement('button');
    btn.className = 'ftab' + (i === 0 ? ' on' : '');
    btn.textContent = f.label;
    btn.onclick = () => switchFloor(i);
    tabs.appendChild(btn);
  });
}

function switchFloor(idx) {
  curFloor = idx;
  document.querySelectorAll('.ftab').forEach((b,i) => b.classList.toggle('on', i===idx));
  document.getElementById('floor-lbl').textContent = 'Étage — ' + DATA.floors[idx].label;
  hlRoom = null;
  renderFloor();
  resetView();
  selectRoom(null);
}


// ============================================================
//   PAN & ZOOM
// ============================================================

function resetView() {
  const aW = mapArea.clientWidth;
  const aH = mapArea.clientHeight;
  const svgW = 1200, svgH = 960;
  const margin = 40;
  scale = Math.min((aW - margin*2) / svgW, (aH - margin*2) / svgH);
  panX  = (aW - svgW * scale) / 2;
  panY  = (aH - svgH * scale) / 2;
  applyTransform();
}

function applyTransform() {
  mapSvg.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
  document.getElementById('zoom-pct').textContent = Math.round(scale * 100) + '%';
}

// drag
mapArea.addEventListener('mousedown', e => {
  if (e.target.closest('.room-shape') || e.target.closest('#zoom-ctrl')) return;
  isDragging = true;
  dragStart  = { x: e.clientX - panX, y: e.clientY - panY };
  mapArea.classList.add('dragging');
});
window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  panX = e.clientX - dragStart.x;
  panY = e.clientY - dragStart.y;
  applyTransform();
});
window.addEventListener('mouseup', () => {
  isDragging = false;
  mapArea.classList.remove('dragging');
});

// molette
mapArea.addEventListener('wheel', e => {
  e.preventDefault();
  const rect  = mapArea.getBoundingClientRect();
  const mx    = e.clientX - rect.left;
  const my    = e.clientY - rect.top;
  const delta = e.deltaY > 0 ? 0.87 : 1.15;
  const ns    = Math.min(Math.max(scale * delta, 0.2), 5);
  panX = mx - (mx - panX) * (ns / scale);
  panY = my - (my - panY) * (ns / scale);
  scale = ns;
  applyTransform();
}, { passive: false });

// boutons zoom
function zoomBy(f) {
  const cx = mapArea.clientWidth  / 2;
  const cy = mapArea.clientHeight / 2;
  const ns = Math.min(Math.max(scale * f, 0.2), 5);
  panX = cx - (cx - panX) * (ns / scale);
  panY = cy - (cy - panY) * (ns / scale);
  scale = ns;
  applyTransform();
}

document.getElementById('zin').onclick    = () => zoomBy(1.25);
document.getElementById('zout').onclick   = () => zoomBy(0.8);
document.getElementById('zreset').onclick = resetView;


// ============================================================
//   RECHERCHE
// ============================================================

function allRooms() {
  const acc = [];
  DATA.floors.forEach(f => {
    f.rooms.forEach(r => {
      acc.push({ ...r, floorIdx: f.id, floorLabel: f.label });
    });
  });
  return acc;
}

const searchEl = document.getElementById('search');
const searchResEl = document.getElementById('search-res');

searchEl.addEventListener('input', () => {
  const q = searchEl.value.trim().toLowerCase();
  searchResEl.innerHTML = '';

  if (!q) { searchResEl.classList.remove('open'); return; }

  const hits = allRooms().filter(r => {
    const p = r.person || {};
    return [r.name, p.name, p.role, p.dept, r.dept, p.email]
      .filter(Boolean)
      .some(s => s.toLowerCase().includes(q));
  });

  if (!hits.length) {
    searchResEl.innerHTML = '<div class="sr-empty">Aucun résultat</div>';
    searchResEl.classList.add('open');
    return;
  }

  hits.slice(0, 10).forEach(r => {
    const c   = getColor(r.dept);
    const div = document.createElement('div');
    div.className = 'sr-row';

    const displayName = r.person ? r.person.name : r.name;
    const sub = r.person ? r.person.role + ' · ' + r.name : r.dept || '';

    div.innerHTML = `
      <div class="sr-dot" style="background:${c.fill};border:1px solid ${c.stroke}"></div>
      <div class="sr-infos">
        <div class="sr-name">${displayName}</div>
        <div class="sr-sub">${sub}</div>
      </div>
      <span class="sr-badge">${r.floorLabel}</span>
    `;

    div.onclick = () => {
      searchEl.value = '';
      searchResEl.classList.remove('open');
      goToRoom(r);
    };

    searchResEl.appendChild(div);
  });

  searchResEl.classList.add('open');
});

// ferme si clic ailleurs
document.addEventListener('click', e => {
  if (!e.target.closest('#search-wrap')) searchResEl.classList.remove('open');
});

searchEl.addEventListener('keydown', e => {
  if (e.key === 'Escape') { searchResEl.classList.remove('open'); searchEl.blur(); }
});


// ============================================================
//   GO TO ROOM (depuis la recherche)
// ============================================================

function goToRoom(room) {
  const jump = () => {
    if (hlTimer) clearTimeout(hlTimer);
    hlRoom = room.id;
    renderFloor();

    // centre la vue sur le centroide de la piece
    const [cx, cy] = centroid(room.points);
    panX = mapArea.clientWidth  / 2 - cx * scale;
    panY = mapArea.clientHeight / 2 - cy * scale;
    applyTransform();

    selectRoom(room);

    // enleve le surlignage apres 3s
    hlTimer = setTimeout(() => {
      hlRoom = null;
      renderFloor();
    }, 3000);
  };

  if (room.floorIdx !== curFloor) {
    switchFloor(room.floorIdx);
    setTimeout(jump, 60);
  } else {
    jump();
  }
}


// ============================================================
//   UTILITAIRES
// ============================================================

// cree un element SVG
function makeSvgEl(tag) {
  return document.createElementNS('http://www.w3.org/2000/svg', tag);
}

// converti tableau de points en string SVG "x1,y1 x2,y2 ..."
function ptsToStr(pts) {
  return pts.map(p => p[0]+','+p[1]).join(' ');
}

// centroide d'un polygone (moyenne des sommets)
function centroid(pts) {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return [cx, cy];
}


// ============================================================
//   INIT
// ============================================================

drawGrid();
buildTabs();
switchFloor(0);
