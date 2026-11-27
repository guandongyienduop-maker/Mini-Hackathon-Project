// ======================================================================
// DATA: skills, evidence levels, checklists, courses, opportunities
// ======================================================================

const F = { "Software Development": ["JavaScript", "Python", "APIs", "SQL", "Git", "Testing"], "Data & Analytics": ["Excel", "SQL", "Python", "Dashboards", "Statistics", "Reporting"], "Nursing & Health": ["Patient care", "Triage", "Documentation", "Medication safety", "Community health", "Infection control"], "Engineering": ["CAD drawing", "Site supervision", "Surveying", "Structural design", "Project planning", "Safety standards"], "Teaching": ["Curriculum design", "Classroom management", "Assessment", "Digital tools", "Adult learning", "Mentoring"], "Accounting": ["Bookkeeping", "Payroll", "Tax basics", "Excel", "Auditing", "Financial reporting"] };

const EV = [["None", 0], ["Self-declared", .3], ["Portfolio / referee", .65], ["Assessed", 1]];

const CRED = { docs: ["Documents available", 1], partial: ["Partial / unverified copies", .7], none: ["No documents", .4] };

const CHK = { all: ["Valid refugee ID or permit on hand", "Right to work confirmed with the labour office or a UNHCR partner", "Tax ID or registration obtained, if required"], local: ["Bank or mobile-money account opened using refugee ID", "Employer compliance letter requested", "Contract reviewed with a legal aid clinic"], remote: ["Payment route set up (mobile money, bank or platform wallet)", "Invoice template ready", "Device and connectivity plan for working hours"], fellow: ["Host organisation confirmed eligibility rules", "Stipend payment route set up", "Mentor agreement signed"] };

const MODES = { local: "Local formal job", remote: "Remote contract", fellow: "Fellowship / returnship" };

const C = [
    { t: "Prove Your Skills", sdg: "SDG 4 · 8", m: [
            ["A1", "Why credentials get stuck", "Foreign degrees and certificates are often not recognised automatically, and records may be lost during displacement. Employers then default to “no proof”, even when the skills are real.", ["What is the best way to show ability when documents are missing?", ["Wait until the originals arrive", "Combine a portfolio, referee statements and a competency assessment", "Leave the qualification off your profile"], 1]],
            ["A2", "Credential evaluation and bridging", "A credential evaluation compares your foreign qualification with the local equivalent. If gaps remain, a short bridging or re-certification course can close them without restarting your studies.", ["What does a credential evaluation do?", ["Compares your qualification with its local equivalent", "Replaces your original degree", "Guarantees you a job"], 0]],
            ["A3", "Build a skills portfolio", "A portfolio holds real work samples, projects and references. The strongest evidence is work that an independent expert has reviewed and confirmed.", ["Which evidence is strongest?", ["A self-written skills list", "A friend’s message", "A work sample reviewed by an independent expert"], 2]]
        ] },
    { t: "Work Legally, Get Paid", sdg: "SDG 8 · 10 · 16", m: [
            ["B1", "Right-to-work basics", "Rules on refugee work authorization differ by country. Your first step is always to confirm your own status and what it allows, from official or UNHCR partner sources.", ["What should you do first?", ["Start work and sort it out later", "Confirm your right to work with the labour office or a UNHCR partner", "Ask an employer to decide"], 1]],
            ["B2", "Banking and getting paid", "Many refugees struggle to open accounts. Depending on local rules, mobile money, a refugee-friendly bank account or a platform wallet can all be ways to receive pay.", ["If a bank account is hard to open, what can help?", ["Ask to be paid in cash only", "A permitted mobile-money account or platform wallet", "Skip payment details"], 1]],
            ["B3", "Contracts and compliance", "A written contract should state duties, pay, hours and who handles taxes. Employers also have compliance duties, such as verifying work authorization.", ["What should you do before signing a contract?", ["Have it reviewed by a legal aid clinic or trusted adviser", "Sign quickly to secure the job", "Accept verbal terms"], 0]]
        ] },
    { t: "Local Experience and Networks", sdg: "SDG 8 · 10 · 17", m: [
            ["C1", "The local experience gap", "Many job posts ask for “local experience”. Returnships, fellowships and volunteering with a clear output let you build it quickly and gain referees.", ["What is a returnship?", ["A tourist visa", "A structured placement helping skilled people re-enter professional work", "An unpaid favour with no goals"], 1]],
            ["C2", "Mentors and referrals", "Most hiring happens through referrals. A short, specific request such as “15 minutes to review my CV for data roles” gets better replies than “please help me”.", ["Which mentor request works best?", ["A long life story", "“Please give me a job”", "A short request with one clear goal"], 2]],
            ["C3", "Matching to employer needs", "Read the role requirements, then map each one to a verified skill from your profile. Show proof for the top three requirements first.", ["How should you tailor an application?", ["Map your verified skills to the listed requirements", "Use the same CV everywhere", "List every skill you have"], 0]]
        ] }
];

const OPP = [["Junior Web Developer Returnship", "Software Development", "fellow", ["JavaScript", "APIs", "Git"], "Mentor: senior engineer"], ["Remote Data Analyst (contract)", "Data & Analytics", "remote", ["Excel", "SQL", "Dashboards"], "Mentor: analytics lead"], ["Clinic Nursing Assistant Bridge", "Nursing & Health", "local", ["Patient care", "Documentation", "Infection control"], "Mentor: nurse supervisor"], ["Site Supervisor Fellowship", "Engineering", "fellow", ["Site supervision", "Safety standards", "Project planning"], "Mentor: project engineer"], ["Digital Learning Facilitator", "Teaching", "local", ["Digital tools", "Adult learning", "Curriculum design"], "Mentor: programme manager"], ["Remote Bookkeeper (contract)", "Accounting", "remote", ["Bookkeeping", "Excel", "Payroll"], "Mentor: practising accountant"], ["QA Tester (remote)", "Software Development", "remote", ["Testing", "Git", "Python"], "Mentor: QA lead"], ["Community Health Data Fellowship", "Data & Analytics", "fellow", ["Statistics", "Reporting", "Excel"], "Mentor: M&E specialist"]];

const ALL = C.flatMap(c => c.m);

// ======================================================================
// DATA: languages and translations for the Get Help tab
// ======================================================================

const LG = { en: "English", fr: "Français", ar: "العربية", sw: "Kiswahili", es: "Español" };

const L = { en: ["Get help", "Choose where you are and your biggest problem. You will get first steps and the right lesson to start.", "Where are you now?", "Select country", "Biggest problem", "Start the related lesson", "Official information for", "Asylum, registration and work rules are set by national authorities and change over time. Find official guidance for your country at", "General guidance, not legal advice. Always confirm with official sources or a legal aid provider.", "See opportunities"],
    fr: ["Obtenir de l’aide", "Choisissez où vous êtes et votre plus grand problème. Vous recevrez les premières étapes et la leçon à suivre.", "Où êtes-vous maintenant ?", "Choisir le pays", "Mon plus grand problème", "Commencer la leçon associée", "Informations officielles pour", "Les règles d’asile, d’enregistrement et de travail sont fixées par les autorités nationales et évoluent. Trouvez les informations officielles pour votre pays sur", "Conseils généraux, pas un avis juridique. Vérifiez toujours auprès de sources officielles ou d’un service d’aide juridique.", "Voir les opportunités"],
    ar: ["احصل على المساعدة", "اختر مكان وجودك وأكبر مشكلة لديك. ستحصل على الخطوات الأولى والدرس المناسب للبدء.", "أين أنت الآن؟", "اختر الدولة", "أكبر مشكلة لدي", "ابدأ الدرس المرتبط", "معلومات رسمية عن", "تضع السلطات الوطنية قواعد اللجوء والتسجيل والعمل وهي تتغير مع الوقت. ستجد الإرشادات الرسمية لبلدك على", "إرشادات عامة وليست مشورة قانونية. تأكد دائماً من مصادر رسمية أو جهة مساعدة قانونية.", "شاهد الفرص"],
    sw: ["Pata msaada", "Chagua ulipo sasa na tatizo lako kubwa. Utapata hatua za kwanza na somo sahihi la kuanza.", "Uko wapi sasa?", "Chagua nchi", "Tatizo langu kubwa", "Anza somo linalohusiana", "Taarifa rasmi kuhusu", "Sheria za hifadhi, usajili na kazi huwekwa na mamlaka za kitaifa na hubadilika. Pata mwongozo rasmi wa nchi yako kwenye", "Mwongozo wa jumla, si ushauri wa kisheria. Thibitisha kila mara na vyanzo rasmi au msaada wa kisheria.", "Tazama fursa"],
    es: ["Obtener ayuda", "Elige dónde estás y tu mayor problema. Recibirás los primeros pasos y la lección adecuada para empezar.", "¿Dónde estás ahora?", "Elegir país", "Mi mayor problema", "Empezar la lección relacionada", "Información oficial sobre", "Las normas de asilo, registro y trabajo las fijan las autoridades nacionales y cambian con el tiempo. Encuentra la guía oficial de tu país en", "Orientación general, no asesoría legal. Confirma siempre con fuentes oficiales o un servicio de asistencia jurídica.", "Ver oportunidades"] };

const TRL = { fr: { urgent: ["Urgence : sécurité, abri ou nourriture", ["En cas de danger immédiat, appelez le numéro d’urgence local.", "Contactez le HCR ou la Croix-Rouge / le Croissant-Rouge près de chez vous.", "Demandez à un responsable communautaire ou une ONG de vous accompagner."]], docs: ["Je n’ai pas de papiers ni de diplômes", ["Listez vos études et emplois avec les dates et les personnes pouvant les confirmer.", "Demandez à un service d’évaluation des diplômes ou à une université quelles preuves ils acceptent.", "Créez un portfolio et passez une évaluation de compétences."]], work: ["Je ne sais pas si je peux travailler légalement", ["Vérifiez ce que permet votre statut auprès de l’office du travail ou d’un partenaire du HCR.", "Interrogez une clinique d’aide juridique sur les permis de travail.", "Ne commencez pas à travailler avant d’avoir confirmé votre droit au travail."]], pay: ["Je ne peux pas ouvrir de compte ni être payé", ["Demandez quelles pièces d’identité acceptent les banques et services d’argent mobile.", "Vérifiez si un compte d’argent mobile ou un portefeuille de plateforme autorisé peut recevoir votre paie.", "Gardez les factures et preuves de paiement dès le premier jour."]], net: ["Je ne connais personne ici", ["Rejoignez un groupe dirigé par des réfugiés, un centre communautaire ou une association professionnelle.", "Demandez un court échange avec un mentor avec un objectif précis.", "Postulez à des stages de reprise, bourses ou bénévolat pour obtenir des références locales."]], lang: ["La langue est mon obstacle", ["Cherchez des cours de langue gratuits proposés par des ONG ou les autorités.", "Préparez votre CV et une courte présentation dans la langue locale.", "Utilisez une application de traduction et faites relire vos documents importants."]] },
    ar: { urgent: ["حالة عاجلة: أمان أو مأوى أو غذاء", ["إذا كنت في خطر فوري فاتصل برقم الطوارئ المحلي.", "تواصل مع المفوضية أو الصليب الأحمر / الهلال الأحمر القريب منك.", "اطلب من قائد مجتمعي أو منظمة أن يرافقك إلى الخدمات."]], docs: ["ليس لدي أوراق أو شهادات", ["اكتب دراستك وأعمالك مع التواريخ وأسماء من يؤكدها.", "اسأل جهة تقييم الشهادات أو جامعة عن الإثباتات المقبولة.", "كوّن ملف أعمال وأجرِ تقييماً للكفاءات."]], work: ["لست متأكداً هل يمكنني العمل قانونياً", ["تحقق مما يسمح به وضعك من مكتب العمل أو شريك للمفوضية.", "اسأل عيادة مساعدة قانونية عن تصاريح العمل.", "لا تبدأ العمل قبل تأكيد حقك في العمل."]], pay: ["لا أستطيع فتح حساب مصرفي أو تلقي أجري", ["اسأل عن وثائق الهوية التي تقبلها البنوك ومزودو المال عبر الهاتف.", "اسأل إن كان حساب مال محمول أو محفظة منصة مسموحة تستقبل الأجر.", "احتفظ بالفواتير وإثباتات الدفع من اليوم الأول."]], net: ["لا أعرف أحداً هنا", ["انضم إلى مجموعة يقودها لاجئون أو مركز مجتمعي أو جمعية مهنية.", "اطلب محادثة قصيرة مع مرشد بهدف واحد واضح.", "قدّم على تدريب عودة للعمل أو زمالة أو تطوع لتحصل على مرجعين محليين."]], lang: ["اللغة عائق بالنسبة لي", ["ابحث عن دروس لغة مجانية تقدمها منظمات أو السلطات.", "جهّز سيرتك الذاتية وتعريفاً قصيراً بلغة البلد.", "استخدم تطبيق ترجمة واطلب من متطوع مراجعة الوثائق المهمة."]] },
    sw: { urgent: ["Dharura: usalama, makazi au chakula", ["Ukiwa hatarini sasa, piga namba ya dharura ya eneo lako.", "Wasiliana na UNHCR au Msalaba Mwekundu / Mwezi Mwekundu karibu nawe.", "Mwombe kiongozi wa jamii au shirika akusindikize kwenye huduma."]], docs: ["Sina nyaraka wala vyeti", ["Orodhesha elimu na kazi zako na tarehe, na watu wanaoweza kuthibitisha.", "Uliza huduma ya tathmini ya vyeti au chuo ni ushahidi gani wanakubali.", "Jenga jalada la kazi na ufanye tathmini ya ujuzi."]], work: ["Sina uhakika kama naweza kufanya kazi kisheria", ["Thibitisha hali yako inaruhusu nini kupitia ofisi ya kazi au mshirika wa UNHCR.", "Uliza kituo cha msaada wa kisheria kuhusu vibali vya kazi.", "Usianze kazi hadi haki yako ya kufanya kazi ithibitishwe."]], pay: ["Siwezi kufungua akaunti ya benki wala kulipwa", ["Uliza vitambulisho gani benki na huduma za pesa kwa simu zinakubali.", "Uliza kama akaunti ya pesa kwa simu au pochi ya jukwaa inayoruhusiwa inaweza kupokea malipo.", "Hifadhi ankara na ushahidi wa malipo tangu siku ya kwanza."]], net: ["Simjui mtu hapa", ["Jiunge na kikundi kinachoongozwa na wakimbizi, kituo cha jamii au chama cha kitaaluma.", "Omba mazungumzo mafupi na mshauri yenye lengo moja wazi.", "Omba mafunzo ya kurejea kazini, ufadhili au kujitolea ili upate wadhamini wa hapa."]], lang: ["Lugha ni kikwazo changu", ["Tafuta madarasa ya lugha ya bure ya mashirika au mamlaka.", "Andaa wasifu na utambulisho mfupi kwa lugha ya hapa.", "Tumia programu ya tafsiri na mwombe mtu aangalie nyaraka muhimu."]] },
    es: { urgent: ["Urgente: seguridad, refugio o comida", ["Si estás en peligro inmediato, llama al número de emergencias local.", "Contacta a ACNUR o a la Cruz Roja / Media Luna Roja cercana.", "Pide a un líder comunitario o una ONG que te acompañe a los servicios."]], docs: ["No tengo documentos ni títulos", ["Enumera tus estudios y empleos con fechas y quién puede confirmarlos.", "Pregunta a un servicio de evaluación de títulos o a una universidad qué pruebas aceptan.", "Crea un portafolio y haz una evaluación de competencias."]], work: ["No sé si puedo trabajar legalmente", ["Confirma qué permite tu estatus en la oficina laboral o con un socio de ACNUR.", "Consulta a una clínica jurídica sobre permisos de trabajo.", "No empieces a trabajar hasta confirmar tu derecho a trabajar."]], pay: ["No puedo abrir una cuenta ni cobrar", ["Pregunta qué documentos de identidad aceptan bancos y servicios de dinero móvil.", "Consulta si una cuenta de dinero móvil o billetera de plataforma permitida puede recibir pagos.", "Guarda facturas y comprobantes de pago desde el primer día."]], net: ["No conozco a nadie aquí", ["Únete a un grupo liderado por refugiados, un centro comunitario o una asociación profesional.", "Pide una charla corta con un mentor con un objetivo claro.", "Postula a retornos laborales, becas o voluntariado para obtener referencias locales."]], lang: ["El idioma es mi barrera", ["Busca clases de idioma gratuitas de ONG o autoridades.", "Prepara tu CV y una breve presentación en el idioma local.", "Usa una app de traducción y pide a un voluntario que revise documentos clave."]] } };

// ======================================================================
// STATE: default values, loading and saving progress in the browser
// ======================================================================

const D = { name: "", field: "Software Development", years: 3, cred: "partial", ev: {}, mode: "remote", checks: {}, saved: {}, done: {}, tab: 0, open: null, fb: null };

// Accounts live in this browser only (see the ACCOUNTS section)
const USERS_KEY = "rd_users";
const SESSION_KEY = "rd_session";
const dataKey = (email) => email ? "rd_data_" + email : "pb2";
const fresh = () => Object.assign({}, D, { ev: {}, checks: {}, saved: {}, done: {} });

let S = fresh();

// Load saved progress: the signed-in person's data, or guest data
try {
    const u = localStorage.getItem(SESSION_KEY);
    const r = localStorage.getItem(dataKey(u));
    if (r) S = Object.assign(fresh(), JSON.parse(r));
    S.user = u || null;
} catch (e) { }

function save() {
    try { localStorage.setItem(dataKey(S.user), JSON.stringify(S)); } catch (e) { }
}

// ======================================================================
// HELPERS: scores and calculations
// ======================================================================

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const learn = () => Math.round(ALL.filter(m => S.done[m[0]]).length / ALL.length * 100);

function ver() { const sk = F[S.field]; return Math.round(sk.reduce((a, k) => a + EV[S.ev[S.field + k] || 0][1], 0) / sk.length * 100 * (0.6 + 0.4 * CRED[S.cred][1])); }

const items = () => CHK.all.concat(CHK[S.mode]);

const acc = () => Math.round(items().filter(x => S.checks[S.mode + x]).length / items().length * 100);

const net = () => Math.min(100, Object.keys(S.saved).filter(k => S.saved[k]).length * 50);

const ready = () => Math.round(.3 * learn() + .3 * ver() + .25 * acc() + .15 * net());

function matches() { return OPP.map(o => { const have = o[1] === S.field ? o[3].filter(k => (S.ev[o[1] + k] || 0) >= 1).length : 0; return { o, m: o[1] === S.field ? Math.round(have / o[3].length * 70) + (o[2] === S.mode ? 30 : 10) : 0 }; }).sort((a, b) => b.m - a.m); }

const TABS = ["Dashboard", "Courses", "My Profile", "Opportunities", "Certificate", "Get Help", "The Idea", "Partner View", "Account"];

// ======================================================================
// ACTIONS: things the buttons and inputs do
// ======================================================================

function go(i) { S.tab = i; S.open = null; S.fb = null; save(); draw(); window.scrollTo(0, 0); }

function pick(k, v) { S[k] = v; save(); draw(); }

function setEv(k, v) { S.ev[S.field + k] = v; save(); draw(); }

function chk(k) { S.checks[k] = !S.checks[k]; save(); draw(); }

function sv(k) { S.saved[k] = !S.saved[k]; save(); draw(); }

function openM(id) { S.open = id; S.fb = null; S.tab = 1; save(); draw(); window.scrollTo(0, 0); }

function ans(id, i) { const m = ALL.find(x => x[0] === id); const ok = m[3][2] === i; S.fb = { id, i, ok }; if (ok)
    S.done[id] = true; save(); draw(); }

function vf(k) { if (!(S.pn || "").trim()) {
    S.vw = 1;
    draw();
    return;
} S.vby = S.vby || {}; S.vby[S.field + k] = S.pn.trim(); S.ev[S.field + k] = 3; save(); draw(); }

function next() { const m = ALL.find(x => !S.done[x[0]]); return m ? m[0] : null; }

// ======================================================================
// SHARED VIEW PIECES
// ======================================================================

function meter() { return `<div class="card"><div class="score"><div><b>${learn()}%</b><br><span class="mut">Course progress</span></div><div><b>${ver()}%</b><br><span class="mut">Skills verified</span></div><div><b>${acc()}%</b><br><span class="mut">Access ready</span></div><div><b>${ready()}%</b><br><span class="mut">Overall readiness</span></div></div><div class="bar" style="margin-top:12px"><i style="width:${ready()}%"></i></div></div>`; }

function lesson() {
    const m = ALL.find(x => x[0] === S.open), q = m[3];
    return `<button class="btn ghost" onclick="S.open=null;S.fb=null;draw()">← All courses</button><div class="card"><span class="tag">Module ${m[0]}</span><h2>${m[1]}</h2><p>${m[2]}</p></div><div class="card"><h3>Check your understanding</h3><p>${q[0]}</p>${q[1].map((o, i) => { const f = S.fb && S.fb.id === m[0] && S.fb.i === i; const cls = f ? (S.fb.ok ? "ok" : "bad") : (S.done[m[0]] && i === q[2] ? "ok" : ""); return `<button class="opt ${cls}" onclick="ans('${m[0]}',${i})">${o}</button>`; }).join("")}${S.fb && S.fb.id === m[0] ? `<p class="fb ${S.fb.ok ? "ok" : "bad"}">${S.fb.ok ? "Correct! Module complete." : "Not quite. Re-read the lesson and try again."}</p>` : ""}${S.done[m[0]] ? `<button class="btn" style="margin-top:10px" onclick="${next() ? `openM('${next()}')` : "go(4)"}">${next() ? "Next lesson →" : "Get my certificate →"}</button>` : ""}</div>`;
}

// ======================================================================
// ACCOUNTS: register, log in, log out (this browser only)
// ======================================================================

let AM = "register";                                   // which form is showing
const AF = { name: "", email: "", pw: "", pw2: "" };   // form values (never saved)
let AMSG = { t: "", ok: false };                       // message under the form

const getUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch (e) { return {}; } };
const putUsers = (u) => { try { localStorage.setItem(USERS_KEY, JSON.stringify(u)); return true; } catch (e) { return false; } };
const hex = (bytes) => Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
const canHash = () => !!(window.crypto && crypto.subtle);

async function hashPw(pw, salt) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pw));
    return hex(new Uint8Array(digest));
}
function msg(t, ok) { AMSG = { t, ok: !!ok }; draw(); }
function switchForm(m) { AM = m; AMSG = { t: "", ok: false }; draw(); }

async function registerUser() {
    const name = AF.name.trim(), email = AF.email.trim().toLowerCase();
    if (!name) return msg("Please enter your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return msg("Please enter a valid email address.");
    if (AF.pw.length < 8) return msg("Use a password with at least 8 characters.");
    if (AF.pw !== AF.pw2) return msg("The two passwords do not match.");
    if (!canHash()) return msg("This browser cannot create accounts here. Please try a current browser.");
    const users = getUsers();
    if (users[email]) return msg("This email is already registered. Please log in.");
    const salt = hex(crypto.getRandomValues(new Uint8Array(12)));
    users[email] = { name, salt, hash: await hashPw(AF.pw, salt) };
    if (!putUsers(users)) return msg("Could not save the account in this browser.");
    S.user = email;                 // progress made as a guest moves into the new account
    S.name = S.name || name;
    try { localStorage.setItem(SESSION_KEY, email); } catch (e) { }
    save();
    AF.pw = AF.pw2 = "";
    AMSG = { t: "", ok: false };
    S.tab = 0;
    draw();
}

async function loginUser() {
    const email = AF.email.trim().toLowerCase();
    const u = getUsers()[email];
    const bad = "Email or password is not correct.";
    if (!u || !canHash()) return msg(bad);
    if (await hashPw(AF.pw, u.salt) !== u.hash) return msg(bad);
    save();                          // keep any guest progress where it was
    let data = fresh();
    try { const r = localStorage.getItem(dataKey(email)); if (r) data = Object.assign(fresh(), JSON.parse(r)); } catch (e) { }
    S = data;
    S.user = email;
    S.name = S.name || u.name;
    S.tab = 0;
    try { localStorage.setItem(SESSION_KEY, email); } catch (e) { }
    AF.pw = "";
    AMSG = { t: "", ok: false };
    draw();
}

function logoutUser() {
    save();
    try { localStorage.removeItem(SESSION_KEY); } catch (e) { }
    S = fresh();                     // the next person starts clean
    S.user = null;
    S.tab = 8;
    AM = "login";
    AF.pw = AF.pw2 = "";
    AMSG = { t: "You have been logged out.", ok: true };
    draw();
    window.scrollTo(0, 0);
}

function deleteAccount() {
    if (!confirm("Delete this account and all its saved progress from this browser?")) return;
    const users = getUsers();
    delete users[S.user];
    putUsers(users);
    try { localStorage.removeItem(dataKey(S.user)); localStorage.removeItem(SESSION_KEY); } catch (e) { }
    S = fresh();
    S.user = null;
    S.tab = 8;
    AM = "register";
    AMSG = { t: "Your account was deleted from this browser.", ok: true };
    draw();
}

// ======================================================================
// SCREENS: one function for each tab
// ======================================================================

function renderDashboard() {
    let h = "";
    h = meter() + `<div class="card"><h2>Welcome${S.name ? ", " + esc(S.name) : ""}</h2><p class="mut">Three short courses build the knowledge, then your profile and the opportunities tab turn it into action.</p><button class="btn ghost" style="margin-bottom:8px" onclick="go(5)">Get help now</button> <button class="btn" onclick="${next() ? `openM('${next()}')` : "go(4)"}">${learn() === 0 ? "Start learning" : next() ? "Continue learning" : "View certificate"}</button></div>` + C.map(c => { const d = c.m.filter(m => S.done[m[0]]).length; return `<div class="card"><div class="row f"><h3>${c.t}</h3><span class="tag">${c.sdg}</span></div><div class="bar"><i style="width:${d / c.m.length * 100}%"></i></div><p class="mut">${d} of ${c.m.length} modules complete</p></div>`; }).join("");
    return h;
}

function renderCourses() {
    let h = "";
    h = S.open ? lesson() : `<div class="card"><h2>Courses</h2><p class="mut">Read each short lesson and answer the question to complete the module.</p></div>` + C.map(c => `<div class="card"><div class="row f"><h3>${c.t}</h3><span class="tag">${c.sdg}</span></div>${c.m.map(m => `<div class="row"><span>${m[1]} ${S.done[m[0]] ? '<span class="done">✓</span>' : ""}</span><button class="btn ghost" onclick="openM('${m[0]}')">${S.done[m[0]] ? "Review" : "Open"}</button></div>`).join("")}</div>`).join("");
    return h;
}

function renderProfile() {
    let h = "";
    h = meter() + `<div class="card"><h2>Skills and credentials</h2><label>Your name</label><input type="text" value="${esc(S.name)}" oninput="S.name=this.value;save()" placeholder="Full name"><label>Professional field</label><select onchange="pick('field',this.value)">${Object.keys(F).map(f => `<option ${f === S.field ? "selected" : ""}>${f}</option>`).join("")}</select><label>Years of experience</label><input type="number" min="0" max="40" value="${S.years}" oninput="S.years=+this.value;save()"><label>Credential documents</label><div class="seg">${Object.entries(CRED).map(([k, v]) => `<button class="${S.cred === k ? "on" : ""}" onclick="pick('cred','${k}')">${v[0]}</button>`).join("")}</div></div><div class="card"><h3>Evidence for each skill</h3>${F[S.field].map(k => `<div class="row"><span>${k}</span><div class="seg">${EV.map((e, i) => `<button class="${(S.ev[S.field + k] || 0) === i ? "on" : ""}" onclick="setEv('${k}',${i})">${e[0]}</button>`).join("")}</div></div>`).join("")}</div><div class="card"><h2>Work-readiness checklist</h2><div class="seg">${Object.entries(MODES).map(([k, v]) => `<button class="${S.mode === k ? "on" : ""}" onclick="pick('mode','${k}')">${v}</button>`).join("")}</div>${items().map(x => `<label class="chk"><input type="checkbox" ${S.checks[S.mode + x] ? "checked" : ""} onchange="chk('${S.mode + x}')"><span>${x}</span></label>`).join("")}</div><p class="note">General guidance only. Rules differ by country, so confirm with the local labour authority, UNHCR or a legal aid partner.</p>`;
    return h;
}

function renderOpportunities() {
    let h = "";
    h = `<div class="card"><h2>Opportunities</h2><p class="mut">Sample roles ranked by your skill evidence and preferred work mode. Request an intro to save one.</p></div>` + matches().map(({ o, m }) => `<div class="card"><div class="row f"><b>${o[0]}</b><span class="tag">${m}% match</span></div><p class="mut">${MODES[o[2]]} · ${o[1]} · ${o[4]}</p><p>${o[3].map(s => `<span class="tag">${s}</span>`).join("")}</p><button class="btn ${S.saved[o[0]] ? "" : "ghost"}" onclick="sv('${o[0]}')">${S.saved[o[0]] ? "Intro requested ✓" : "Request intro"}</button></div>`).join("") + `<p class="mut">Opportunities are illustrative sample data for this prototype.</p>`;
    return h;
}

function renderCertificate() {
    let h = "";
    const sk = F[S.field].filter(k => S.ev[S.field + k]);
    h = (learn() === 100 ? `<div class="card cert"><p class="mut">Refugee Dream</p><h2>Certificate of Completion</h2><p>This certifies that</p><h3 style="font-size:1.4rem">${esc(S.name || "Your name")}</h3><p>completed all three pathway courses: Prove Your Skills, Work Legally and Get Paid, and Local Experience and Networks.</p></div>` : `<div class="card"><h2>Certificate locked</h2><p class="mut">Complete all 9 modules to unlock it. You are at ${learn()}%.</p></div>`) + `<div class="card"><h2>Pathway Passport</h2><p><b>${esc(S.name || "Your name")}</b> · ${S.field} · ${S.years} yrs</p><p class="mut">Credentials: ${CRED[S.cred][0]} · Preferred work: ${MODES[S.mode]}</p><p>${sk.length ? sk.map(k => `<span class="tag">${k}: ${EV[S.ev[S.field + k]][0]}${S.vby && S.vby[S.field + k] ? " · ✓ " + esc(S.vby[S.field + k]) : ""}</span>`).join("") : '<span class="mut">Add skill evidence in My Profile.</span>'}</p><p><b>Readiness ${ready()}%</b></p></div><div class="card noprint"><p>One profile and one learning record can be shared with employers, assessors and legal partners, so each cohort reuses the same pathway with little manual work.</p><br><button class="btn" onclick="window.print()">Print or save as PDF</button> <button class="btn ghost" onclick="if(confirm('Clear all your data?')){S=Object.assign(fresh(),{user:S.user});save();draw()}">Reset</button></div>`;
    return h;
}

function renderGetHelp() {
    let h = "";
    const HB = { urgent: ["Urgent safety, shelter or food", ["If you are in immediate danger, call your local emergency number.", "Contact UNHCR or a Red Cross / Red Crescent office near you for emergency support.", "Ask a trusted community leader or NGO to go with you to services."]], docs: ["I have no papers or credentials", ["List your education and jobs with dates, and note anyone who can confirm them.", "Ask a credential evaluation service or university what proof they accept.", "Build a portfolio and take a competency assessment to show real ability."]], work: ["I am not sure I can work legally", ["Check what your status allows with the labour office or a UNHCR partner.", "Ask a legal aid clinic about work permits and employer duties.", "Do not start work until your right to work is confirmed."]], pay: ["I cannot open a bank account or get paid", ["Ask which ID documents banks and mobile-money providers accept for refugees.", "Ask if a permitted mobile-money account or platform wallet can receive pay.", "Keep records of invoices and payments from day one."]], net: ["I do not know anyone locally", ["Join a refugee-led group, community centre or professional association.", "Ask for a short mentor chat with one clear goal.", "Apply for returnships, fellowships or volunteer roles to gain local referees."]], lang: ["Language is my barrier", ["Look for free language classes run by NGOs or local authorities.", "Prepare your CV and a short self-introduction in the local language.", "Use a translation app for forms, and ask a volunteer to check key documents."]] };
    const CT = ["Kenya", "Uganda", "Ethiopia", "Jordan", "Lebanon", "Türkiye", "Germany", "Colombia", "Bangladesh", "Another country"];
    const M = { docs: "openM('A1')", work: "openM('B1')", pay: "openM('B2')", net: "go(3)" };
    const lg = S.lg || "en", l = L[lg], b = (TRL[lg] && TRL[lg][S.hb]) || HB[S.hb];
    h = `<div class="card"><div class="seg" style="margin-bottom:10px">${Object.entries(LG).map(([k, v]) => `<button class="${lg === k ? "on" : ""}" onclick="pick('lg','${k}')">${v}</button>`).join("")}</div><h2>${l[0]}</h2><p class="mut">${l[1]}</p><label>${l[2]}</label><select onchange="pick('hc',this.value)"><option value="">${l[3]}</option>${CT.map(c => `<option ${c === S.hc ? "selected" : ""}>${c}</option>`).join("")}</select><label>${l[4]}</label><div class="seg">${Object.entries(HB).map(([k, v]) => `<button class="${S.hb === k ? "on" : ""}" onclick="pick('hb','${k}')">${(TRL[lg] && TRL[lg][k] || v)[0]}</button>`).join("")}</div></div>` + (b ? `<div class="card"><h2>${b[0]}</h2><ol>${b[1].map(x => `<li>${x}</li>`).join("")}</ol>${M[S.hb] ? `<button class="btn" onclick="${M[S.hb]}">${S.hb === "net" ? l[9] : l[5]} →</button>` : ""}</div>` : "") + (S.hc ? `<div class="card"><h3>${l[6]} ${S.hc}</h3><p>${l[7]} <a href="https://help.unhcr.org" target="_blank" rel="noopener">help.unhcr.org</a>.</p></div>` : "") + `<p class="note">${l[8]}</p>`;
    return h;
}

function renderIdea() {
    let h = "";
    h = `<div class="card"><h2>One idea: the Pathway Passport</h2><p>Every refugee barrier comes from one root cause: <b>lost proof</b>. Identity papers, diplomas, work history and trust are left behind, so systems treat a capable person as a stranger. The Pathway Passport is a portable record the refugee owns and rebuilds step by step, so any employer, school, bank or aid partner can see what has been verified.</p><p class="mut">Many refugees arrive with degrees, trades and years of experience, yet end up unemployed or in low-skill work. This “brain waste” costs families income and communities talent.</p></div><div class="card"><h3>How one Passport answers every barrier</h3><ul><li><b>Credentials and skills proof:</b> evidence levels for each skill, bridging steps and the Prove Your Skills course (SDG 4, 8).</li><li><b>Legal and financial access:</b> a work-readiness checklist, the Work Legally course and the Get Help guide in five languages (SDG 8, 10, 16).</li><li><b>Local experience and networks:</b> opportunity matching, mentor intros and the networks course (SDG 8, 10, 17).</li><li><b>Urgent needs and language:</b> Get Help gives first steps in five languages, the first stop for anyone in need.</li></ul></div><div class="card"><h3>Who it serves</h3><p>Skilled refugees and displaced people in any host country, plus the employers, assessors and NGOs who support them.</p></div><div class="card"><h3>Why it can scale</h3><p>The same learning path, profile and checklist work for every cohort. New countries, languages and partner opportunities are added as content, not code.</p></div><div class="card"><h3>Prototype status</h3><p>Opportunities are sample data, advice is general, and no personal data leaves the device. Next steps: partner verification, real listings and country-specific rules.</p></div>`;
    return h;
}

function renderPartner() {
    let h = "";
    const sk = F[S.field].filter(k => S.ev[S.field + k]);
    h = `<div class="card"><h2>Partner view</h2><p class="mut">For employers, assessors and NGOs. Review the candidate’s claimed skills and confirm what you have verified. Confirmed skills move to “Assessed” on the Pathway Passport.</p><p><b>${esc(S.name || "Candidate")}</b> · ${S.field}</p><label>Your name and organisation</label><input type="text" value="${esc(S.pn || "")}" oninput="S.pn=this.value;save()" placeholder="e.g. A. Otieno, Example Tech Ltd">${S.vw && !(S.pn || "").trim() ? '<p class="fb bad">Enter your name and organisation first.</p>' : ""}</div>` + (sk.length ? sk.map(k => `<div class="card"><div class="row f"><span><b>${k}</b><br><span class="mut">Claimed: ${EV[S.ev[S.field + k]][0]}</span></span>${S.vby && S.vby[S.field + k] ? `<span class="done">✓ ${esc(S.vby[S.field + k])}</span>` : `<button class="btn" onclick="vf('${k}')">Confirm skill</button>`}</div></div>`).join("") : `<div class="card"><p class="mut">No skills to review yet. The candidate adds skill evidence in My Profile.</p></div>`) + `<p class="note">Prototype: confirmation is simulated on this device. A real version would sign each confirmation so anyone can check it.</p>`;
    return h;
}

function renderAccount() {
    if (S.user) {
        const u = getUsers()[S.user] || {};
        return meter() + `<div class="card"><h2>Your account</h2><p><b>${esc(u.name || S.name || "")}</b></p><p class="mut">${esc(S.user)}</p><p class="mut">Your progress is saved to this account on this device.</p><div style="margin-top:12px"><button class="btn" onclick="logoutUser()">Log out</button> <button class="btn ghost" onclick="deleteAccount()">Delete my account</button></div></div>`;
    }
    const reg = AM === "register";
    return `<div class="card"><h2>${reg ? "Create your account" : "Log in"}</h2>
<div class="seg" style="margin-bottom:8px"><button class="${reg ? "on" : ""}" onclick="switchForm('register')">Register</button><button class="${reg ? "" : "on"}" onclick="switchForm('login')">Log in</button></div>
${reg ? `<label>Your name</label><input type="text" autocomplete="name" value="${esc(AF.name)}" oninput="AF.name=this.value">` : ""}
<label>Email</label><input type="email" autocomplete="email" value="${esc(AF.email)}" oninput="AF.email=this.value">
<label>Password${reg ? " (at least 8 characters)" : ""}</label><input type="password" autocomplete="${reg ? "new-password" : "current-password"}" value="${esc(AF.pw)}" oninput="AF.pw=this.value">
${reg ? `<label>Repeat password</label><input type="password" autocomplete="new-password" value="${esc(AF.pw2)}" oninput="AF.pw2=this.value">` : ""}
${AMSG.t ? `<p class="fb ${AMSG.ok ? "ok" : "bad"}">${AMSG.t}</p>` : ""}
<div style="margin-top:12px"><button class="btn" onclick="${reg ? "registerUser()" : "loginUser()"}">${reg ? "Register" : "Log in"}</button></div></div>
<p class="mut">You can also use the app as a guest, without an account.</p>
<p class="note">Prototype: accounts are saved only in this browser and are not sent anywhere. Do not reuse a password from another service. Anyone who uses this same browser could delete your saved data.</p>`;
}

// ======================================================================
// DRAW: builds the menu, then shows the selected tab
// ======================================================================

const VIEWS = [renderDashboard, renderCourses, renderProfile, renderOpportunities, renderCertificate, renderGetHelp, renderIdea, renderPartner, renderAccount];

function draw() {
    document.getElementById("nav").innerHTML = TABS.map((t, i) => `<button class="${S.tab === i ? "on" : ""}" onclick="go(${i})">${i === 8 && !S.user ? "Register / Login" : t}</button>`).join("");
    const who = S.user ? ((getUsers()[S.user] || {}).name || S.user) : "";
    document.getElementById("userbar").innerHTML = S.user
        ? `Signed in as <b>${esc(who)}</b> <button class="btn ghost" onclick="logoutUser()">Log out</button>`
        : `Guest <button class="btn ghost" onclick="go(8)">Register / Log in</button>`;
    const app = document.getElementById("app");
    app.dir = (S.tab === 5 && S.lg === "ar") ? "rtl" : "ltr";
    app.innerHTML = VIEWS[S.tab]();
}

// START
draw();