/* =============================================================
   HP Natural Farming Platform – clickable mockup logic
   Plain JS, no build. All data below is illustrative dummy data.
   ============================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = n => '₹ ' + Number(n).toLocaleString('en-IN');

/* ---------------- Walkthrough screens + design notes ---------------- */
const SCREENS = [
  { id: 'landing', t: 'Home / Login (Bilingual)', n: ['Bilingual EN / हिंदी toggle (top-right) – applies across the portal.', 'Two user families: Farmer / FPO / Co-op / Other and Department User, plus a public Track Application tab.', 'Farmer authenticates by <b>Agristack Farmer ID, Aadhaar or Registered Mobile</b> → OTP.', 'Unregistered number → no OTP, user is prompted to Register.', 'Login without Agristack ID → advisory popup to create Farmer ID for full benefits.'], r: 'Home Page / Login · Role-based registration · Authentication types' },
  { id: 'register', t: 'Registration (6-step wizard)', n: ['Stakeholder type: Farmer, FPO, Co-operative, Other. FPO / Co-op adds <b>organisation, President &amp; Member</b> capture.', 'Click <b>Fetch details from Agristack</b> → basic &amp; land fields auto-populate (green, tagged ✓ Agristack). Tick “I do not have Farmer ID” → blank form + alert.', 'HP revenue masters: District → Tehsil → Block → Gram Panchayat → Village; Khewat / Khatauni / Khasra; Bigha/Kanal/Hectare.', 'NF parameters: area under NF, commodity, variety, sowing date, expected harvest, farming method, irrigation (incl. Kuhl), desi cow, NF inputs, CETARA-NF status.', 'Draft auto-save; purpose-specific DPDP consent before submit.'], r: 'Registration screen · Natural farming details · Masters as in Himachal' },
  { id: 'f-dash', t: 'Farmer Dashboard', n: ['Flashing Govt updates ticker (pause on hover).', 'At-a-glance: sales, purchases, net NF income, active buyers.', 'Weather (5-day) + NF advisories contextual to the farmer\'s block &amp; crops.', 'Application status &amp; quick actions in one place.'], r: 'Dashboard · New updates from Govt · Advisories · Weather info' },
  { id: 'f-profile', t: 'Farmer Profile', n: ['Single view of personal, land, NF, bank, documents &amp; certificates.', 'Fields sourced from Agristack are locked (edit via correction request with audit trail).', 'Blockchain anchored profile hash shown for trust.'], r: 'Registered farmers – Profile screen' },
  { id: 'f-ledger', t: 'Sale / Purchase Ledger', n: ['Unified ledger of produce sales and input purchases.', 'Filter by type, season, commodity; running totals.', 'Each entry carries a blockchain reference for traceability.', 'Export to PDF / Excel.'], r: 'Dashboard – Ledger of sale & purchase' },
  { id: 'f-buyers', t: 'Buyers List', n: ['Verified buyers who have purchased or are interested in the farmer\'s produce.', 'Ratings, commodities, last transaction, contact.', 'Filter by buyer type: FPO, APMC trader, retail chain, hotel, exporter, govt procurement.'], r: 'Buyer\'s list' },
  { id: 'f-income', t: 'Income from Natural Farming', n: ['Monthly income trend (single-series chart with hover values).', 'Commodity-wise contribution.', 'Cost of cultivation: NF vs conventional – shows the savings story to the farmer.'], r: 'Income generated from Natural Farming' },
  { id: 'f-services', t: 'Service Catalogue', n: ['Every service follows <b>Service → Eligibility → Application → Documents → Submission → Status → Outcome</b>.', 'Click a service card – a 7-stage pipeline shows where the farmer is and the <b>next action</b>.', '“My Applications” lists all with status.'], r: 'Farmer-facing service catalogue' },
  { id: 'f-auction', t: 'Digital Marketing & E-Auction', n: ['List eligible NF produce (lot, grade, qty, reserve price).', 'Live auctions with countdown, current highest bid, bid history.', 'Price discovery trend for the commodity.', 'Settlement status after auction closes.'], r: 'Digital Agricultural Marketing and E-Auction Support' },
  { id: 'f-card', t: 'Blockchain-secured Smart Card', n: ['Click the card to flip (front / back).', 'QR verifies the farmer record at physical &amp; digital touchpoints.', '<b>Verify on blockchain</b> shows the anchored transaction.', 'Download certificate, request re-print, or block a lost card.'], r: 'Blockchain-Secured Smart Card · Certificate' },
  { id: 'f-grievance', t: 'Grievance Redressal', n: ['Raise grievance by category: registration, application, scheme benefit, traceability, Smart Card, platform.', 'Track with SLA &amp; escalation timeline.', 'Feedback on resolution; re-open if unsatisfied.'], r: 'Grievance Redressal Module' },
  { id: 'f-knowledge', t: 'Knowledge Hub', n: ['Searchable (type in the box) and filtered by category &amp; user group.', 'NF literature, guidelines, schemes, circulars, training, videos, FAQs.', 'Links to State &amp; National scheme portals.'], r: 'Agricultural knowledge & Government programmes section' },
  { id: 'f-consent', t: 'My Consents (DPDP Act 2023)', n: ['Purpose-wise consent with toggle to withdraw / grant.', 'Withdrawal asks for confirmation &amp; is recorded.', 'Auditable consent trail with timestamp, channel, notice version and blockchain hash.', 'Data principal rights: access, correction, erasure, nomination.'], r: 'Consent Management Module (DPDP Act, 2023)' },
  { id: 'a-dash', t: 'Department Dashboard (drill-down)', n: ['Drill-down: <b>State → District → Block → GP</b> – click a district row or tile.', 'Registration, applications (received / pending / approved), scheme progress, area, smart cards, grievances, traceability.', 'Data-quality indicators &amp; alerts/exceptions.', 'Strictly role-based – a BTM sees only own block.'], r: '3.6 Departmental Dashboards and Monitoring' },
  { id: 'a-queue', t: 'Verification Queue (Block-wise)', n: ['Block officer scrutinises applications with document checklist.', 'Actions: <b>Approve / Send back for correction / Reject</b> with remarks.', 'Complete audit trail per application.', 'Approval auto-generates certificate &amp; Smart Card print request.'], r: 'Document upload & verification workflows · audit trail' },
  { id: 'a-cert', t: 'Certificates & Smart Card Printing', n: ['Auto-generated certificate after verification (digitally signed).', 'Batch push to Smart Card print queue; dispatch tracking.', 'Certificate hash anchored on blockchain.'], r: 'Auto generation of certificate · Smart card' },
  { id: 'a-griev', t: 'Grievance Desk (Officer)', n: ['Officer view of grievances in jurisdiction with SLA countdown.', 'Assign, respond, resolve, escalate.', 'Breached SLA auto-escalates to next level.'], r: 'Grievance Redressal Module' },
  { id: 'a-search', t: 'Search & Document Management', n: ['Universal search across farmer, application, Smart Card, certificate, grievance, traceability lot &amp; transaction IDs.', 'Role-based visibility per document.'], r: 'Controlled document management & advanced search' },
  { id: 'a-reports', t: 'Reporting Engine', n: ['Nine standard departmental reports + custom report builder.', 'Filters: hierarchy, scheme, date range; sort, export PDF / Excel / CSV, print, schedule e-mail.'], r: 'Configurable reporting engine' },
  { id: 'a-config', t: 'Configuration Console', n: ['No-code form builder for Department forms (online/offline).', 'Workflow states, role-based routing, SLA/TAT, escalation.', 'Roles &amp; permissions matrix, notification templates.', 'Every configuration change is authenticated &amp; audit-logged.'], r: 'Configurable digital forms & workflow · Authorised configuration console' }
];
let cur = 0;

/* ---------------- Routing ---------------- */
function showView(v) { $$('.view').forEach(x => x.classList.toggle('hidden', x.id !== 'v-' + v)); window.scrollTo(0, 0); }
function go(id) {
  const i = SCREENS.findIndex(s => s.id === id);
  if (i > -1) cur = i;
  if (id === 'landing') showView('landing');
  else if (id === 'register') { showView('register'); regGo(1); }
  else if (id.startsWith('f-')) { showView('farmer'); renderF(id); }
  else if (id.startsWith('a-')) { showView('admin'); renderA(id); }
  syncWT();
}
function fnav(id) { go(id); }
function syncWT() {
  const s = SCREENS[cur];
  $('#wtSelect').value = s.id;
  $('#wtStep').textContent = (cur + 1) + ' / ' + SCREENS.length;
  $('#wtnTitle').textContent = (cur + 1) + '. ' + s.t;
  $('#wtnBody').innerHTML = '<ul>' + s.n.map(x => '<li>' + x + '</li>').join('') + '</ul><div class="ref">📌 Requirement: ' + s.r + '</div>';
}
function toggleNotes(force) {
  const on = force ?? $('#wtNotes').classList.contains('hidden');
  $('#wtNotes').classList.toggle('hidden', !on);
  $('#wtNotesBtn').classList.toggle('on', on);
}

/* ---------------- Utilities ---------------- */
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2800);
}
function modal(title, body, foot = '', size = '') {
  $('#modalRoot').innerHTML = '<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal ' + size + '"><div class="modal-h"><span>' + title + '</span><button class="btn btn-ghost btn-sm" onclick="closeModal()">✕</button></div><div class="modal-b">' + body + '</div>' + (foot ? '<div class="modal-f">' + foot + '</div>' : '') + '</div></div>';
}
function closeModal() { $('#modalRoot').innerHTML = ''; }
function bars(data, fmt = v => v) {
  const max = Math.max(...data.map(d => d[1]));
  return '<div class="bars">' + data.map(d => '<div class="bar"><span class="tip">' + d[0] + ': ' + fmt(d[1]) + '</span><i style="height:' + (d[1] / max * 100) + '%"></i></div>').join('') + '</div><div class="bar-x">' + data.map(d => '<span>' + d[0] + '</span>').join('') + '</div>';
}
function hbars(data, fmt = v => v) {
  const max = Math.max(...data.map(d => d[1]));
  return data.map(d => '<div class="hbar"><span>' + d[0] + '</span><span class="t"><i style="width:' + (d[1] / max * 100) + '%"></i></span><span class="num">' + fmt(d[1]) + '</span></div>').join('');
}
function badge(s) {
  const m = { Approved: 'ok', Resolved: 'ok', Verified: 'ok', Settled: 'ok', Active: 'ok', Granted: 'ok', Completed: 'ok', Delivered: 'ok', Printed: 'ok', Pending: 'warn', 'In Progress': 'warn', 'Under Scrutiny': 'warn', 'Query Raised': 'info', 'Correction Sought': 'info', Open: 'info', Live: 'bad', Rejected: 'bad', Withdrawn: 'bad', 'SLA Breached': 'bad', Escalated: 'bad', Draft: 'mute', Queued: 'mute', Closed: 'mute' };
  return '<span class="badge b-' + (m[s] || 'mute') + '">' + s + '</span>';
}
function pageHead(title, hi, right = '', crumb = '') {
  return '<div class="page-head"><div>' + (crumb ? '<div class="crumb">' + crumb + '</div>' : '') + '<h2>' + title + '</h2><div class="hi">' + hi + '</div></div><div class="row wrap">' + right + '</div></div>';
}
function fakeQR(size = 96, seed = 7) {
  let s = seed, cells = '', n = 21, c = size / n;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const finder = (x, y) => '<rect x="' + x * c + '" y="' + y * c + '" width="' + 7 * c + '" height="' + 7 * c + '" fill="#000"/><rect x="' + (x + 1) * c + '" y="' + (y + 1) * c + '" width="' + 5 * c + '" height="' + 5 * c + '" fill="#fff"/><rect x="' + (x + 2) * c + '" y="' + (y + 2) * c + '" width="' + 3 * c + '" height="' + 3 * c + '" fill="#000"/>';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
    if (rnd() > .52) cells += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '"/>';
  }
  return '<span class="qr"><svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' + cells + finder(0, 0) + finder(14, 0) + finder(0, 14) + '</svg></span>';
}

/* ---------------- Language toggle ---------------- */
let lang = 'en';
function setLang(l) {
  lang = l;
  $$('.lang-toggle button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  $$('[data-hi]').forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    el.innerHTML = l === 'hi' ? el.dataset.hi : el.dataset.en;
    el.classList.toggle('hi', l === 'hi');
  });
  toast(l === 'hi' ? 'भाषा: हिंदी (मॉकअप में मुख्य शीर्षक अनुवादित)' : 'Language: English');
}

/* ======================================================================
   LOGIN
   ====================================================================== */
const REG = { agri: 'HP1234567890', aadhaar: '123412341234', mobile: '9876543210' };
let authType = 'agri', otpSent = false;
function initLogin() {
  $$('#loginTabs button').forEach(b => b.onclick = () => {
    $$('#loginTabs button').forEach(x => x.classList.toggle('on', x === b));
    ['farmer', 'dept', 'track'].forEach(t => $('#lt-' + t).classList.toggle('hidden', t !== b.dataset.t));
  });
  const cfg = { agri: ['Enter Agristack Farmer ID', 'e.g. HP1234567890', 12], aadhaar: ['Enter 12-digit Aadhaar Number', 'XXXX XXXX XXXX', 12], mobile: ['Enter Registered Mobile Number', '10-digit mobile', 10] };
  $$('#authType button').forEach(b => b.onclick = () => {
    $$('#authType button').forEach(x => x.classList.toggle('on', x === b));
    authType = b.dataset.a; const c = cfg[authType];
    $('#idLabel').textContent = c[0]; $('#loginId').placeholder = c[1]; $('#loginId').maxLength = c[2];
    $('#loginId').value = ''; $('#loginMsg').innerHTML = ''; resetOtp();
  });
  $('#sendOtp').onclick = () => {
    const v = $('#loginId').value.trim().toUpperCase();
    const valid = authType === 'agri' ? /^HP\d{10}$/.test(v) : authType === 'aadhaar' ? /^\d{12}$/.test(v) : /^[6-9]\d{9}$/.test(v);
    if (!valid) { $('#loginMsg').innerHTML = '<div class="alert alert-bad"><span class="ic">⚠️</span><span>Please enter a valid ' + cfg[authType][0].replace('Enter ', '') + '.</span></div>'; return; }
    if (v !== REG[authType]) {
      resetOtp();
      $('#loginMsg').innerHTML = '<div class="alert alert-bad"><span class="ic">🚫</span><div><b>No registration found for this number.</b> OTP not sent.<br>यह नंबर पंजीकृत नहीं है। कृपया पहले पंजीकरण करें।<div class="mt8"><button class="btn btn-primary btn-sm" onclick="go(\'register\')">Register Now →</button></div></div></div>';
      return;
    }
    otpSent = true; $('#otp').disabled = false; $('#otp').focus(); $('#loginSubmit').disabled = false; $('#loginSubmit').className = 'btn btn-primary btn-block mt16';
    $('#sendOtp').textContent = 'Resend (30s)';
    $('#loginMsg').innerHTML = '<div class="alert alert-ok"><span class="ic">✅</span><span>OTP sent to registered mobile 98765xxx10.</span></div>';
  };
  $('#loginSubmit').onclick = () => {
    if (!/^\d{6}$/.test($('#otp').value)) { toast('Enter the 6-digit OTP'); return; }
    if (authType !== 'agri') {
      modal('⚠️ Agristack Farmer ID not linked',
        '<div style="text-align:center"><div style="font-size:44px">🪪</div><h3 style="color:var(--warn)">You are not having Agristack Farmer ID</h3><p>To avail all benefits / subsidies of the Government, please register to create your Farmer ID.</p><p class="hi muted">सरकार की सभी योजनाओं / सब्सिडी का लाभ लेने के लिए कृपया अपनी किसान आईडी बनवाएँ।</p></div>',
        '<button class="btn btn-outline" onclick="closeModal();go(\'f-dash\')">Continue to Dashboard</button><button class="btn btn-primary" onclick="closeModal();toast(\'↗ Redirecting to Agristack registration (Farmer Registry HP)…\')">Create Farmer ID</button>');
    } else go('f-dash');
  };
}
function resetOtp() { otpSent = false; $('#otp').value = ''; $('#otp').disabled = true; $('#loginSubmit').disabled = true; $('#loginSubmit').className = 'btn btn-soft btn-block mt16'; $('#sendOtp').textContent = 'Send OTP'; }
function showTrack() {
  $('#trackOut').innerHTML = '<div class="card card-pad mt16"><div class="row between"><b>NF/MND/2026/004812</b>' + badge('Under Scrutiny') + '</div><div class="small muted">CETARA-NF Certification · Ram Lal Thakur · Karsog</div><div class="tl mt12">' +
    '<div class="tl-i ok"><b>Submitted</b><div>02 Nov 2026, 11:20</div></div><div class="tl-i ok"><b>Documents verified</b><div>05 Nov 2026 · BTM Karsog</div></div><div class="tl-i cur"><b>Field inspection scheduled</b><div>25 Nov 2026 · SLA 7 days</div></div><div class="tl-i"><b>Certificate issue</b><div>Pending</div></div></div></div>';
}

/* ======================================================================
   REGISTRATION
   ====================================================================== */
const HP = {
  Bilaspur: [['Sadar', 'Ghumarwin', 'Jhandutta', 'Naina Devi'], ['Sadar', 'Ghumarwin', 'Jhandutta', 'Swarghat']],
  Chamba: [['Chamba', 'Bharmour', 'Churah', 'Dalhousie', 'Bhattiyat', 'Salooni', 'Pangi'], ['Chamba', 'Bharmour', 'Bhattiyat', 'Mehla', 'Pangi', 'Salooni', 'Tissa']],
  Hamirpur: [['Hamirpur', 'Barsar', 'Bhoranj', 'Nadaun', 'Sujanpur'], ['Hamirpur', 'Bijhari', 'Bhoranj', 'Nadaun', 'Sujanpur', 'Bamsan']],
  Kangra: [['Dharamshala', 'Kangra', 'Palampur', 'Baijnath', 'Dehra', 'Nurpur', 'Jawali', 'Indora'], ['Dharamshala', 'Kangra', 'Panchrukhi', 'Baijnath', 'Bhawarna', 'Dehra', 'Nurpur', 'Indora', 'Fatehpur', 'Lambagaon', 'Nagrota Bagwan', 'Rait', 'Pragpur']],
  Kinnaur: [['Kalpa', 'Nichar', 'Pooh', 'Sangla'], ['Kalpa', 'Nichar', 'Pooh']],
  Kullu: [['Kullu', 'Manali', 'Banjar', 'Anni', 'Nirmand'], ['Kullu', 'Naggar', 'Banjar', 'Anni', 'Nirmand']],
  'Lahaul & Spiti': [['Keylong', 'Udaipur', 'Kaza'], ['Lahaul', 'Spiti']],
  Mandi: [['Sadar', 'Karsog', 'Sundernagar', 'Jogindernagar', 'Sarkaghat', 'Chachiot', 'Thunag', 'Padhar', 'Balh'], ['Mandi Sadar', 'Balh', 'Karsog', 'Sundernagar', 'Chauntra', 'Drang', 'Gohar', 'Seraj', 'Dharampur', 'Gopalpur']],
  Shimla: [['Shimla Urban', 'Theog', 'Rohru', 'Chopal', 'Rampur', 'Kotkhai', 'Jubbal', 'Kumarsain'], ['Mashobra', 'Theog', 'Rohru', 'Chopal', 'Rampur', 'Jubbal-Kotkhai', 'Narkanda', 'Basantpur', 'Chauhara', 'Totu']],
  Sirmaur: [['Nahan', 'Paonta Sahib', 'Rajgarh', 'Shillai', 'Sangrah'], ['Nahan', 'Paonta Sahib', 'Pachhad', 'Rajgarh', 'Sangrah', 'Shillai']],
  Solan: [['Solan', 'Kasauli', 'Arki', 'Nalagarh', 'Kandaghat'], ['Solan', 'Kandaghat', 'Dharampur', 'Kunihar', 'Nalagarh']],
  Una: [['Una', 'Amb', 'Bangana', 'Haroli', 'Gagret'], ['Una', 'Amb', 'Bangana', 'Haroli', 'Gagret']]
};
const GP = { Karsog: ['Pangna', 'Mahog', 'Kelodhar', 'Sanarli', 'Bagra', 'Churag', 'Mamel', 'Shoarshan'] };
let regStep = 1, role = 'farmer', autofilled = false;
const opts = (a, sel) => a.map(x => '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>').join('');
function fillDist(d, t, b, g) {
  $('#selDist').innerHTML = '<option value="">Select District</option>' + opts(Object.keys(HP), d);
  const upd = () => {
    const D = HP[$('#selDist').value];
    $('#selTeh').innerHTML = D ? opts(D[0], t) : '<option>Select district first</option>';
    $('#selBlock').innerHTML = D ? opts(D[1], b) : '<option>Select district first</option>';
    updGP();
  };
  const updGP = () => { const B = $('#selBlock').value; const L = GP[B] || ['GP-1 ' + B, 'GP-2 ' + B, 'GP-3 ' + B]; $('#selGP').innerHTML = opts(L, g); };
  $('#selDist').onchange = upd; $('#selBlock').onchange = updGP; upd();
}
let parcels = [], crops = [], members = [];
function renderParcels() {
  $('#parcelRows').innerHTML = parcels.map(p => '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td><td>' + p[2] + '</td><td class="num">' + p[3] + '</td><td>' + p[4] + '</td><td>' + p[5] + '</td><td>' + p[6] + '</td><td>' + (p[7] ? '<span class="badge b-ok">📍 Tagged</span>' : '<span class="badge b-mute">Pending</span>') + '</td></tr>').join('') || '<tr><td colspan="8" class="muted" style="text-align:center">No parcels yet – fetch from Agristack or add manually</td></tr>';
  $('#totLand').value = parcels.reduce((a, p) => a + p[3], 0) || '';
}
function addParcel() { parcels.push(['—', '—', 'New', 2, 'Bigha', 'Owned', 'Rain-fed', false]); renderParcels(); }
function renderCrops() {
  $('#cropRows').innerHTML = crops.map(c => '<tr>' + c.map((v, i) => '<td' + ([3, 6, 7].includes(i) ? ' class="num"' : '') + '>' + v + '</td>').join('') + '</tr>').join('');
}
function addCrop() { crops.push(['Rabi', '<select style="border:0;background:none;font:inherit">' + opts(['Wheat', 'Barley', 'Pea', 'Garlic', 'Mustard', 'Gram', 'Lentil (Masoor)']) + '</select>', 'HPW-368', 1, '20-Nov-2026', 'Apr-2027', 3, 2]); renderCrops(); }
function renderMembers() {
  $('#memberRows').innerHTML = members.map((m, i) => '<tr><td>' + (i + 1) + '</td><td>' + m[0] + '</td><td>' + m[1] + '</td><td>' + m[2] + '</td><td>' + m[3] + '</td><td class="num">' + m[4] + '</td><td>' + (m[5] ? badge('Verified') : badge('Pending')) + '</td><td><button class="btn btn-ghost btn-sm" onclick="members.splice(' + i + ',1);renderMembers()">✕</button></td></tr>').join('');
}
function regGo(s) {
  regStep = s;
  $$('.rstep').forEach(x => x.classList.toggle('hidden', +x.dataset.s !== s));
  $$('#regStepper .st').forEach(x => { const n = +x.dataset.s; x.className = 'st' + (n < s ? ' done' : n === s ? ' cur' : ''); x.querySelector('.n').textContent = n < s ? '✓' : n; });
  $('#regBack').style.visibility = s === 1 ? 'hidden' : 'visible';
  $('#regNext').innerHTML = s === 6 ? '✔ Submit Registration' : 'Save &amp; Next →';
  $('#draftTime').textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  window.scrollTo(0, 0);
}
function initRegister() {
  fillDist('', '', '', '');
  parcels = []; crops = [['Kharif', 'Maize', 'Local Safed', 3, '05-Jun-2026', 'Sep-2026', 9, 6], ['Rabi', 'Wheat', 'HPW-368', 2.5, '15-Nov-2026', 'Apr-2027', 7, 5], ['Zaid', 'Pea', 'Palam Priya', 0.5, '10-Feb-2027', 'Apr-2027', 2, 2]];
  members = [['HP3344556677', 'Dev Raj', 'Mahog', 'Board member', 4, true], ['HP4455667788', 'Sunita Sharma', 'Pangna', 'Member', 3, true], ['—', 'Hem Singh', 'Churag', 'Member', 2, false]];
  renderParcels(); renderCrops(); renderMembers();
  const docs = [['Jamabandi / Land record copy', true, '✓ Fetched from HP Bhulekh'], ['Aadhaar card (masked)', true, ''], ['Passport-size photograph', true, ''], ['Bank passbook / cancelled cheque', true, ''], ['NF training certificate', false, 'Optional'], ['FPO / Society registration certificate', false, 'Only for FPO / Co-op']];
  $('#docUploads').innerHTML = docs.map((d, i) => '<div class="doc-row"><span class="th">📄</span><div class="grow"><b>' + d[0] + '</b> ' + (d[1] ? '<span style="color:var(--bad)">*</span>' : '') + '<div class="tiny muted">' + (d[2] || 'PDF / JPG, max 2 MB') + '</div></div><span id="du' + i + '">' + (i === 0 ? badge('Verified') : '') + '</span><button class="btn btn-outline btn-sm" onclick="this.previousElementSibling.innerHTML=badge(\'Uploaded\');this.textContent=\'Replace\'">⬆ Upload</button></div>').join('');
  $$('#roles .role').forEach(r => r.onclick = () => {
    $$('#roles .role').forEach(x => x.classList.toggle('on', x === r)); role = r.dataset.r;
    $('#orgSec').classList.toggle('hidden', !(role === 'fpo' || role === 'coop'));
    $('#idSec .sec-h span').innerHTML = (role === 'fpo' || role === 'coop') ? 'Identity of Authorised Representative <span class="hi">(प्रतिनिधि पहचान)</span>' : 'Identity Verification <span class="hi">(पहचान सत्यापन)</span>';
  });
  $('#addMember').onclick = () => { members.push(['HP' + Math.floor(1e9 + Math.random() * 9e9), 'New Member', 'Pangna', 'Member', 1, true]); renderMembers(); toast('Member verified via Agristack ✓'); };
  $('#fetchAgri').onclick = () => {
    if (!/^HP\d{10}$/.test($('#regFid').value.toUpperCase())) { $('#fidMsg').innerHTML = '<div class="alert alert-bad"><span class="ic">⚠️</span>Enter a valid Farmer ID (HP + 10 digits).</div>'; return; }
    $('#fetchAgri').textContent = '⏳ Fetching…';
    setTimeout(() => {
      autofilled = true;
      $$('[data-auto]').forEach(f => { const el = f.querySelector('input,select,textarea'); el.value = f.dataset.auto; f.classList.add('auto'); });
      fillDist('Mandi', 'Karsog', 'Karsog', 'Pangna');
      parcels = [['112', '204', '1456/2', 6.5, 'Bigha', 'Owned', 'Kuhl-irrigated', true], ['112', '205', '1460', 4, 'Bigha', 'Owned', 'Rain-fed', true], ['87', '151', '988/1', 2, 'Bigha', 'Leased', 'Rain-fed', false]];
      renderParcels();
      $('#autoChip').textContent = '✓ Auto-populated from Agristack';
      $('#fetchAgri').textContent = '✓ Details fetched';
      $('#fidMsg').innerHTML = '<div class="alert alert-ok"><span class="ic">✅</span><span><b>Ram Lal Thakur</b> · Karsog, Mandi — basic &amp; 3 land parcels auto-populated. Review in next steps.</span></div>';
    }, 800);
  };
  $('#noFid').onchange = e => {
    if (e.target.checked) {
      autofilled = false; $('#regFid').value = ''; $('#regFid').disabled = true; $('#fetchAgri').disabled = true;
      $$('[data-auto]').forEach(f => { const el = f.querySelector('input,select,textarea'); el.value = ''; f.classList.remove('auto'); });
      parcels = []; renderParcels(); fillDist('', '', '', ''); $('#autoChip').textContent = 'Manual entry';
      $('#fidMsg').innerHTML = '<div class="alert alert-warn"><span class="ic">🪪</span><div><b>You are not having Agristack Farmer ID.</b> To avail all benefits / subsidies of the Government, please register to create your Farmer ID. You may continue with a blank registration form; Department will verify manually.<div class="mt8"><a href="#" onclick="toast(\'↗ Opens Agristack Farmer Registry\');return false">Create Farmer ID →</a></div></div></div>';
    } else { $('#regFid').disabled = false; $('#fetchAgri').disabled = false; $('#fidMsg').innerHTML = ''; }
  };
  $('#ifsc').oninput = e => { $('#bankName').value = e.target.value.length >= 11 ? 'State Bank of India, Karsog (HP)' : ''; };
  $$('[data-multi] .chip-o').forEach(c => c.onclick = () => c.classList.toggle('on'));
  $$('#regStepper .st').forEach(x => x.onclick = () => regGo(+x.dataset.s));
  $('#regBack').onclick = () => regGo(Math.max(1, regStep - 1));
  $('#regNext').onclick = () => {
    if (regStep < 6) return regGo(regStep + 1);
    if (!$('#declare').checked) { toast('⚠️ Please accept the declaration'); return; }
    modal('Registration submitted', '<div style="text-align:center"><div style="font-size:50px">🎉</div><h3 style="color:var(--ok)">Thank you! Your registration is submitted.</h3><p>Application No. <b>NF/MND/2026/004812</b><br><span class="small muted">Acknowledgement sent by SMS &amp; available for download.</span></p><div class="tl" style="text-align:left;max-width:300px;margin:12px auto"><div class="tl-i ok"><b>Submitted</b><div>Today</div></div><div class="tl-i cur"><b>Block-level verification (BTM Karsog)</b><div>SLA: 7 working days</div></div><div class="tl-i"><b>Certificate &amp; Smart Card</b><div>After approval</div></div></div></div>',
      '<button class="btn btn-outline" onclick="toast(\'⬇ Acknowledgement.pdf (demo)\')">⬇ Acknowledgement</button><button class="btn btn-primary" onclick="closeModal();go(\'f-dash\')">Go to Dashboard</button>');
  };
}

/* ======================================================================
   FARMER PAGES
   ====================================================================== */
const LEDGER = [
  ['16-Nov-2026', 'TXN-88213', 'Sale', 'NF Wheat (Grade A)', '8 qtl', 6000, 48000, 'HP Govt Procurement (HIMFED)', 'DBT', '0x7a3f…c91e'],
  ['10-Nov-2026', 'TXN-88102', 'Sale', 'NF Garlic', '2.5 qtl', 9500, 23750, 'Karsog Prakritik FPC', 'UPI', '0x19be…44d0'],
  ['03-Nov-2026', 'TXN-87790', 'Purchase', 'Desi cow-dung (Ghanjeevamrit base)', '20 bags', 120, 2400, 'Shiva Gaushala, Pangna', 'Cash', '0x2c40…aa17'],
  ['28-Oct-2026', 'TXN-87511', 'Sale', 'NF Maize', '6 qtl', 4000, 24000, 'Himalayan Naturals Pvt Ltd', 'Bank', '0x8f02…b3c2'],
  ['22-Oct-2026', 'TXN-87344', 'Purchase', 'Seed – Wheat HPW-368 (NF)', '40 kg', 55, 2200, 'Agri Input Centre Karsog', 'UPI', '0xd17a…09e1'],
  ['15-Oct-2026', 'TXN-87102', 'Sale', 'NF Rajmash', '1.2 qtl', 14000, 16800, 'NF Haat, Mandi', 'Cash', '0x55e9…1f8a'],
  ['04-Oct-2026', 'TXN-86870', 'Purchase', 'Plastic drums (Jeevamrit) ×3', '3 nos', 750, 2250, 'Subsidy – PK3Y', 'DBT', '0x0b6c…de55'],
  ['21-Sep-2026', 'TXN-86422', 'Sale', 'NF Tomato', '12 qtl', 1800, 21600, 'Solan Sabzi Mandi (APMC)', 'e-NAM', '0x3e7d…772b']
];
const BUYERS = [
  ['HIMFED (Govt Procurement)', 'Govt Procurement', 'Wheat, Maize', '16-Nov-2026', 48000, 5, 'Shimla'],
  ['Karsog Prakritik Kisan FPC', 'FPO', 'Garlic, Pea, Rajmash', '10-Nov-2026', 61250, 5, 'Karsog'],
  ['Himalayan Naturals Pvt Ltd', 'Processor / Retail', 'Maize, Millets', '28-Oct-2026', 24000, 4, 'Chandigarh'],
  ['NF Haat, Mandi', 'Direct-to-Consumer', 'Rajmash, Vegetables', '15-Oct-2026', 16800, 4, 'Mandi'],
  ['Solan Sabzi Mandi (APMC)', 'APMC Trader', 'Tomato, Capsicum', '21-Sep-2026', 21600, 3, 'Solan'],
  ['Hotel Woodville Heritage', 'HoReCa', 'Pea, Leafy veg', '—', 0, 4, 'Shimla']
];

function renderF(id) {
  $$('#fSide .nav').forEach(n => n.classList.toggle('on', n.dataset.p === id));
  const c = $('#fContent');
  c.innerHTML = (F[id] || (() => ''))();
  if (FI[id]) FI[id]();
  if (lang === 'hi') $$('[data-hi]', c).forEach(el => { el.dataset.en = el.innerHTML; el.innerHTML = el.dataset.hi; });
}
const F = {};
const FI = {};

F['f-dash'] = () => `
  <div class="welcome">
    <div><h2>Namaste, Ram Lal ji 🙏</h2><div class="hi">नमस्ते, राम लाल जी · प्राकृतिक किसान</div>
      <div class="meta"><span>🪪 Farmer ID: HP1234567890</span><span>📍 Pangna, Karsog, Mandi</span><span>🌱 NF area: 12.5 bigha</span><span>🏅 CETARA-NF: Certified (2025)</span></div></div>
    <div class="row wrap"><button class="btn btn-accent" onclick="fnav('f-card')">💳 My Smart Card</button><button class="btn" style="background:rgba(255,255,255,.15);color:#fff" onclick="fnav('f-auction')">🔨 Sell Produce</button></div>
  </div>
  <div class="kpis mt16">
    <div class="kpi clickable" onclick="fnav('f-ledger')"><span class="ico">💰</span><div class="l">Total Sales (FY 26-27)</div><div class="v">₹ 1,34,150</div><div class="d up">▲ 18% vs last year</div></div>
    <div class="kpi clickable" onclick="fnav('f-ledger')"><span class="ico">🧾</span><div class="l">Input Purchases</div><div class="v">₹ 6,850</div><div class="d up">▼ 42% (NF saves inputs)</div></div>
    <div class="kpi clickable" onclick="fnav('f-income')"><span class="ico">📈</span><div class="l">Net NF Income</div><div class="v">₹ 1,27,300</div><div class="d up">▲ ₹ 19,400 vs last year</div></div>
    <div class="kpi clickable" onclick="fnav('f-buyers')"><span class="ico">🤝</span><div class="l">Active Buyers</div><div class="v">5</div><div class="d muted">1 new interest this week</div></div>
  </div>
  <div class="dash-grid">
    <div>
      <div class="card card-pad"><div class="row between"><h3>Monthly income from NF produce</h3><span class="small muted">FY 2026-27 · hover bars</span></div>${bars([['Apr', 8200], ['May', 6400], ['Jun', 4800], ['Jul', 9100], ['Aug', 7600], ['Sep', 21600], ['Oct', 40800], ['Nov', 71750]], inr)}</div>
      <div class="card card-pad mt16"><div class="row between"><h3>Recent ledger</h3><a href="#" onclick="fnav('f-ledger');return false" class="small">View all →</a></div>
        <div class="tbl-wrap mt8"><table><thead><tr><th>Date</th><th>Type</th><th>Item</th><th>Party</th><th class="num">Amount</th></tr></thead><tbody>
        ${LEDGER.slice(0, 4).map(r => `<tr><td>${r[0]}</td><td>${r[2] === 'Sale' ? '<span class="badge b-ok">▲ Sale</span>' : '<span class="badge b-warn">▼ Purchase</span>'}</td><td>${r[3]}</td><td>${r[7]}</td><td class="num">${inr(r[6])}</td></tr>`).join('')}
        </tbody></table></div></div>
      <div class="card card-pad mt16"><h3>My applications</h3>
        <div class="tbl-wrap mt8"><table><thead><tr><th>Application</th><th>Service</th><th>Stage</th><th>Next action</th></tr></thead><tbody>
          <tr><td>NF/MND/2026/004812</td><td>CETARA-NF renewal</td><td>${badge('Under Scrutiny')}</td><td class="small">Field inspection on 25 Nov</td></tr>
          <tr><td>NF/MND/2026/003377</td><td>Desi cow subsidy</td><td>${badge('Correction Sought')}</td><td><a href="#" onclick="fnav('f-services');return false">Upload vet certificate →</a></td></tr>
          <tr><td>NF/MND/2026/001902</td><td>Drum subsidy (3 drums)</td><td>${badge('Approved')}</td><td class="small">₹ 2,250 credited via DBT</td></tr>
        </tbody></table></div></div>
    </div>
    <div>
      <div class="weather"><div class="row between"><div><div class="small muted">Karsog · Today</div><div class="big">14°C</div><div class="small">⛅ Partly cloudy · Humidity 62%</div></div><div style="font-size:48px">⛅</div></div>
        <div class="wdays"><div>Thu<br>⛅<br>14°</div><div>Fri<br>🌧️<br>11°</div><div>Sat<br>🌧️<br>10°</div><div>Sun<br>🌤️<br>13°</div><div>Mon<br>☀️<br>15°</div></div>
        <div class="alert alert-warn" style="margin-top:10px"><span class="ic">🌧️</span><span class="small">Rain Fri–Sat: postpone Jeevamrit spray; ensure drainage in wheat fields.</span></div></div>
      <div class="card card-pad mt16"><h3>NF Advisories for you</h3>
        <div class="adv"><span class="ic">🌾</span><div><b class="small">Wheat sowing – Beejamrit seed treatment</b><div class="tiny muted">Treat seed 24 h before sowing · Dept. advisory · 18 Nov</div></div></div>
        <div class="adv"><span class="ic">🧄</span><div><b class="small">Garlic: apply Achhadan (mulch) after sowing</b><div class="tiny muted">Conserves moisture during dry spell · 15 Nov</div></div></div>
        <div class="adv"><span class="ic">🐛</span><div><b class="small">Aphid alert in pea – spray Agniastra 2.5 L / 100 L</b><div class="tiny muted">KVK Sundernagar · 12 Nov</div></div></div>
      </div>
      <div class="card card-pad mt16"><h3>Quick actions</h3><div class="quick mt8" style="grid-template-columns:1fr 1fr">
        <div class="qa" onclick="fnav('f-services')"><span class="e">🗂️</span>Apply for scheme</div>
        <div class="qa" onclick="fnav('f-grievance')"><span class="e">📝</span>Raise grievance</div>
        <div class="qa" onclick="fnav('f-knowledge')"><span class="e">📚</span>Learn NF</div>
        <div class="qa" onclick="toast('📞 Kisan Call Centre 1800-180-1551')"><span class="e">📞</span>Helpline</div></div></div>
    </div>
  </div>`;

F['f-profile'] = () => pageHead('My Profile', 'मेरी प्रोफ़ाइल', '<button class="btn btn-outline btn-sm" onclick="toast(\'✏️ Correction request form opens (with audit trail)\')">✏️ Request correction</button><button class="btn btn-primary btn-sm" onclick="window.print()">🖨 Print</button>') + `
  <div class="card card-pad"><div class="prof-top"><div class="prof-ph">RL</div><div class="grow"><h3 style="font-size:19px">Ram Lal Thakur <span class="hi muted" style="font-size:14px">राम लाल ठाकुर</span></h3>
    <div class="row wrap mt8">${badge('Verified')} <span class="badge b-info">🪪 Agristack linked</span> <span class="badge b-ok">🏅 CETARA-NF Certified</span> <span class="badge b-mute">Individual Farmer · Small</span></div>
    <div class="small muted mt8">Profile hash on blockchain: <span class="hash">0x9f2c…e71b</span> · Block #4,18,227 · last updated 05-Nov-2026</div></div>
    <div style="text-align:center">${fakeQR(84, 11)}<div class="tiny muted">Scan to verify</div></div></div></div>
  <div class="card card-pad mt16"><div class="tabs" id="profTabs">${['Personal', 'Land', 'Natural Farming', 'Bank', 'Documents', 'Certificates'].map((t, i) => `<button class="tab ${i ? '' : 'on'}" data-t="${i}">${t}</button>`).join('')}</div><div id="profBody"></div></div>`;
const PROF = [
  [['Father\'s Name', 'Sh. Bhagat Ram'], ['Gender', 'Male'], ['Date of Birth', '12-Apr-1978'], ['Category', 'General'], ['Mobile', '98765xxx10 🔒'], ['Aadhaar', 'XXXX XXXX 1234 🔒'], ['Farmer Category', 'Small (1–2 ha)'], ['Address', 'VPO Pangna, Teh. Karsog, Distt. Mandi – 175046'], ['Registered on', '14-Mar-2021']],
  [['District', 'Mandi'], ['Tehsil', 'Karsog'], ['Block', 'Karsog'], ['Gram Panchayat', 'Pangna'], ['Village', 'Pangna'], ['Total holding', '12.5 bigha (1.0 ha)'], ['Parcels', '3 (Khasra 1456/2, 1460, 988/1)'], ['Ownership', 'Owned 10.5 · Leased 2'], ['Geo-tag', '31.3507° N, 77.3489° E']],
  [['Area under NF', '12.5 bigha (100%)'], ['Adopted NF', '2021'], ['Farming method', 'Fully NF with intercropping'], ['Irrigation', 'Kuhl + Rain-fed'], ['Desi cows', '2 (Pahari)'], ['Training', '6-day PK3Y (2021)'], ['Main crops', 'Maize, Wheat, Garlic, Pea, Rajmash'], ['NF inputs', 'Beejamrit, Jeevamrit, Ghanjeevamrit'], ['CETARA-NF', 'Certified · valid till Mar-2027']],
  [['Account holder', 'Ram Lal Thakur'], ['Bank', 'State Bank of India'], ['Branch', 'Karsog'], ['IFSC', 'SBIN000xxxx'], ['Account', 'XXXXXX4521'], ['Aadhaar seeded', '✓ Yes (NPCI)'], ['PFMS status', '✓ Validated'], ['Last DBT', '₹ 2,250 on 06-Oct-2026'], ['', '']]
];
FI['f-profile'] = () => {
  const show = i => {
    $$('#profTabs .tab').forEach(t => t.classList.toggle('on', +t.dataset.t === i));
    if (i < 4) $('#profBody').innerHTML = '<div class="kv">' + PROF[i].map(k => '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>').join('') + '</div>';
    else if (i === 4) $('#profBody').innerHTML = ['Jamabandi (HP Bhulekh)', 'Aadhaar (masked)', 'Photograph', 'Bank passbook', 'NF training certificate'].map(d => '<div class="doc-row"><span class="th">📄</span><div class="grow"><b>' + d + '</b><div class="tiny muted">Verified by BTM Karsog · 15-Mar-2021</div></div>' + badge('Verified') + '<button class="btn btn-ghost btn-sm" onclick="toast(\'👁 Document viewer (demo)\')">View</button></div>').join('');
    else $('#profBody').innerHTML = '<div class="doc-row"><span class="th">🎖️</span><div class="grow"><b>Natural Farmer Certificate (CETARA-NF)</b><div class="tiny muted">Cert No. HP/NF/MND/2025/01182 · valid till 31-Mar-2027 · Hash <span class="hash">0x4d1a…90fc</span></div></div><button class="btn btn-outline btn-sm" onclick="fnav(\'f-card\')">View / Download</button></div>';
  };
  $$('#profTabs .tab').forEach(t => t.onclick = () => show(+t.dataset.t)); show(0);
};

F['f-ledger'] = () => pageHead('Sale / Purchase Ledger', 'बिक्री / खरीद खाता', '<button class="btn btn-outline btn-sm" onclick="toast(\'⬇ Ledger.xlsx (demo)\')">⬇ Excel</button><button class="btn btn-outline btn-sm" onclick="toast(\'⬇ Ledger.pdf (demo)\')">⬇ PDF</button>') + `
  <div class="kpis"><div class="kpi"><div class="l">Sales</div><div class="v" style="color:var(--ok)">₹ 1,34,150</div></div><div class="kpi"><div class="l">Purchases</div><div class="v" style="color:var(--warn)">₹ 6,850</div></div><div class="kpi"><div class="l">Net balance</div><div class="v">₹ 1,27,300</div></div><div class="kpi"><div class="l">Transactions</div><div class="v">8</div></div></div>
  <div class="card card-pad mt16"><div class="filters"><div class="seg sm" id="ledTabs" style="min-width:300px"><button class="on" data-f="All">All</button><button data-f="Sale">Sales</button><button data-f="Purchase">Purchases</button></div>
    <select><option>FY 2026-27</option><option>FY 2025-26</option></select><select><option>All seasons</option><option>Kharif</option><option>Rabi</option></select><input placeholder="🔎 Search item / party" id="ledQ"></div>
    <div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Txn ID</th><th>Type</th><th>Commodity / Item</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th><th>Party</th><th>Mode</th><th>Blockchain ref</th></tr></thead><tbody id="ledRows"></tbody></table></div></div>`;
FI['f-ledger'] = () => {
  let f = 'All';
  const draw = () => {
    const q = ($('#ledQ').value || '').toLowerCase();
    $('#ledRows').innerHTML = LEDGER.filter(r => (f === 'All' || r[2] === f) && (r[3] + r[7]).toLowerCase().includes(q)).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2] === 'Sale' ? '<span class="badge b-ok">▲ Sale</span>' : '<span class="badge b-warn">▼ Purchase</span>'}</td><td>${r[3]}</td><td class="num">${r[4]}</td><td class="num">${inr(r[5])}</td><td class="num"><b>${inr(r[6])}</b></td><td>${r[7]}</td><td>${r[8]}</td><td><span class="hash" title="Verified on chain">⛓ ${r[9]}</span></td></tr>`).join('');
  };
  $$('#ledTabs button').forEach(b => b.onclick = () => { $$('#ledTabs button').forEach(x => x.classList.toggle('on', x === b)); f = b.dataset.f; draw(); });
  $('#ledQ').oninput = draw; draw();
};

F['f-buyers'] = () => pageHead('Buyers', 'खरीदार सूची · verified buyers of your NF produce', '<select class="pill-input" style="width:auto;padding:6px 14px" id="byType"><option>All types</option><option>Govt Procurement</option><option>FPO</option><option>Processor / Retail</option><option>APMC Trader</option><option>Direct-to-Consumer</option><option>HoReCa</option></select>') + `<div class="buyers" id="byGrid"></div>`;
FI['f-buyers'] = () => {
  const draw = () => {
    const t = $('#byType').value;
    $('#byGrid').innerHTML = BUYERS.filter(b => t === 'All types' || b[1] === t).map(b => `<div class="buyer"><div class="top"><span class="lg">${b[0].split(' ').map(w => w[0]).slice(0, 2).join('')}</span><div class="grow"><b>${b[0]}</b><div class="tiny muted">${b[1]} · ${b[6]}</div></div><span class="badge b-ok">✓ Verified</span></div>
      <div class="kv mt12" style="grid-template-columns:1fr 1fr"><div><span>Buys</span><b class="small">${b[2]}</b></div><div><span>Last purchase</span><b class="small">${b[3]}</b></div><div><span>Total with you</span><b class="small">${b[4] ? inr(b[4]) : '— (interested)'}</b></div><div><span>Rating</span><b class="stars">${'★'.repeat(b[5])}${'☆'.repeat(5 - b[5])}</b></div></div>
      <div class="row mt12"><button class="btn btn-outline btn-sm grow" onclick="toast('📞 Call masked via platform: 1800-xxx')">📞 Contact</button><button class="btn btn-primary btn-sm grow" onclick="fnav('f-auction')">Offer produce</button></div></div>`).join('');
  };
  $('#byType').onchange = draw; draw();
};

F['f-income'] = () => pageHead('Income from Natural Farming', 'प्राकृतिक खेती से आय', '<select class="pill-input" style="width:auto;padding:6px 14px"><option>FY 2026-27</option><option>FY 2025-26</option></select>') + `
  <div class="kpis"><div class="kpi"><div class="l">Gross NF income</div><div class="v">₹ 1,34,150</div><div class="d up">▲ 18%</div></div><div class="kpi"><div class="l">Cost of cultivation</div><div class="v">₹ 6,850</div><div class="d up">▼ 61% vs chemical</div></div><div class="kpi"><div class="l">Net income / bigha</div><div class="v">₹ 10,184</div></div><div class="kpi"><div class="l">Premium over market</div><div class="v">+22%</div><div class="d muted">NF price vs conventional</div></div></div>
  <div class="dash-grid"><div class="card card-pad"><h3>Year-on-year net NF income</h3><div class="small muted">Since adopting NF in 2021</div>${bars([['2021-22', 54000], ['2022-23', 71500], ['2023-24', 88200], ['2024-25', 96400], ['2025-26', 107900], ['2026-27*', 127300]], inr)}<div class="tiny muted mt8">* current year to date</div></div>
  <div class="card card-pad"><h3>Commodity-wise income</h3><div class="mt12">${hbars([['Wheat', 48000], ['Maize', 24000], ['Garlic', 23750], ['Tomato', 21600], ['Rajmash', 16800]], inr)}</div></div></div>
  <div class="card card-pad mt16"><h3>Cost of cultivation per bigha – NF vs Conventional (Wheat)</h3><div class="tbl-wrap mt8"><table><thead><tr><th>Head</th><th class="num">Conventional</th><th class="num">Natural Farming</th><th class="num">Saving</th></tr></thead><tbody>
    <tr><td>Fertilisers / NF inputs</td><td class="num">₹ 1,450</td><td class="num">₹ 180</td><td class="num" style="color:var(--ok)">₹ 1,270</td></tr>
    <tr><td>Pesticides / Bio-pesticides</td><td class="num">₹ 620</td><td class="num">₹ 60</td><td class="num" style="color:var(--ok)">₹ 560</td></tr>
    <tr><td>Seed</td><td class="num">₹ 400</td><td class="num">₹ 350</td><td class="num" style="color:var(--ok)">₹ 50</td></tr>
    <tr><td>Labour</td><td class="num">₹ 1,800</td><td class="num">₹ 1,950</td><td class="num" style="color:var(--bad)">− ₹ 150</td></tr>
    <tr><td><b>Total</b></td><td class="num"><b>₹ 4,270</b></td><td class="num"><b>₹ 2,540</b></td><td class="num" style="color:var(--ok)"><b>₹ 1,730 (41%)</b></td></tr></tbody></table></div></div>`;

const SERVICES = [
  ['🏅', 'CETARA-NF Certification', 'Certification of natural farmer & farm', 'Registered NF farmer, ≥ 1 season NF', 'Free'],
  ['🐄', 'Desi Cow Purchase Subsidy', '50% subsidy up to ₹ 25,000 per cow', 'NF farmer with no / 1 desi cow', '7 days'],
  ['🛢️', 'Plastic Drum Subsidy', '75% subsidy, max 3 drums for Jeevamrit', 'NF farmer', '5 days'],
  ['🏚️', 'Cow-shed Floor Lining', '80% subsidy up to ₹ 8,000', 'Desi cow owner', '10 days'],
  ['🧑‍🏫', 'NF Training Registration', '2-day / 6-day PK3Y training batches', 'Any farmer', 'Instant'],
  ['💳', 'Smart Card Issue / Re-print', 'Blockchain-secured farmer card', 'Verified profile', '15 days'],
  ['🏪', 'NF Haat Stall Allotment', 'Weekly NF market stall', 'Certified NF farmer / FPO', '7 days'],
  ['🌱', 'NF Resource Centre (Bio-input unit)', 'Assistance for village bio-input shop', 'Trained NF farmer / SHG', '30 days'],
  ['🚜', 'Custom Hiring – Farm Machinery', 'Subsidised hiring via CHC', 'Registered farmer', '3 days']
];
const STAGES = ['Service', 'Eligibility', 'Application', 'Documents', 'Submission', 'Status', 'Outcome'];
F['f-services'] = () => pageHead('Services & Schemes', 'सेवाएँ और योजनाएँ · Service → Eligibility → Application → Documents → Submission → Status → Outcome', '<div class="search"><span>🔎</span><input placeholder="Search services"></div>') + `
  <div id="svcDetail"></div>
  <div class="svc-list" id="svcList">${SERVICES.map((s, i) => `<div class="svc" onclick="openSvc(${i})"><div class="row between"><span style="font-size:28px">${s[0]}</span><span class="badge b-mute">⏱ ${s[4]}</span></div><h4 class="mt8">${s[1]}</h4><div class="small muted">${s[2]}</div><div class="flow">${STAGES.map(x => '<span>' + x + '</span>').join('<em>›</em>')}</div></div>`).join('')}</div>`;
let svcStage = 3;
function openSvc(i) {
  const s = SERVICES[i]; svcStage = i === 1 ? 3 : 1;
  const content = st => ({
    0: `<p><b>${s[1]}</b> — ${s[2]}. Department: Agriculture (PK3Y). Delivery timeline: ${s[4]}.</p>`,
    1: `<div class="small"><b>Eligibility check (auto from your profile)</b></div><label class="chk"><input type="checkbox" checked disabled> Registered NF farmer in HP</label><label class="chk"><input type="checkbox" checked disabled> ${s[3]}</label><label class="chk"><input type="checkbox" checked disabled> Aadhaar-seeded bank account</label><div class="alert alert-ok"><span class="ic">✅</span>You are eligible.</div>`,
    2: `<div class="grid g3"><div class="f"><label>Number of units</label><input value="1"></div><div class="f"><label>Breed / Item</label><select><option>Pahari</option><option>Sahiwal</option></select></div><div class="f"><label>Supplier</label><input value="Govt. cattle farm, Kamand"></div></div>`,
    3: `<div class="doc-row"><span class="th">📄</span><div class="grow"><b>Purchase invoice</b></div>${badge('Verified')}</div><div class="doc-row"><span class="th">📄</span><div class="grow"><b>Veterinary health certificate</b><div class="tiny" style="color:var(--info)">Query by BTM: “Certificate not legible – please re-upload.”</div></div>${badge('Correction Sought')}<button class="btn btn-primary btn-sm" onclick="this.previousElementSibling.outerHTML=badge('Uploaded');toast('Re-uploaded. Application resubmitted ✓')">⬆ Re-upload</button></div><div class="doc-row"><span class="th">📷</span><div class="grow"><b>Geo-tagged photo with cow</b></div>${badge('Verified')}</div>`,
    4: `<p>Review & submit. You will receive acknowledgement by SMS.</p>`,
    5: `<div class="tl"><div class="tl-i ok"><b>Submitted</b><div>01-Nov-2026</div></div><div class="tl-i cur"><b>Correction sought by BTM</b><div>08-Nov-2026</div></div><div class="tl-i"><b>Sanction</b><div>—</div></div></div>`,
    6: `<p>On approval: sanction letter + DBT to bank account. On rejection: reason with option to appeal via Grievance.</p>`
  })[st];
  const draw = () => {
    $('#svcDetail').innerHTML = `<div class="card card-pad" style="margin-bottom:18px"><div class="row between"><div class="row"><span style="font-size:30px">${s[0]}</span><div><h3>${s[1]}</h3><div class="small muted">${i === 1 ? 'Application NF/MND/2026/003377' : 'New application'}</div></div></div><button class="btn btn-ghost btn-sm" onclick="$('#svcDetail').innerHTML='';$('#svcList').classList.remove('hidden')">✕ Close</button></div>
      <div class="pipeline mt16">${STAGES.map((x, k) => `<div class="pp ${k < svcStage ? 'done' : k === svcStage ? 'cur' : ''}" data-k="${k}"><span class="tiny muted">Step ${k + 1}</span><b>${k < svcStage ? '✓ ' : ''}${x}</b></div>`).join('')}</div>
      <div class="next-act mt16"><div><b>Next action:</b> ${i === 1 ? 'Re-upload veterinary health certificate (query raised by BTM Karsog)' : 'Complete ' + STAGES[svcStage].toLowerCase()}</div><button class="btn btn-primary btn-sm" id="svcNext">${svcStage >= 6 ? 'Done' : 'Continue →'}</button></div>
      <div class="mt16" id="svcBody">${content(svcStage)}</div></div>`;
    $$('#svcDetail .pp').forEach(p => p.onclick = () => { $('#svcBody').innerHTML = content(+p.dataset.k); });
    $('#svcNext').onclick = () => { if (svcStage < 6) { svcStage++; draw(); } };
  };
  $('#svcList').classList.add('hidden'); draw(); window.scrollTo(0, 0);
}

F['f-auction'] = () => pageHead('Digital Marketing & E-Auction', 'ई-नीलामी · transparent price discovery for NF produce', '<button class="btn btn-primary btn-sm" onclick="listProduce()">+ List produce for auction</button>') + `
  <div class="tabs" id="auTabs"><button class="tab on" data-t="0">My lots (2 live)</button><button class="tab" data-t="1">Market – live auctions</button><button class="tab" data-t="2">History & settlement</button></div><div id="auBody"></div>`;
FI['f-auction'] = () => {
  const lot = (e, name, meta, price, bids, t, mine) => `<div class="lot"><span class="pic">${e}</span><div><div class="row wrap"><b>${name}</b><span class="live">LIVE</span><span class="badge b-ok">🏅 NF Certified</span></div><div class="small muted">${meta}</div><div class="small mt8">⏱ Closes in <b class="cd" data-s="${t}">--</b> · ${bids} bids</div></div><div style="text-align:right"><div class="tiny muted">Highest bid</div><div class="price">${price}</div>${mine ? `<button class="btn btn-outline btn-sm mt8" onclick="bidHistory()">Bid history</button>` : `<button class="btn btn-primary btn-sm mt8" onclick="toast('Bidding is for registered buyers – farmers can view only')">View</button>`}</div></div>`;
  const tabs = [
    () => lot('🧄', 'Lot #AU-2611-0042 · NF Garlic (Grade A)', '3 qtl · Reserve ₹ 9,000/qtl · Karsog collection centre', '₹ 10,250 / qtl', 14, 3720, true) + lot('🌽', 'Lot #AU-2611-0051 · NF Maize (FAQ)', '5 qtl · Reserve ₹ 3,800/qtl · Pangna', '₹ 4,150 / qtl', 6, 9100, true) +
      `<div class="card card-pad mt16"><h3>Price discovery – NF Garlic modal price (₹/qtl)</h3>${bars([['Jun', 8200], ['Jul', 8600], ['Aug', 9100], ['Sep', 9400], ['Oct', 9500], ['Nov', 10250]], v => inr(v))}</div>`,
    () => lot('🫘', 'Lot #AU-2611-0038 · NF Rajmash (Chamba)', '2 qtl · Bharmour FPO', '₹ 15,600 / qtl', 21, 1800) + lot('🍎', 'Lot #AU-2611-0040 · NF Apple (Royal Delicious)', '40 boxes · Kotkhai', '₹ 2,350 / box', 33, 5400) + lot('🌾', 'Lot #AU-2611-0044 · NF Wheat', '20 qtl · Una', '₹ 6,100 / qtl', 9, 12800),
    () => `<div class="tbl-wrap"><table><thead><tr><th>Lot</th><th>Commodity</th><th class="num">Qty</th><th>Winning buyer</th><th class="num">Price</th><th class="num">Amount</th><th>Settlement</th></tr></thead><tbody>
      <tr><td>AU-2610-0311</td><td>NF Maize</td><td class="num">6 qtl</td><td>Himalayan Naturals</td><td class="num">₹ 4,000</td><td class="num">₹ 24,000</td><td>${badge('Settled')}</td></tr>
      <tr><td>AU-2609-0207</td><td>NF Tomato</td><td class="num">12 qtl</td><td>Solan APMC trader</td><td class="num">₹ 1,800</td><td class="num">₹ 21,600</td><td>${badge('Settled')}</td></tr>
      <tr><td>AU-2611-0019</td><td>NF Pea</td><td class="num">1.5 qtl</td><td>Hotel Woodville</td><td class="num">₹ 5,200</td><td class="num">₹ 7,800</td><td>${badge('Pending')}</td></tr></tbody></table></div>`
  ];
  const show = i => { $$('#auTabs .tab').forEach(t => t.classList.toggle('on', +t.dataset.t === i)); $('#auBody').innerHTML = tabs[i](); };
  $$('#auTabs .tab').forEach(t => t.onclick = () => show(+t.dataset.t)); show(0);
  clearInterval(window._cd); window._cd = setInterval(() => $$('.cd').forEach(c => { let s = +c.dataset.s - 1; c.dataset.s = s; c.textContent = Math.floor(s / 3600) + 'h ' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + 'm ' + String(s % 60).padStart(2, '0') + 's'; }), 1000);
};
function bidHistory() {
  modal('Bid history · Lot AU-2611-0042 (NF Garlic)', `<div class="tbl-wrap"><table><thead><tr><th>Time</th><th>Buyer (masked)</th><th class="num">Bid ₹/qtl</th></tr></thead><tbody>
    ${[['11:42:10', 'Buyer-B17 (FPO)', 10250], ['11:39:55', 'Buyer-B04 (Processor)', 10100], ['11:31:02', 'Buyer-B17 (FPO)', 9900], ['11:12:47', 'Buyer-B22 (Trader)', 9600], ['10:58:30', 'Buyer-B04 (Processor)', 9250]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="num">${inr(r[2])}</td></tr>`).join('')}</tbody></table></div><p class="small muted">Auction rules, eligibility &amp; settlement as notified by the Department. Bids are time-stamped on the blockchain ledger.</p>`);
}
function listProduce() {
  modal('List produce for e-auction', `<div class="grid g2"><div class="f"><label>Commodity *</label><select><option>Wheat</option><option>Maize</option><option>Garlic</option><option>Pea</option><option>Rajmash</option><option>Apple</option></select></div><div class="f"><label>Variety</label><input value="HPW-368"></div><div class="f"><label>Quantity *</label><input value="5"></div><div class="f"><label>Unit</label><select><option>Quintal</option><option>Kg</option><option>Box</option></select></div><div class="f"><label>Grade</label><select><option>A</option><option>B</option><option>FAQ</option></select></div><div class="f"><label>Reserve price (₹/unit)</label><input value="5800"></div><div class="f"><label>Pickup point</label><select><option>Karsog collection centre</option><option>Farm gate</option></select></div><div class="f"><label>Auction duration</label><select><option>24 hours</option><option>48 hours</option><option>72 hours</option></select></div><div class="f span2"><label>Photos of produce</label><input type="file" multiple></div></div><div class="alert alert-info"><span class="ic">⛓</span>Lot will be linked to your CETARA-NF certificate &amp; traceability record.</div>`,
    '<button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="closeModal();toast(\'✅ Lot AU-2611-0057 submitted for Dept. approval\')">Submit lot</button>');
}

F['f-card'] = () => pageHead('Blockchain-secured Smart Card', 'स्मार्ट कार्ड · click the card to flip', '<button class="btn btn-outline btn-sm" onclick="toast(\'⬇ SmartCard.pdf (demo)\')">⬇ e-Card</button><button class="btn btn-primary btn-sm" onclick="showCert()">🎖️ View certificate</button>') + `
  <div class="dash-grid"><div class="card card-pad"><div class="row wrap" style="gap:24px;align-items:flex-start">
    <div class="scard-wrap" onclick="this.firstElementChild.classList.toggle('flip')"><div class="scard">
      <div class="face front"><svg class="mt" viewBox="0 0 200 100"><path d="M0 100 L50 30 L80 60 L120 10 L160 55 L200 25 L200 100Z" fill="#fff"/></svg>
        <div class="row between"><div><div class="tiny" style="opacity:.85">Department of Agriculture, Govt. of HP</div><b style="font-size:13px">NATURAL FARMER CARD · प्राकृतिक किसान कार्ड</b></div><span class="chip-g"></span></div>
        <div class="row mt16" style="align-items:flex-start;gap:14px"><div style="width:72px;height:86px;border-radius:8px;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:30px">👨‍🌾</div>
          <div class="small"><b style="font-size:16px">Ram Lal Thakur</b><div class="hi">राम लाल ठाकुर</div><div style="opacity:.9">Pangna, Karsog, Mandi</div><div style="opacity:.9">NF since 2021 · CETARA-NF ✓</div></div></div>
        <div class="fid" style="position:absolute;bottom:16px;left:18px">HP12 3456 7890</div><div class="tiny" style="position:absolute;bottom:18px;right:18px;opacity:.85">Valid till 03/2031</div></div>
      <div class="face back"><div class="row between" style="align-items:flex-start"><div class="small"><b>Card No.</b> SC-HP-MND-0018827<br><b>Issued</b> 12-Apr-2025<br><b>Blood group</b> B+<br><b>Emergency</b> 98160xxxxx<div class="tiny mt8" style="opacity:.8">If found, please return to nearest Block Agriculture Office.</div></div>${fakeQR(96, 7)}</div>
        <div class="tiny" style="position:absolute;bottom:14px;left:18px;right:18px;opacity:.85">⛓ Anchor: 0x7c19…a4e2 · Scan QR to verify on HP-NF blockchain · Helpline 1800-180-1551</div></div>
    </div></div>
    <div class="grow" style="min-width:220px"><h3>Card status</h3><div class="mt8">${badge('Active')} <span class="badge b-info">Delivered 22-Apr-2025</span></div>
      <div class="kv mt12" style="grid-template-columns:1fr 1fr"><div><span>Card No.</span><b>SC-HP-MND-0018827</b></div><div><span>Linked profile</span><b>HP1234567890</b></div><div><span>Certificate</span><b>HP/NF/MND/2025/01182</b></div><div><span>Last verified</span><b>16-Nov-2026 · HIMFED</b></div></div>
      <div class="row wrap mt16"><button class="btn btn-primary btn-sm" onclick="verifyChain()">⛓ Verify on blockchain</button><button class="btn btn-outline btn-sm" onclick="toast('Re-print request raised – ₹ 0 (first re-print free)')">🔁 Request re-print</button><button class="btn btn-danger btn-sm" onclick="modal('Block card?','<p>Blocking is immediate. Your card QR will show <b>BLOCKED</b> at all touchpoints. A new card can be requested.</p>','<button class=&quot;btn btn-outline&quot; onclick=&quot;closeModal()&quot;>Cancel</button><button class=&quot;btn btn-danger&quot; onclick=&quot;closeModal();toast(\\'Card blocked (demo)\\')&quot;>Block card</button>')">🚫 Lost – block</button></div>
      <div id="chainOut"></div></div></div></div>
  <div class="card card-pad"><h3>Where you can use this card</h3>
    <div class="adv"><span class="ic">🏬</span><div class="small"><b>Govt procurement centres</b> – identity &amp; NF status at sale</div></div>
    <div class="adv"><span class="ic">🏪</span><div class="small"><b>NF Haat &amp; NF outlets</b> – certified seller badge</div></div>
    <div class="adv"><span class="ic">🏢</span><div class="small"><b>Block / ATMA offices</b> – scheme services without papers</div></div>
    <div class="adv"><span class="ic">📱</span><div class="small"><b>Buyer app / e-auction</b> – traceability scan</div></div>
    <h3 class="mt16">Recent card verifications</h3><div class="tl mt8"><div class="tl-i ok"><b>HIMFED Karsog</b><div>16-Nov-2026 10:42</div></div><div class="tl-i ok"><b>NF Haat Mandi</b><div>15-Oct-2026 09:15</div></div><div class="tl-i ok"><b>Block office Karsog</b><div>04-Oct-2026 12:30</div></div></div></div></div>`;
function verifyChain() {
  $('#chainOut').innerHTML = '<div class="alert alert-info mt12">⏳ Querying ledger…</div>';
  setTimeout(() => $('#chainOut').innerHTML = '<div class="alert alert-ok mt12"><span class="ic">✅</span><div><b>Record authentic &amp; untampered</b><div class="tiny">Tx <span class="hash">0x7c19e2…5b8a4e2</span><br>Block #3,91,004 · 12-Apr-2025 14:02 IST · Issuer: DoA-HP (MSP node) · Channel: nf-identity</div></div></div>', 900);
}
function showCert() {
  modal('Natural Farmer Certificate', `<div class="cert"><div class="row" style="justify-content:center;gap:10px"><div class="emblem">State<br>Emblem</div><div class="emblem solid">Dept.<br>Logo</div></div>
    <div class="small mt8">Department of Agriculture, Government of Himachal Pradesh</div><div class="hi small">राजीव गाँधी प्राकृतिक खेती खुशहाल किसान योजना</div>
    <h2 class="mt16">CERTIFICATE OF NATURAL FARMING</h2><p class="small">This is to certify that</p><h3 style="font-size:20px">Shri Ram Lal Thakur</h3><p class="small">S/o Sh. Bhagat Ram, Village Pangna, Block Karsog, District Mandi<br>Farmer ID HP1234567890, is practising <b>Natural Farming</b> on <b>12.5 bigha</b> and has been assessed as<br><b style="color:var(--primary-700);font-size:15px">CERTIFIED NATURAL FARMER (CETARA-NF)</b></p>
    <div class="row between mt16" style="text-align:left"><div class="tiny">Cert No. HP/NF/MND/2025/01182<br>Issued 12-Apr-2025 · Valid till 31-Mar-2027<br>⛓ <span class="hash">0x4d1a…90fc</span></div>${fakeQR(70, 3)}<div class="tiny" style="text-align:right">Digitally signed by<br><b>Project Director, ATMA Mandi</b></div></div><div class="seal">DoA-HP<br>VERIFIED</div></div>`,
    '<button class="btn btn-outline" onclick="window.print()">🖨 Print</button><button class="btn btn-primary" onclick="toast(\'⬇ Certificate.pdf (demo)\')">⬇ Download PDF</button>', 'lg');
}

F['f-grievance'] = () => pageHead('Grievance Redressal', 'शिकायत निवारण · SLA-bound resolution with escalation') + `
  <div class="dash-grid"><div class="card card-pad"><h3>Raise a grievance</h3>
    <div class="grid g2 mt12"><div class="f"><label>Category *</label><select id="gCat"><option>Registration</option><option>Application / Scheme benefit</option><option>DBT / Payment</option><option>Traceability record</option><option>Smart Card</option><option>E-Auction / Payment from buyer</option><option>Platform / Technical</option></select></div>
      <div class="f"><label>Sub-category</label><select><option>Subsidy not received</option><option>Wrong details</option><option>Delay in approval</option><option>Other</option></select></div>
      <div class="f"><label>Related reference</label><select><option>NF/MND/2026/003377 – Desi cow subsidy</option><option>SC-HP-MND-0018827 – Smart Card</option><option>None</option></select></div>
      <div class="f"><label>Preferred response language</label><select><option>हिंदी</option><option>English</option></select></div>
      <div class="f span2"><label>Describe your grievance *</label><textarea rows="3" placeholder="Type or use 🎤 voice input">Veterinary certificate re-uploaded 10 days ago, status not updated.</textarea></div>
      <div class="f span2"><label>Attachment (optional)</label><input type="file"></div></div>
    <div class="row mt12"><button class="btn btn-primary" onclick="toast('✅ Grievance GRV/2026/11/00931 registered · SLA 7 days')">Submit grievance</button><button class="btn btn-ghost" onclick="toast('🎤 Voice note recording (demo)')">🎤 Voice note</button></div></div>
  <div class="card card-pad"><h3>Track: GRV/2026/11/00872</h3><div class="small muted">Smart Card · address correction</div><div class="mt8">${badge('In Progress')} <span class="badge b-mute">SLA: 3 days left</span></div>
    <div class="tl mt12"><div class="tl-i ok"><b>Registered</b><div>08-Nov-2026 · Portal</div></div><div class="tl-i ok"><b>Assigned to BTM Karsog</b><div>08-Nov-2026 · auto-routed</div></div><div class="tl-i cur"><b>Under action</b><div>Re-print ordered with corrected address</div></div><div class="tl-i"><b>Resolved</b><div>—</div></div><div class="tl-i"><b>Escalation (if SLA breached)</b><div>→ PD ATMA Mandi → SPIU</div></div></div></div></div>
  <div class="card card-pad mt16"><h3>My grievances</h3><div class="tbl-wrap mt8"><table><thead><tr><th>Grievance No.</th><th>Category</th><th>Raised</th><th>Officer</th><th>Status</th><th></th></tr></thead><tbody>
    <tr><td>GRV/2026/11/00872</td><td>Smart Card</td><td>08-Nov-2026</td><td>BTM Karsog</td><td>${badge('In Progress')}</td><td></td></tr>
    <tr><td>GRV/2026/09/00411</td><td>DBT / Payment</td><td>12-Sep-2026</td><td>PD ATMA Mandi</td><td>${badge('Resolved')}</td><td><span class="stars" style="cursor:pointer" onclick="toast('Thanks for your feedback ★★★★☆')">★★★★☆</span> <button class="btn btn-ghost btn-sm" onclick="toast('Grievance re-opened')">Re-open</button></td></tr>
    <tr><td>GRV/2026/04/00102</td><td>Registration</td><td>02-Apr-2026</td><td>BTM Karsog</td><td>${badge('Closed')}</td><td></td></tr></tbody></table></div></div>`;

const KNOW = [
  ['📗', 'NF Literature', 'Subhash Palekar Natural Farming – Farmer\'s Handbook (Hindi)', 'PDF · 48 pages', 'Farmers', '#E1F2E7'],
  ['🎬', 'Training', 'How to prepare Jeevamrit – step-by-step video', 'Video · 8 min', 'Farmers', '#FCEFD8'],
  ['📜', 'Circulars', 'Procurement of NF wheat & maize at MSP+ – Rabi 2026-27', 'Circular · 14-Nov-2026', 'All', '#E2ECF8'],
  ['🏛️', 'Schemes', 'Rajiv Gandhi Prakritik Kheti Khushhal Kisan Yojana – guidelines', 'PDF · eligibility & components', 'All', '#EEF7F5'],
  ['📘', 'Guidelines', 'CETARA-NF certification – process & self-assessment', 'PDF · 22 pages', 'Farmers, FPO', '#E1F2E7'],
  ['🎬', 'Training', 'Agniastra & Brahmastra – natural pest management', 'Video · 11 min', 'Farmers', '#FCEFD8'],
  ['🏛️', 'Schemes', 'National Mission on Natural Farming (NMNF)', 'Link · Govt of India', 'All', '#EEF7F5'],
  ['📘', 'Guidelines', 'FPO formation & registration under NF', 'PDF · for FPOs / Co-ops', 'FPO, Co-op', '#E1F2E7'],
  ['❓', 'FAQs', 'Will my yield fall in the first year of NF?', 'FAQ', 'Farmers', '#FBE3E0']
];
F['f-knowledge'] = () => pageHead('Knowledge Hub', 'ज्ञान केंद्र · NF literature, schemes, circulars & training', '<div class="search"><span>🔎</span><input id="kQ" placeholder="Search e.g. Jeevamrit, subsidy, wheat"></div><select class="pill-input" style="width:auto;padding:6px 14px" id="kGrp"><option>All user groups</option><option>Farmers</option><option>FPO</option><option>Co-op</option></select>') + `
  <div class="chips" id="kCats" style="margin-bottom:14px">${['All', 'NF Literature', 'Guidelines', 'Schemes', 'Circulars', 'Training', 'FAQs'].map((c, i) => `<span class="chip-o ${i ? '' : 'on'}">${c}</span>`).join('')}</div>
  <div class="k-grid" id="kGrid"></div>
  <div class="card card-pad mt16"><h3>Useful portals</h3><div class="row wrap mt8">${['Agristack – Farmer Registry', 'PM-KISAN', 'National Mission on Natural Farming', 'e-NAM', 'Soil Health Card', 'Kisan Call Centre 1800-180-1551', 'HP Agriculture Department'].map(x => `<a class="chip-o" href="#" onclick="toast('↗ External link (demo)');return false">${x} ↗</a>`).join('')}</div></div>`;
FI['f-knowledge'] = () => {
  let cat = 'All';
  const draw = () => {
    const q = $('#kQ').value.toLowerCase(), g = $('#kGrp').value;
    const list = KNOW.filter(k => (cat === 'All' || k[1] === cat) && (k[2] + k[1]).toLowerCase().includes(q) && (g === 'All user groups' || k[4].includes(g) || k[4] === 'All'));
    $('#kGrid').innerHTML = list.map(k => `<div class="kcard"><div class="th" style="background:${k[5]}">${k[0]}</div><div class="bd"><span class="badge b-mute" style="align-self:flex-start">${k[1]}</span><h4>${k[2]}</h4><div class="tiny muted">${k[3]} · ${k[4]}</div><div class="row mt8" style="margin-top:auto"><button class="btn btn-outline btn-sm" onclick="toast('Opening… (demo)')">Open</button><button class="btn btn-ghost btn-sm" onclick="toast('Saved to My Library')">☆ Save</button></div></div></div>`).join('') || '<p class="muted">No results. Try another keyword.</p>';
  };
  $$('#kCats .chip-o').forEach(c => c.onclick = () => { $$('#kCats .chip-o').forEach(x => x.classList.toggle('on', x === c)); cat = c.textContent; draw(); });
  $('#kQ').oninput = draw; $('#kGrp').onchange = draw; draw();
};

const CONSENTS = [
  ['Registration & scheme eligibility', 'Identity, land & bank data to verify eligibility', true, true, '14-Mar-2021', 'Aadhaar OTP'],
  ['Blockchain record', 'Anchor hash of verified profile & certificate', true, false, '14-Mar-2021', 'Aadhaar OTP'],
  ['Smart Card issuance', 'Photo, biometric-linked ID for QR card', true, false, '10-Apr-2025', 'Assisted (BTM) + OTP'],
  ['Share with buyers', 'Name, village & produce to verified buyers', true, false, '02-Aug-2025', 'Mobile OTP'],
  ['Advisories (SMS / WhatsApp)', 'Weather, NF practices & scheme alerts', true, false, '14-Mar-2021', 'Aadhaar OTP'],
  ['Research (anonymised)', 'Aggregated data for policy research', false, false, '—', '—']
];
F['f-consent'] = () => pageHead('My Consents', 'मेरी सहमति · Digital Personal Data Protection Act, 2023', '<button class="btn btn-outline btn-sm" onclick="toast(\'⬇ Consent-receipt.pdf (demo)\')">⬇ Consent receipt</button>') + `
  <div class="alert alert-info" style="margin:0 0 16px"><span class="ic">🛡️</span><span>You control how your data is used. Withdrawing a consent stops future processing for that purpose. Mandatory consents can be withdrawn only by de-registering. Data Protection Officer: dpo-agri[at]hp.gov.in</span></div>
  <div class="card card-pad"><div class="tbl-wrap"><table><thead><tr><th>Purpose</th><th>Data used</th><th>Given on</th><th>Channel</th><th>Status</th><th>Consent</th></tr></thead><tbody id="cRows"></tbody></table></div></div>
  <div class="dash-grid"><div class="card card-pad"><h3>Consent audit trail</h3><div class="tbl-wrap mt8"><table><thead><tr><th>Timestamp</th><th>Event</th><th>Purpose</th><th>Notice ver.</th><th>Ledger hash</th></tr></thead><tbody id="cAudit">
    <tr><td>02-Aug-2025 16:20</td><td>Granted</td><td>Share with buyers</td><td>v2.0</td><td><span class="hash">0x61af…2c09</span></td></tr>
    <tr><td>10-Apr-2025 11:05</td><td>Granted</td><td>Smart Card issuance</td><td>v2.0</td><td><span class="hash">0x0d3e…77b1</span></td></tr>
    <tr><td>18-Jan-2024 09:44</td><td>Withdrawn</td><td>Research</td><td>v1.3</td><td><span class="hash">0xa902…e4f0</span></td></tr>
    <tr><td>14-Mar-2021 12:31</td><td>Granted</td><td>Registration (+3)</td><td>v1.0</td><td><span class="hash">0x3b77…1d52</span></td></tr></tbody></table></div></div>
  <div class="card card-pad"><h3>Your rights</h3>${[['📄', 'Access my data', 'Download a copy of all data held'], ['✏️', 'Correct my data', 'Raise correction request'], ['🗑️', 'Erase my data', 'Request deletion (subject to law)'], ['👥', 'Nominate', 'Nominate a person to exercise rights']].map(r => `<div class="adv" style="cursor:pointer" onclick="toast('${r[1]} – request flow (demo)')"><span class="ic">${r[0]}</span><div><b class="small">${r[1]}</b><div class="tiny muted">${r[2]}</div></div></div>`).join('')}</div></div>`;
FI['f-consent'] = () => {
  const draw = () => $('#cRows').innerHTML = CONSENTS.map((c, i) => `<tr><td><b>${c[0]}</b>${c[3] ? ' <span class="badge b-mute">Mandatory</span>' : ''}</td><td class="small muted">${c[1]}</td><td>${c[4]}</td><td class="small">${c[5]}</td><td>${badge(c[2] ? 'Granted' : 'Withdrawn')}</td><td><label class="switch"><input type="checkbox" ${c[2] ? 'checked' : ''} ${c[3] ? 'disabled' : ''} data-i="${i}"><span></span></label></td></tr>`).join('');
  draw();
  $('#cRows').onchange = e => {
    const i = +e.target.dataset.i, c = CONSENTS[i], on = e.target.checked; e.target.checked = !on;
    modal(on ? 'Grant consent' : 'Withdraw consent', `<p>${on ? 'Grant' : 'Withdraw'} consent for <b>${c[0]}</b>?</p>${on ? '' : '<div class="f"><label>Reason (optional)</label><select><option>No longer needed</option><option>Privacy concern</option><option>Other</option></select></div><div class="alert alert-warn"><span class="ic">⚠️</span>Buyers will no longer see your profile. Existing records remain as required by law.</div>'}<p class="small muted">An OTP will be sent to 98765xxx10 to confirm.</p>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn ${on ? 'btn-primary' : 'btn-danger'}" id="cOk">Confirm with OTP</button>`);
    $('#cOk').onclick = () => {
      c[2] = on; c[4] = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'); c[5] = 'Mobile OTP'; closeModal(); draw();
      $('#cAudit').insertAdjacentHTML('afterbegin', `<tr style="background:var(--accent-100)"><td>Just now</td><td>${on ? 'Granted' : 'Withdrawn'}</td><td>${c[0]}</td><td>v2.1</td><td><span class="hash">0x${Math.random().toString(16).slice(2, 6)}…${Math.random().toString(16).slice(2, 6)}</span></td></tr>`);
      toast('Consent ' + (on ? 'granted' : 'withdrawn') + ' & recorded on ledger ✓');
    };
  };
};

/* ======================================================================
   ADMIN PAGES
   ====================================================================== */
const DIST = [['Kangra', 32480, 4120, 610, 13350, 'up'], ['Mandi', 29870, 3890, 540, 12100, 'up'], ['Shimla', 24110, 3010, 720, 9800, 'dn'], ['Hamirpur', 14620, 1820, 210, 5400, 'up'], ['Solan', 13900, 1710, 330, 5120, 'up'], ['Chamba', 12450, 1460, 380, 4600, 'dn'], ['Kullu', 12030, 1500, 190, 4520, 'up'], ['Una', 11380, 1240, 160, 4100, 'up'], ['Sirmaur', 10990, 1350, 270, 3980, 'up'], ['Bilaspur', 9870, 1190, 140, 3700, 'up'], ['Kinnaur', 2540, 330, 60, 980, 'up'], ['Lahaul & Spiti', 1080, 140, 30, 400, 'dn']];
const BLK = [['Karsog', 4820, 612, 23, 1960], ['Sundernagar', 4410, 590, 71, 1810], ['Balh', 3980, 520, 88, 1600], ['Gohar', 3550, 460, 62, 1420], ['Seraj', 3300, 410, 94, 1300], ['Chauntra', 2900, 380, 55, 1180], ['Drang', 2700, 350, 41, 1050], ['Mandi Sadar', 2260, 310, 60, 900], ['Dharampur', 1150, 160, 25, 520], ['Gopalpur', 800, 98, 21, 360]];
const GPS = [['Pangna', 610, 72, 3, 240], ['Mahog', 540, 66, 4, 210], ['Kelodhar', 480, 58, 2, 190], ['Sanarli', 455, 51, 5, 180], ['Bagra', 410, 47, 3, 160], ['Churag', 390, 45, 2, 150], ['Mamel', 350, 39, 1, 140], ['Shoarshan', 300, 33, 3, 120]];
let lvl = 0;
function renderA(id) {
  $$('#aSide .nav').forEach(n => n.classList.toggle('on', n.dataset.p === id));
  $('#aContent').innerHTML = (A[id] || (() => ''))();
  if (AI[id]) AI[id]();
}
const A = {}, AI = {};

A['a-dash'] = () => pageHead('Department Dashboard', 'Natural Farming programme monitoring · drill-down State → District → Block → GP', '<select class="pill-input" style="width:auto;padding:6px 14px"><option>All schemes</option><option>PK3Y – Registration</option><option>Desi cow subsidy</option><option>CETARA-NF</option></select><select class="pill-input" style="width:auto;padding:6px 14px"><option>FY 2026-27</option><option>Last 30 days</option><option>Custom range…</option></select><button class="btn btn-outline btn-sm" onclick="toast(\'⬇ Dashboard snapshot PDF\')">⬇ Export</button>') + `<div id="dashBody"></div>`;
AI['a-dash'] = () => drawDash();
function drawDash() {
  const L = [['Himachal Pradesh', DIST, 'District'], ['Mandi District', BLK, 'Block'], ['Karsog Block', GPS, 'Gram Panchayat']][lvl];
  const rows = L[1], sum = i => rows.reduce((a, r) => a + r[i], 0);
  const crumbs = ['Himachal Pradesh', 'Mandi', 'Karsog'].slice(0, lvl + 1).map((c, i) => `<a class="${i === lvl ? 'on' : ''}" onclick="lvl=${i};drawDash()">${['🏔️ State', '🏞️ District', '🏘️ Block'][i]}: ${c}</a>`).join('<span class="muted">›</span>');
  const k = lvl === 0 ? [184320, 21760, 3640, 72450] : [sum(1), sum(2), sum(3), sum(4)];
  $('#dashBody').innerHTML = `<div class="drill" style="margin-bottom:16px">${crumbs}${lvl < 2 ? '<span class="tiny muted" style="margin-left:8px">Click a ' + L[2].toLowerCase() + ' row / bar to drill down</span>' : ''}</div>
    <div class="kpis"><div class="kpi"><span class="ico">👨‍🌾</span><div class="l">Registered stakeholders</div><div class="v">${k[0].toLocaleString('en-IN')}</div><div class="d up">▲ 6.2% this quarter</div></div>
      <div class="kpi"><span class="ico">📥</span><div class="l">Applications received</div><div class="v">${k[1].toLocaleString('en-IN')}</div><div class="d muted">Approved ${Math.round(k[1] * .78).toLocaleString('en-IN')}</div></div>
      <div class="kpi clickable" onclick="go('a-queue')"><span class="ico">⏳</span><div class="l">Pending scrutiny</div><div class="v" style="color:var(--warn)">${k[2].toLocaleString('en-IN')}</div><div class="d dn">${Math.round(k[2] * .12)} beyond SLA</div></div>
      <div class="kpi"><span class="ico">🌱</span><div class="l">Area under NF (ha)</div><div class="v">${k[3].toLocaleString('en-IN')}</div><div class="d up">▲ 4,210 ha YoY</div></div></div>
    <div class="kpis mt16"><div class="kpi"><div class="l">FPOs / Co-ops</div><div class="v">${lvl ? Math.round(412 / (lvl * 9)) : 412}</div></div><div class="kpi"><div class="l">Smart Cards issued</div><div class="v">${Math.round(k[0] * .71).toLocaleString('en-IN')}</div></div><div class="kpi clickable" onclick="go('a-griev')"><div class="l">Open grievances</div><div class="v">${lvl ? lvl === 1 ? 64 : 7 : 486}</div><div class="d dn">${lvl ? lvl === 1 ? 9 : 1 : 58} SLA breached</div></div><div class="kpi"><div class="l">Traceable lots (FY)</div><div class="v">${Math.round(k[0] * .09).toLocaleString('en-IN')}</div></div></div>
    <div class="dash-grid"><div class="card card-pad"><div class="row between"><h3>Registrations by ${L[2]}</h3><span class="small muted">${L[0]}</span></div>
      <div class="bars" style="height:200px">${rows.map((r, i) => `<div class="bar" style="cursor:${lvl < 2 ? 'pointer' : 'default'}" onclick="drill('${r[0]}')"><span class="tip">${r[0]}: ${r[1].toLocaleString('en-IN')}</span><i style="height:${r[1] / rows[0][1] * 100}%"></i></div>`).join('')}</div>
      <div class="bar-x">${rows.map(r => `<span style="font-size:10px;writing-mode:${rows.length > 8 ? 'vertical-rl' : 'horizontal-tb'};transform:${rows.length > 8 ? 'rotate(180deg)' : 'none'};height:${rows.length > 8 ? '70px' : 'auto'}">${r[0]}</span>`).join('')}</div></div>
    <div class="card card-pad"><h3>Application pipeline</h3><div class="mt12">${hbars([['Received', k[1]], ['Doc. verified', Math.round(k[1] * .9)], ['Field inspected', Math.round(k[1] * .84)], ['Approved', Math.round(k[1] * .78)], ['Benefit (DBT) paid', Math.round(k[1] * .71)]], v => v.toLocaleString('en-IN'))}</div>
      <h3 class="mt16">Data quality</h3><div class="mt8 small">${[['Agristack-linked profiles', 82], ['Geo-tagged parcels', 67], ['Aadhaar-seeded bank a/c', 91], ['Photo & docs complete', 76]].map(d => `<div class="row between mt8"><span>${d[0]}</span><b>${d[1]}%</b></div><div class="prog mt8"><i style="width:${d[1]}%"></i></div>`).join('')}</div></div></div>
    <div class="dash-grid"><div class="card card-pad"><h3>${L[2]}-wise performance</h3><div class="tbl-wrap mt8"><table><thead><tr><th>${L[2]}</th><th class="num">Registered</th><th class="num">Applications</th><th class="num">Pending</th><th class="num">NF area (ha)</th><th>Pending %</th></tr></thead><tbody>
      ${rows.map(r => { const p = Math.round(r[3] / r[2] * 100); return `<tr style="cursor:${lvl < 2 ? 'pointer' : 'default'}" onclick="drill('${r[0]}')"><td><b>${r[0]}</b> ${lvl < 2 ? '<span class="tiny muted">›</span>' : ''}</td><td class="num">${r[1].toLocaleString('en-IN')}</td><td class="num">${r[2].toLocaleString('en-IN')}</td><td class="num">${r[3]}</td><td class="num">${r[4].toLocaleString('en-IN')}</td><td>${p > 18 ? '<span class="badge b-bad">▲ ' + p + '%</span>' : p > 12 ? '<span class="badge b-warn">' + p + '%</span>' : '<span class="badge b-ok">' + p + '%</span>'}</td></tr>`; }).join('')}</tbody></table></div></div>
    <div class="card card-pad"><h3>Alerts &amp; exceptions</h3>
      <div class="adv"><span class="ic" style="background:var(--bad-100)">⛔</span><div class="small"><b>58 applications beyond SLA</b><div class="tiny muted">Seraj (14), Balh (11), Chamba (9)… auto-escalated</div></div></div>
      <div class="adv"><span class="ic" style="background:var(--warn-100)">⚠️</span><div class="small"><b>Duplicate Aadhaar suspected – 12 profiles</b><div class="tiny muted">Flagged by de-dup engine</div></div></div>
      <div class="adv"><span class="ic" style="background:var(--warn-100)">📉</span><div class="small"><b>Registrations ▼ 18% in Shimla (Oct)</b><div class="tiny muted">Apple season – field staff busy</div></div></div>
      <div class="adv"><span class="ic" style="background:var(--info-100)">⛓</span><div class="small"><b>Blockchain nodes: 4/4 healthy</b><div class="tiny muted">Last block 12 s ago</div></div></div></div></div>`;
}
function drill(n) { if (lvl === 0 && n === 'Mandi' || lvl === 1 && n === 'Karsog') { lvl++; drawDash(); } else if (lvl < 2) toast('Demo drill-down available for ' + (lvl ? 'Karsog' : 'Mandi')); }

const QUEUE = [
  ['NF/MND/2026/004812', 'Ram Lal Thakur', 'Pangna', 'CETARA-NF Certification', '02-Nov-2026', 3, 'Under Scrutiny'],
  ['NF/MND/2026/004790', 'Karsog Prakritik Kisan FPC', 'Karsog', 'FPO Registration', '01-Nov-2026', 5, 'Under Scrutiny'],
  ['NF/MND/2026/004755', 'Sunita Sharma', 'Pangna', 'Registration – Farmer', '30-Oct-2026', 8, 'SLA Breached'],
  ['NF/MND/2026/004731', 'Hem Singh', 'Churag', 'Registration (no Farmer ID)', '29-Oct-2026', 6, 'Under Scrutiny'],
  ['NF/MND/2026/003377', 'Ram Lal Thakur', 'Pangna', 'Desi Cow Subsidy', '01-Nov-2026', 2, 'Correction Sought'],
  ['NF/MND/2026/004702', 'Dev Raj', 'Mahog', 'Drum Subsidy', '27-Oct-2026', 1, 'Approved'],
  ['NF/MND/2026/004688', 'Leela Devi', 'Kelodhar', 'Cow-shed Lining', '26-Oct-2026', 4, 'Under Scrutiny'],
  ['NF/MND/2026/004650', 'Mohan Lal', 'Sanarli', 'Registration – Farmer', '24-Oct-2026', 0, 'Rejected']
];
A['a-queue'] = () => pageHead('Verification Queue', 'Block Karsog · scrutiny, approval, correction & rejection with audit trail', '<button class="btn btn-outline btn-sm" onclick="toast(\'Bulk approve: select rows first\')">Bulk actions</button>') + `
  <div class="card card-pad"><div class="filters"><div class="seg sm" id="qTabs" style="min-width:420px"><button class="on" data-f="all">All (8)</button><button data-f="Under Scrutiny">Pending</button><button data-f="Correction Sought">Query raised</button><button data-f="Approved">Approved</button><button data-f="Rejected">Rejected</button></div>
    <select><option>All services</option><option>Registration</option><option>CETARA-NF</option><option>Subsidies</option></select><select><option>All GPs</option><option>Pangna</option><option>Mahog</option></select><input placeholder="🔎 App no. / name"></div>
    <div class="tbl-wrap"><table><thead><tr><th>Application</th><th>Applicant</th><th>GP</th><th>Service</th><th>Received</th><th>SLA</th><th>Status</th><th></th></tr></thead><tbody id="qRows"></tbody></table></div></div>`;
let qFilter = 'all';
AI['a-queue'] = () => {
  const draw = () => $('#qRows').innerHTML = QUEUE.filter(q => qFilter === 'all' || q[6] === qFilter || (qFilter === 'Under Scrutiny' && q[6] === 'SLA Breached')).map(q => { const i = QUEUE.indexOf(q); return `<tr><td><b>${q[0]}</b></td><td>${q[1]}</td><td>${q[2]}</td><td>${q[3]}</td><td>${q[4]}</td><td>${['Approved', 'Rejected'].includes(q[6]) ? '—' : q[5] > 7 ? '<span class="badge b-bad">' + (q[5] - 7) + 'd over</span>' : '<span class="badge b-mute">' + (7 - q[5]) + 'd left</span>'}</td><td>${badge(q[6])}</td><td><button class="btn btn-primary btn-sm" onclick="openApp(${i})">${['Approved', 'Rejected'].includes(q[6]) ? 'View' : 'Verify'}</button></td></tr>`; }).join('');
  $$('#qTabs button').forEach(b => b.onclick = () => { $$('#qTabs button').forEach(x => x.classList.toggle('on', x === b)); qFilter = b.dataset.f; draw(); });
  window._qDraw = draw; draw();
};
function openApp(i) {
  const q = QUEUE[i];
  const docs = [['Jamabandi (HP Bhulekh)', 'Auto-fetched', true], ['Aadhaar (masked)', 'eKYC verified', true], ['Photograph', '', true], ['Bank passbook', 'PFMS validated', true], ['Geo-tagged field photo', '31.3507N, 77.3489E · 01-Nov', false], ['NF training certificate', '', false]];
  modal(q[0] + ' · ' + q[3], `<div class="grid g2"><div><div class="kv" style="grid-template-columns:1fr 1fr"><div><span>Applicant</span><b>${q[1]}</b></div><div><span>Farmer ID</span><b>${q[1].includes('FPC') ? 'Org: U01400HP2021…' : 'HP1234567890'}</b></div><div><span>Village / GP</span><b>${q[2]}, Karsog</b></div><div><span>NF area</span><b>12.5 bigha</b></div><div><span>Received</span><b>${q[4]}</b></div><div><span>Status</span><b>${badge(q[6])}</b></div></div>
      <h4 class="mt16">Document checklist</h4><div class="mt8">${docs.map((d, k) => `<div class="doc-row"><span class="th">📄</span><div class="grow"><b class="small">${d[0]}</b><div class="tiny muted">${d[1]}</div></div><button class="btn btn-ghost btn-sm" onclick="toast('👁 Document viewer (demo)')">View</button><label class="switch" title="Verified"><input type="checkbox" ${d[2] ? 'checked' : ''}><span></span></label></div>`).join('')}</div></div>
    <div><h4>Field verification</h4><div style="height:120px;border-radius:10px;background:linear-gradient(160deg,#9BC28B,#5F8F55);display:grid;place-items:center;color:#fff;font-size:13px">📷 Geo-tagged field photo · 01-Nov-2026</div>
      <div class="grid g2 mt12"><div class="f"><label>NF practice observed</label><select><option>Yes – fully</option><option>Partially</option><option>No</option></select></div><div class="f"><label>Inspection score (CETARA)</label><input value="82 / 100"></div></div>
      <div class="f mt12"><label>Remarks *</label><textarea id="rmk" rows="2">Documents in order. Field inspection satisfactory.</textarea></div>
      <h4 class="mt16">Audit trail</h4><div class="tl mt8"><div class="tl-i ok"><b>Submitted by applicant</b><div>${q[4]} 11:20 · Portal · IP logged</div></div><div class="tl-i ok"><b>Auto-checks passed</b><div>Agristack ✓ · Aadhaar ✓ · De-dup ✓</div></div><div class="tl-i cur"><b>Under scrutiny – BTM Karsog</b><div>Suresh Kumar · opened now</div></div></div></div></div>`,
    `<button class="btn btn-danger" onclick="actApp(${i},'Rejected')">✕ Reject</button><button class="btn btn-warn" onclick="actApp(${i},'Correction Sought')">↩ Send back for correction</button><button class="btn btn-ok" onclick="actApp(${i},'Approved')">✓ Approve</button>`, 'lg');
}
function actApp(i, s) {
  QUEUE[i][6] = s; closeModal(); if (window._qDraw) window._qDraw();
  toast(s === 'Approved' ? '✅ Approved · Certificate auto-generated & queued for Smart Card printing · SMS sent' : s === 'Rejected' ? '❌ Rejected with reason · applicant notified (can appeal)' : '↩ Sent back · applicant notified to correct & resubmit');
}

A['a-cert'] = () => pageHead('Certificates & Smart Cards', 'Auto-generated after verification · digitally signed · blockchain anchored', '<button class="btn btn-primary btn-sm" onclick="toast(\'🖨 Batch B-2611-07 (38 cards) sent to card printer\')">🖨 Send batch to printer</button>') + `
  <div class="kpis"><div class="kpi"><div class="l">Ready for signing</div><div class="v">12</div></div><div class="kpi"><div class="l">Signed (this month)</div><div class="v">146</div></div><div class="kpi"><div class="l">In print queue</div><div class="v">38</div></div><div class="kpi"><div class="l">Dispatched / delivered</div><div class="v">1,204</div></div></div>
  <div class="card card-pad mt16"><div class="tabs"><button class="tab on">Certificates</button><button class="tab" onclick="toast('Smart Card print & dispatch tracking tab (demo)')">Smart Card print queue</button></div>
  <div class="tbl-wrap"><table><thead><tr><th><input type="checkbox"></th><th>Certificate No.</th><th>Farmer</th><th>Type</th><th>Approved</th><th>Signature</th><th>Blockchain</th><th>Smart Card</th><th></th></tr></thead><tbody>
    ${[['HP/NF/MND/2026/02211', 'Dev Raj', 'Registration', 'Pending', 'Queued', 'Queued'], ['HP/NF/MND/2026/02210', 'Leela Devi', 'CETARA-NF', 'Pending', 'Queued', 'Queued'], ['HP/NF/MND/2026/02198', 'Sunita Sharma', 'Registration', 'Completed', 'Verified', 'Printed'], ['HP/NF/MND/2025/01182', 'Ram Lal Thakur', 'CETARA-NF', 'Completed', 'Verified', 'Delivered']].map(r => `<tr><td><input type="checkbox"></td><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>15-Nov-2026</td><td>${r[3] === 'Pending' ? '<button class="btn btn-primary btn-sm" onclick="this.outerHTML=badge(\'Completed\');toast(\'🔏 Signed with DSC (PD ATMA) & hash anchored on chain\')">🔏 Sign (DSC)</button>' : badge('Completed')}</td><td>${badge(r[4])}</td><td>${badge(r[5])}</td><td><button class="btn btn-ghost btn-sm" onclick="showCert()">Preview</button></td></tr>`).join('')}</tbody></table></div></div>`;

const GRV = [['GRV/2026/11/00931', 'Ram Lal Thakur', 'Application', 'Status not updated after re-upload', '19-Nov-2026', 7, 'Open'], ['GRV/2026/11/00872', 'Ram Lal Thakur', 'Smart Card', 'Address correction', '08-Nov-2026', 3, 'In Progress'], ['GRV/2026/11/00840', 'Mohan Lal', 'Registration', 'Rejection reason unclear', '05-Nov-2026', -1, 'Escalated'], ['GRV/2026/11/00811', 'Dev Raj', 'DBT / Payment', 'Drum subsidy not credited', '03-Nov-2026', 1, 'In Progress'], ['GRV/2026/10/00799', 'Karsog FPC', 'E-Auction', 'Buyer payment delayed', '30-Oct-2026', 0, 'In Progress']];
A['a-griev'] = () => pageHead('Grievance Desk', 'Karsog Block · SLA-bound · auto-escalation to PD ATMA → SPIU') + `
  <div class="kpis"><div class="kpi"><div class="l">Open</div><div class="v">7</div></div><div class="kpi"><div class="l">Resolved (30 days)</div><div class="v">41</div></div><div class="kpi"><div class="l">Avg. resolution</div><div class="v">3.8 d</div></div><div class="kpi"><div class="l">Satisfaction</div><div class="v">4.3 ★</div></div></div>
  <div class="card card-pad mt16"><div class="tbl-wrap"><table><thead><tr><th>Grievance</th><th>Raised by</th><th>Category</th><th>Subject</th><th>Date</th><th>SLA</th><th>Status</th><th></th></tr></thead><tbody>
  ${GRV.map(g => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td><td>${g[3]}</td><td>${g[4]}</td><td>${g[5] < 0 ? '<span class="badge b-bad">Breached</span>' : '<span class="badge ' + (g[5] < 2 ? 'b-warn' : 'b-mute') + '">' + g[5] + 'd left</span>'}</td><td>${badge(g[6])}</td><td><button class="btn btn-primary btn-sm" onclick="modal('${g[0]}','<p><b>${g[1]}</b> · ${g[2]}<br>${g[3]}</p><div class=&quot;grid g2&quot;><div class=&quot;f&quot;><label>Assign to</label><select><option>Self (BTM)</option><option>ATM Pangna</option><option>Accounts – ATMA</option></select></div><div class=&quot;f&quot;><label>Action</label><select><option>Resolve</option><option>Request info from citizen</option><option>Escalate to PD ATMA</option></select></div><div class=&quot;f span2&quot;><label>Response to citizen (Hindi/English)</label><textarea rows=&quot;3&quot;>आपका आवेदन पुनः जांच हेतु भेज दिया गया है।</textarea></div></div>','<button class=&quot;btn btn-primary&quot; onclick=&quot;closeModal();toast(\\'Response sent & grievance updated\\')&quot;>Submit</button>')">Act</button></td></tr>`).join('')}</tbody></table></div></div>`;

A['a-search'] = () => pageHead('Search & Document Management', 'Advanced search across all identifiers · role-based visibility') + `
  <div class="card card-pad"><div class="row wrap"><select class="pill-input" style="width:auto" id="sType"><option>Any identifier</option><option>Farmer / Stakeholder ID</option><option>Application No.</option><option>Smart Card No.</option><option>Certificate No.</option><option>Grievance No.</option><option>Traceability Lot</option><option>Transaction ID</option></select><input class="pill-input grow" id="sQ" value="HP1234567890" placeholder="Enter ID, name, mobile…"><button class="btn btn-primary" onclick="doSearch()">🔎 Search</button></div>
  <div class="row wrap mt12 small muted"><span>Filters:</span><span class="chip-o on">District: Mandi</span><span class="chip-o on">Block: Karsog</span><span class="chip-o">Date range</span><span class="chip-o">Scheme</span><span class="chip-o">Status</span></div></div><div id="sOut" class="mt16"></div>`;
AI['a-search'] = () => doSearch();
function doSearch() {
  $('#sOut').innerHTML = `<div class="small muted" style="margin-bottom:8px">9 results for <b>${$('#sQ').value}</b> · 0.21 s</div><div class="tbl-wrap"><table><thead><tr><th>Type</th><th>Identifier</th><th>Title</th><th>Date</th><th>Access</th><th></th></tr></thead><tbody>
    ${[['👤 Profile', 'HP1234567890', 'Ram Lal Thakur – Pangna, Karsog', '14-Mar-2021', 'Block'], ['📥 Application', 'NF/MND/2026/004812', 'CETARA-NF renewal', '02-Nov-2026', 'Block'], ['📥 Application', 'NF/MND/2026/003377', 'Desi cow subsidy', '01-Nov-2026', 'Block'], ['💳 Smart Card', 'SC-HP-MND-0018827', 'Active · delivered', '22-Apr-2025', 'Block'], ['🎖️ Certificate', 'HP/NF/MND/2025/01182', 'CETARA-NF certificate', '12-Apr-2025', 'Public verify'], ['📝 Grievance', 'GRV/2026/11/00872', 'Smart Card address correction', '08-Nov-2026', 'Block'], ['⛓ Traceability lot', 'TR-MND-26-0442', 'NF Wheat 8 qtl → HIMFED', '16-Nov-2026', 'Public verify'], ['💸 Transaction', 'TXN-88213', '₹ 48,000 · DBT', '16-Nov-2026', 'Finance'], ['📄 Document', 'DOC-77120', 'Jamabandi – Khasra 1456/2', '14-Mar-2021', '🔒 Restricted']].map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4].includes('🔒') ? '<span class="badge b-bad">' + r[4] + '</span>' : '<span class="badge b-mute">' + r[4] + '</span>'}</td><td><button class="btn btn-ghost btn-sm" onclick="toast('Opening record (access logged)')">Open</button></td></tr>`).join('')}</tbody></table></div>`;
}

const REPORTS = ['R1 · Stakeholder registration summary', 'R2 · Application status (received / pending / approved)', 'R3 · Scheme-wise physical & financial progress', 'R4 · District / Block performance ranking', 'R5 · Area under NF & crop coverage', 'R6 · Smart Card issuance & verification', 'R7 · Grievance & SLA compliance', 'R8 · Traceability & e-auction transactions', 'R9 · Consent & data-quality audit'];
A['a-reports'] = () => pageHead('Reports', 'Standard departmental reports & custom builder · formats to be finalised with Department', '<button class="btn btn-outline btn-sm" onclick="toast(\'Custom report builder – choose fields, group-by, filters (demo)\')">+ Custom report</button>') + `
  <div class="dash-grid" style="grid-template-columns:300px 1fr;margin-top:0"><div class="card card-pad"><h3>Standard reports</h3><div class="mt8" id="rList">${REPORTS.map((r, i) => `<button class="nav ${i === 2 ? 'on' : ''}" data-i="${i}" style="font-size:12.5px">${r}</button>`).join('')}</div></div>
  <div class="card card-pad"><h3 id="rTitle">${REPORTS[2]}</h3><div class="filters mt12"><select><option>State: HP</option></select><select><option>District: All</option><option>Mandi</option></select><select><option>Block: All</option></select><select><option>Scheme: All</option></select><input type="date" value="2026-04-01"><input type="date" value="2026-11-19"><button class="btn btn-primary btn-sm" onclick="toast('Report generated')">Generate</button></div>
    <div class="row wrap" style="margin-bottom:10px"><button class="btn btn-outline btn-sm" onclick="toast('⬇ PDF')">⬇ PDF</button><button class="btn btn-outline btn-sm" onclick="toast('⬇ Excel')">⬇ Excel</button><button class="btn btn-outline btn-sm" onclick="toast('⬇ CSV')">⬇ CSV</button><button class="btn btn-outline btn-sm" onclick="window.print()">🖨 Print</button><button class="btn btn-ghost btn-sm" onclick="toast('⏰ Scheduled: every Monday 9 AM to PD ATMA')">⏰ Schedule e-mail</button></div>
    <div class="tbl-wrap"><table><thead><tr><th>Scheme component</th><th class="num">Target (phy.)</th><th class="num">Achieved</th><th class="num">%</th><th class="num">Budget (₹ L)</th><th class="num">Spent (₹ L)</th><th>Progress</th></tr></thead><tbody>
      ${[['Farmer registration', 200000, 184320, 820, 702], ['Desi cow purchase subsidy', 6000, 4210, 1500, 1052], ['Plastic drums (3/farmer)', 30000, 26450, 225, 198], ['Cow-shed lining', 12000, 8120, 960, 650], ['6-day NF training', 15000, 11980, 450, 361], ['CETARA-NF certification', 40000, 21760, 300, 164], ['NF resource centres', 300, 182, 150, 91]].map(r => { const p = Math.round(r[2] / r[1] * 100); return `<tr><td>${r[0]}</td><td class="num">${r[1].toLocaleString('en-IN')}</td><td class="num">${r[2].toLocaleString('en-IN')}</td><td class="num">${p}%</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td><td style="min-width:120px"><div class="prog"><i style="width:${p}%"></i></div></td></tr>`; }).join('')}</tbody></table></div></div></div>`;
AI['a-reports'] = () => $$('#rList .nav').forEach(b => b.onclick = () => { $$('#rList .nav').forEach(x => x.classList.toggle('on', x === b)); $('#rTitle').textContent = REPORTS[+b.dataset.i]; });

A['a-config'] = () => pageHead('Configuration Console', 'Authorised administrators only · every change authenticated & audit-logged', '<span class="badge b-warn">🔐 Changes require maker-checker approval</span>') + `
  <div class="tabs" id="cfgTabs">${['Form Builder', 'Workflow', 'SLA & Escalation', 'Roles & Permissions', 'Notification Templates', 'Change Log'].map((t, i) => `<button class="tab ${i ? '' : 'on'}" data-t="${i}">${t}</button>`).join('')}</div><div id="cfgBody"></div>`;
AI['a-config'] = () => {
  const T = [
    () => `<div class="dash-grid" style="grid-template-columns:220px 1fr 1fr;margin-top:0"><div class="card card-pad"><h3>Field palette</h3><div class="mt8 cfg-list">${['🔤 Text', '🔢 Number', '📅 Date', '🔽 Dropdown (master)', '☑️ Checkbox', '📎 File upload', '📍 Geo-location', '📷 Photo', '✍️ Signature', '🧮 Calculated'].map(f => `<div class="cf" style="cursor:pointer" onclick="toast('Field added to form')">${f}</div>`).join('')}</div></div>
      <div class="card card-pad"><div class="row between"><h3>Form: Desi Cow Subsidy v3</h3><select class="pill-input" style="width:auto;padding:4px 10px;font-size:12px"><option>Draft</option><option>Published v2</option></select></div><div class="cfg-list mt12">${[['Number of cows', 'Number', true], ['Breed', 'Dropdown · Master: Breeds', true], ['Supplier name', 'Text', true], ['Purchase invoice', 'File · PDF ≤2MB', true], ['Vet health certificate', 'File', true], ['Geo-tagged photo with cow', 'Photo + GPS', true], ['Bank account', 'Auto · Profile', false]].map(f => `<div class="cf"><span class="grip">⋮⋮</span><div class="grow"><b class="small">${f[0]}</b><div class="tiny muted">${f[1]}</div></div><span class="tiny muted">Req.</span><label class="switch"><input type="checkbox" ${f[2] ? 'checked' : ''}><span></span></label></div>`).join('')}</div>
        <div class="row mt12"><label class="chk" style="padding:0"><input type="checkbox" checked> Allow offline filling (mobile app)</label></div><div class="row mt12"><button class="btn btn-outline btn-sm">Preview</button><button class="btn btn-primary btn-sm" onclick="toast('Submitted for checker approval · logged')">Submit for approval</button></div></div>
      <div class="card card-pad"><h3>Validation rules</h3><div class="tbl-wrap mt8"><table><thead><tr><th>Field</th><th>Rule</th></tr></thead><tbody><tr><td>Number of cows</td><td>1 – 2</td></tr><tr><td>Invoice date</td><td>≤ 90 days old</td></tr><tr><td>Photo</td><td>GPS within village boundary</td></tr><tr><td>Applicant</td><td>CETARA status ≠ Rejected</td></tr></tbody></table></div><h3 class="mt16">Report mapping</h3><p class="small muted">Fields mapped to R3 (Scheme progress) &amp; R2 (Application status).</p></div></div>`,
    () => `<div class="card card-pad"><h3>Workflow: Farmer Registration</h3><div class="wf mt16"><div class="node">Draft<small>Applicant</small></div><span class="arr">→</span><div class="node">Submitted<small>Auto-checks</small></div><span class="arr">→</span><div class="node">Scrutiny<small>BTM · 7 d</small></div><span class="arr">→</span><div class="node">Field Verification<small>ATM · 5 d</small></div><span class="arr">→</span><div class="node">Approval<small>BTM / PD ATMA</small></div><span class="arr">→</span><div class="node end">Approved<small>Cert + Card</small></div></div>
      <div class="wf mt12" style="padding-left:240px"><span class="arr">↳</span><div class="node" style="border-color:var(--info);background:var(--info-100);color:var(--info)">Correction<small>Applicant · 15 d</small></div><span class="arr">↳</span><div class="node rej">Rejected<small>Appeal allowed</small></div></div>
      <div class="tbl-wrap mt16"><table><thead><tr><th>State</th><th>Owner role</th><th>Allowed actions</th><th class="num">TAT</th><th>Notification</th></tr></thead><tbody><tr><td>Scrutiny</td><td>BTM (Block)</td><td>Approve · Send back · Reject · Forward</td><td class="num">7 d</td><td>SMS + Push</td></tr><tr><td>Field Verification</td><td>ATM (Block)</td><td>Submit report · Send back</td><td class="num">5 d</td><td>Push</td></tr><tr><td>Approval</td><td>PD ATMA (District) if &gt; ₹ 25k</td><td>Approve · Reject</td><td class="num">3 d</td><td>SMS</td></tr></tbody></table></div></div>`,
    () => `<div class="card card-pad"><div class="tbl-wrap"><table><thead><tr><th>Service</th><th class="num">TAT (days)</th><th>Level-1 escalation</th><th>Level-2 escalation</th><th>Reminder</th><th>Active</th></tr></thead><tbody>${[['Registration', 7, 'PD ATMA after 7 d', 'SPIU after 12 d'], ['CETARA-NF', 21, 'PD ATMA after 21 d', 'SPIU after 30 d'], ['Subsidy schemes', 10, 'PD ATMA after 10 d', 'Director Agri. after 15 d'], ['Grievance', 7, 'PD ATMA after 7 d', 'SPIU after 10 d'], ['Smart Card', 15, 'District nodal after 15 d', 'SPIU after 20 d']].map(r => `<tr><td>${r[0]}</td><td class="num"><input value="${r[1]}" style="width:50px;border:1px solid var(--line);border-radius:6px;padding:3px 6px;text-align:right"></td><td>${r[2]}</td><td>${r[3]}</td><td>Day ${Math.round(r[1] * .7)}</td><td><label class="switch"><input type="checkbox" checked><span></span></label></td></tr>`).join('')}</tbody></table></div><button class="btn btn-primary btn-sm mt12" onclick="toast('SLA changes submitted for approval · logged')">Save changes</button></div>`,
    () => `<div class="card card-pad"><div class="tbl-wrap"><table><thead><tr><th>Permission</th>${['Farmer', 'FPO', 'ATM', 'BTM', 'PD ATMA', 'SPIU', 'Admin'].map(r => `<th style="text-align:center">${r}</th>`).join('')}</tr></thead><tbody>${[['View own profile', 1, 1, 0, 0, 0, 0, 0], ['Verify applications', 0, 0, 1, 1, 1, 0, 0], ['Approve / Reject', 0, 0, 0, 1, 1, 1, 0], ['Sign certificate (DSC)', 0, 0, 0, 0, 1, 0, 0], ['View block dashboard', 0, 0, 1, 1, 1, 1, 1], ['View state dashboard', 0, 0, 0, 0, 0, 1, 1], ['Configure forms / workflows', 0, 0, 0, 0, 0, 1, 1], ['Export personal data', 0, 0, 0, 0, 1, 1, 0]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td style="text-align:center"><input type="checkbox" ${v ? 'checked' : ''} style="accent-color:var(--primary)"></td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`,
    () => `<div class="card card-pad"><div class="tbl-wrap"><table><thead><tr><th>Event</th><th>Channel</th><th>Template (Hindi / English)</th><th>DLT ID</th></tr></thead><tbody>${[['Registration submitted', 'SMS', 'प्रिय {name}, आपका पंजीकरण {app_no} प्राप्त हुआ। – कृषि विभाग हि.प्र.'], ['Correction sought', 'SMS + Push', 'Dear {name}, correction required in {app_no}: {remark}. Resubmit within {days} days.'], ['Approved', 'SMS + WhatsApp', 'बधाई! {app_no} स्वीकृत। प्रमाणपत्र डाउनलोड करें: {link}'], ['Grievance resolved', 'SMS', 'Your grievance {grv_no} is resolved. Rate us: {link}']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="small">${r[2]}</td><td class="tiny muted">1107xxxxxxx</td></tr>`).join('')}</tbody></table></div></div>`,
    () => `<div class="card card-pad"><div class="tbl-wrap"><table><thead><tr><th>Timestamp</th><th>User</th><th>Change</th><th>Before → After</th><th>Approved by</th><th>Hash</th></tr></thead><tbody><tr><td>18-Nov-2026 15:02</td><td>admin.spiu</td><td>SLA · Registration</td><td>10 d → 7 d</td><td>Director Agri.</td><td><span class="hash">0x88c1…f02a</span></td></tr><tr><td>12-Nov-2026 10:40</td><td>admin.spiu</td><td>Form · Desi cow v3 – field added</td><td>— → Vet certificate</td><td>SPIU Head</td><td><span class="hash">0x1fa0…9b3e</span></td></tr><tr><td>02-Nov-2026 17:11</td><td>admin.state</td><td>Role · ATM permission</td><td>View → Verify</td><td>SPIU Head</td><td><span class="hash">0x7d42…00c8</span></td></tr></tbody></table></div></div>`
  ];
  const show = i => { $$('#cfgTabs .tab').forEach(t => t.classList.toggle('on', +t.dataset.t === i)); $('#cfgBody').innerHTML = T[i](); };
  $$('#cfgTabs .tab').forEach(t => t.onclick = () => show(+t.dataset.t)); show(0);
};

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#wtSelect').innerHTML = SCREENS.map((s, i) => `<option value="${s.id}">${i + 1}. ${s.id.startsWith('a-') ? '[Dept] ' : s.id.startsWith('f-') ? '[Farmer] ' : ''}${s.t}</option>`).join('');
  $('#wtSelect').onchange = e => go(e.target.value);
  $('#wtPrev').onclick = () => go(SCREENS[Math.max(0, cur - 1)].id);
  $('#wtNext').onclick = () => go(SCREENS[Math.min(SCREENS.length - 1, cur + 1)].id);
  $('#wtNotesBtn').onclick = () => toggleNotes();
  document.addEventListener('keydown', e => { if (e.target.matches('input,textarea,select')) return; if (e.key === 'ArrowRight') $('#wtNext').click(); if (e.key === 'ArrowLeft') $('#wtPrev').click(); });
  $$('#fSide .nav').forEach(n => n.onclick = () => go(n.dataset.p));
  $$('#aSide .nav').forEach(n => n.onclick = () => go(n.dataset.p));
  document.addEventListener('click', e => { const b = e.target.closest('.lang-toggle button'); if (b) setLang(b.dataset.lang); });
  initLogin(); initRegister(); go('landing');
  if (window.innerWidth < 1200) toggleNotes(false);
});
