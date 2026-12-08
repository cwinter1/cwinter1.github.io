/* BLS Study: "מבחן חלק ב" tab. Lessons 22-29, exam 13.12.2026.
   Content comes only from course slides: chapter 4 question bank already in the page,
   plus questions below from slides 2-1, 3-2 and 3-5. */
(function () {
  'use strict';
  var EXAM = '2026-12-13';
  var LS = 'bls-partb';
  var tabs = document.querySelector('.tabs');
  var simSection = document.getElementById('view-sim');
  if (!tabs || !simSection) return;

  /* ---------- extra questions: first option is the correct one, order is shuffled on screen ---------- */
  function mk(prefix, list) {
    return list.map(function (x, i) { return { id: 'pb-' + prefix + i, q: x[0], o: x.slice(1, 5), a: 0, e: x[5] }; });
  }
  var EXTRA = [
    { id: 'tamp', title: 'טמפונדה לבבית', src: 'מצגת 3-5', qs: mk('t', [
      ['מהי טמפונדה לבבית?', 'דם או נוזל בין קרומי הלב', 'אוויר או דם בין קרומי הריאה', 'חסימה פתאומית של עורק כלילי', 'קרע בדופן אבי העורקים בחזה', 'דם או נוזל בין קרומי הלב מונעים מהלב להתמלא.'],
      ['איזו כמות דם או נוזל כבר מפריעה לפעולת הלב לפי המצגת?', '200-300 סמ״ק', '20-30 סמ״ק', '1000-1500 סמ״ק', '2000 סמ״ק לפחות', 'לפי מצגת 3-5: הצטברות של 200-300 סמ״ק.'],
      ['מה נפגע ראשון בפעולת הלב בטמפונדה?', 'מילוי הלב בדם (דיאסטולה)', 'ההולכה החשמלית מקשר SA', 'סגירת המסתמים בין המדורים', 'כיווץ שריר הלב (סיסטולה)', 'פחות דם נכנס ללב ולכן פחות דם יוצא לגוף.'],
      ['פצוע עם פגיעה במרכז החזה. אילו ממצאים מתאימים לטמפונדה?', 'ורידי צוואר גדושים ולחץ דם יורד', 'ורידי צוואר שטוחים ולחץ דם יורד', 'ורידי צוואר גדושים ולחץ דם עולה', 'ורידי צוואר שטוחים ודופק איטי מאוד', 'גודש בוורידי הצוואר יחד עם ירידת לחץ דם וסימני הלם.'],
      ['מה הטיפול בחשד לטמפונדה?', 'חמצן, פינוי מהיר וחבירה לנט״ן', 'ייצוב מלא בשטח ורק אז פינוי', 'חבישה לוחצת על החזה ופינוי רגיל', 'עירוי נוזלים בשטח לפני כל פינוי', 'תמיכה בנתיב אוויר תוך התייחסות לעמ״שצ, חמצן, סיוע נשימתי לפי הצורך, ופינוי מהיר.'],
      ['מתי שוקלים עירוי בטמפונדה?', 'רק אם אינו מעכב פינוי', 'תמיד, עוד לפני הפינוי', 'רק כשאין אפשרות לתת חמצן', 'רק אחרי שהדופק נעלם', 'מצגת 3-5: לשקול החדרת עירוי אם הדבר אינו מעכב פינוי.']
    ]) },
    { id: 'anam', title: 'אנמנזה וציר חולה', src: 'מצגת 2-1', qs: mk('a', [
      ['מהי סטורציה תקינה לפי המצגת?', 'לפחות 94%', 'לפחות 80%', 'לפחות 88%', 'רק 100%', 'סטורציה תקינה היא לפחות 94%.'],
      ['באיזה מצב מד הסטורציה עלול להראות ערך תקין למרות היפוקסיה קשה?', 'הרעלת CO', 'אסטמה', 'היפוגליקמיה', 'עילפון', 'בהרעלת CO המכשיר נותן קריאה תקינה.'],
      ['למי נותנים סיוע נשימתי עם מפוח (אמבו)?', 'מחוסר הכרה שנושם 5 בדקה', 'מטופל בהכרה שנושם 22 בדקה', 'מטופל בהכרה עם סטורציה 93%', 'מטופל בהכרה עם כאב לוחץ בחזה', 'אמבו ניתן למחוסר הכרה: פחות מ-6 נשימות, או ברדיפנאה/טכיפנאה עם סימני כשל נשימתי.'],
      ['אין סטטוסקופ. מה אפשר למדוד בעזרת הדופק הרדיאלי?', 'לחץ דם סיסטולי בלבד', 'לחץ דם דיאסטולי בלבד', 'את שניהם', 'סטורציה', 'הנקודה שבה הדופק חוזר היא הלחץ הסיסטולי.'],
      ['עור קריר, לח ודביק מעיד על:', 'הלם', 'חום זיהומי', 'צהבת', 'התייבשות קשה עם עור יבש', 'עור קריר ובוטה בלחות (דיאפורטי) הוא אינדיקציה להלם.'],
      ['מה בודקים בשלב D?', 'הכרה, אישונים, תחושה וסוכר', 'לחץ דם, דופק, עור ומילוי קפילרי', 'קולות נשימה, קצב וסטורציה', 'הפשטה, חיפוש פציעות וצמידים', 'D הוא הערכה נוירולוגית.'],
      ['כל כמה זמן חוזרים על הבדיקות עד שמגיע צוות הפינוי?', 'כל 5-10 דקות', 'כל 20-30 דקות', 'רק כשהמצב משתנה', 'פעם אחת לפני הפינוי', 'לחזור על הבדיקות כל 5-10 דקות לפחות.'],
      ['מה הדבר הראשון בגישה לחולה?', 'בטיחות וסקירת הזירה', 'בדיקת הכרה ונשימה', 'לקיחת אנמנזה מהמשפחה', 'מתן חמצן בריכוז גבוה', 'בטיחות לפני הכול: לעצור, לסקור, לוודא שאין סכנות.'],
      ['איזו מהבאות היא מלכודת באנמנזה?', 'קיבעון לסיבת ההזנקה', 'שאלות פתוחות', 'ישיבה בגובה העיניים', 'הקשבה עד הסוף', 'קיבעון לסיבת ההזנקה ופזיזות באבחנה הן מלכודות.']
    ]) },
    { id: 'trauma', title: 'גישה לפצוע (תרגולי טראומה)', src: 'מצגת 3-2', qs: mk('r', [
      ['מה הטיפול הראשון בפצוע עם דימום פורץ?', 'עצירת הדימום', 'פתיחת נתיב אוויר', 'מדידת לחץ דם', 'הנחת צווארון', 'בסכמת XABCDE עצירת דימום מאסיבי (X) קודמת לכול.'],
      ['למי אין להניח צווארון?', 'לפצוע שזקוק להנשמות', 'לפצוע בהכרה מלאה', 'לפצוע מתאונת דרכים', 'לפצוע עם חבלה קהה בצוואר', 'מצגת 3-2: אין להניח צווארון לפצוע הזקוק לניהול נתיב אוויר או להנשמות.'],
      ['מתי שוקלים סיוע נשימתי לפצוע מחוסר הכרה שנושם?', 'מתחת ל-10 או מעל 20 בדקה', 'מתחת ל-6 או מעל 40 בדקה', 'מתחת ל-12 או מעל 16 בדקה', 'רק כשהנשימה נפסקת לגמרי', 'בטראומה: מתחת ל-10 או מעל 20 בדקה.'],
      ['מתי פותחים עירוי בפצוע דחוף לפינוי?', 'בדרך לבית החולים', 'בזירה, לפני ההעמסה', 'בתחילת הסבב הראשוני', 'לא פותחים בשום מקרה', 'כל טיפול מעבר לסבב הראשוני נעשה בדרך, גם עירוי.'],
      ['איזה פצוע דחוף לפינוי גם אם מצבו נראה טוב?', 'מעורב בתאונה עם הרוג', 'מעורב בתאונה עם נזק לרכב', 'מי שנפל מגובה של מדרגה אחת', 'מי שנקע את הקרסול בריצה', 'קינמטיקה קשה, או פצוע קשה או הרוג באותה תאונה.'],
      ['מה מייצגות D ו-E בסבב השניוני?', 'Dressing ו-Evacuation', 'Disability ו-Exposure', 'Drugs ו-Electrocardiogram', 'Defibrillation ו-Epinephrine', 'בסבב השניוני D ו-E משנות משמעות.']
    ]) }
  ];

  var LESSONS = [
    ['22', 'דלקת ריאות, תסחיף ריאתי, הפרעות קצב, אנוריזמה, טמפונדה', 'x4-ig42a', 'חסר: דלקת ריאות ותסחיף ריאתי'],
    ['23', 'מצבי חירום בטניים, מחלות זיהומיות, החולה המיוחד', 'x4-ig43a'],
    ['24', 'תרגולי ציר חולה'],
    ['25', 'תיעוד רפואי, תרגולי ציר חולה', 'x4-ig48a'],
    ['26', 'תאונות צלילה, תרגולי טראומה', null, 'חסר: תאונות צלילה'],
    ['27', 'הסמכה להחדרת עירוי', 'x4-ig47a'],
    ['28', 'תרגולי טראומה'],
    ['29', 'מבחן חלק ב: עיוני + מעשי (טראומה ואנמנזה)']
  ];

  var CHECKS = {
    patient: { title: 'מעשי: ציר חולה (אנמנזה)', src: 'מצגת 2-1', items: [
      'בטיחות: עצור, סקור את הזירה, התמגנות', 'דיווח למוקד וקריאה לסיוע', 'רושם כללי: סביבה, הכרה, צבע עור, תנוחה, קולות נשימה',
      'להציג את עצמך ולבקש רשות', 'מה קרה? למה קראת לנו?', 'A: נתיב אוויר (גוף זר, נפיחות, כוויה)', 'B: קצב, עומק, סדירות, סטורציה, חמצן לפי הצורך',
      'C: דופק, לחץ דם, עור, מילוי קפילרי', 'שאלות כאב: מתי התחיל, איפה, אופי, הקרנה, עוצמה 1-10, מה מקל ומה מחמיר',
      'מחלות רקע, תרופות, רגישויות, אירוע דומה בעבר', 'D: AVPU, אישונים, כוח גס, סוכר', 'E: הפשטה לפי הצורך, צמידים רפואיים, שמירה על צניעות',
      'החלטה טיפולית ושיקולי פינוי', 'בדיקות חוזרות כל 5-10 דקות', 'מסירה לצוות הבא' ] },
    trauma: { title: 'מעשי: טראומה', src: 'מצגת 3-2', items: [
      'בטיחות: האם המקום בטוח לי ולנפגע?', 'קינמטיקה, מיקום הנפגע, עוברי אורח', 'X: עצירת דימום מאסיבי (חוסם עורקים, לחץ ישיר, פקינג)',
      'A: נתיב אוויר וייצוב עמוד שדרה צווארי', 'B: נושם? קצב ועומק, חשיפת חזה, חבישת חזה בפגיעה חודרת, חמצן', 'C: דופק רדיאלי, עור, מילוי קפילרי, חשד לדימום פנימי (בטן, אגן, ירך)',
      'D: AVPU, תנועה ותחושה בגפיים, אישונים', 'E: חשיפה מלאה, בדיקת הגב, מניעת היפותרמיה', 'החלטה: דחוף או לא דחוף לפינוי',
      'סבב שניוני: ABC מדוקדק, חבישות וקיבועים, צווארון ולוח גב', 'הערכה חוזרת בכל שינוי במצב' ] }
  };

  /* ---------- state ---------- */
  var S = { best: {}, seen: {}, ticks: {} };
  try { var saved = JSON.parse(localStorage.getItem(LS)); if (saved) S = { best: saved.best || {}, seen: saved.seen || {}, ticks: saved.ticks || {} }; } catch (e) {}
  function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

  function subjects() {
    var bank = ((window.BLS_DATA || {}).topics || []).filter(function (t) { return t.ch === 4; }).map(function (t) {
      var qs = [];
      (t.items || []).forEach(function (i) {
        (i.qs || []).forEach(function (q) {
          if (q.o && q.a && q.a.length === 1 && q.t !== 'multi') qs.push({ id: q.id, q: q.q, o: q.o, a: q.a[0], e: q.e || '' });
        });
      });
      return { id: t.id, title: t.title, src: t.src, qs: qs };
    }).filter(function (s) { return s.qs.length; });
    return bank.concat(EXTRA);
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function unseenFirst(qs) {
    return shuffle(qs).sort(function (x, y) { return (S.seen[x.id] || 0) - (S.seen[y.id] || 0); });
  }
  function daysLeft() {
    var n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    var p = EXAM.split('-');
    return Math.round((new Date(+p[0], p[1] - 1, +p[2]) - today) / 86400000);
  }
  function countdown() {
    var d = daysLeft();
    return d > 1 ? 'עוד ' + d + ' ימים למבחן חלק ב' : d === 1 ? 'מבחן חלק ב מחר' : d === 0 ? 'מבחן חלק ב היום' : 'מבחן חלק ב עבר';
  }

  /* ---------- DOM ---------- */
  var style = document.createElement('style');
  style.textContent = '.tabs{grid-template-columns:repeat(4,1fr)}.tabs .tab{padding:8px 4px;font-size:13px;line-height:1.25}#view-partb{direction:rtl;text-align:right}#view-partb .pbl{display:flex;gap:10px;align-items:flex-start;border-top:1px solid var(--line);padding:10px 0}#view-partb .pbl p{margin:0;flex:1;min-width:0}#view-partb .pbm{color:var(--warn);font-size:13px;font-weight:600;display:block}#view-partb .pbc{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)}#view-partb .pbc input{width:22px;height:22px;flex:none}#view-partb .xs{display:flex;gap:12px;align-items:stretch;background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden}#view-partb .xl{flex:none;width:56px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:30px;font-weight:700;background:var(--xc)}#view-partb .xb{flex:1;min-width:0;padding:10px 0 10px 12px}#view-partb .xb h3{margin:0;font-size:17px}#view-partb .xb small{color:var(--muted);display:block;direction:ltr;text-align:right}#view-partb .xchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#view-partb .xchips span{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:4px 8px;font-size:14px}#view-partb .xkey{margin:8px 0 0;font-size:14px;font-weight:700;border-right:4px solid var(--xc);padding-right:8px}#view-partb .xarr{text-align:center;color:var(--muted);line-height:1;margin:-8px 0}#view-partb .xh{margin:10px 0 4px;font-size:12px;font-weight:700;color:var(--muted)}#view-partb .xm{display:flex;justify-content:space-between;gap:8px;align-items:baseline;border-top:1px solid var(--line);padding:6px 0;font-size:14px}#view-partb .xm b{font-size:17px;color:var(--ok);white-space:nowrap}#view-partb .xm small{display:block;direction:rtl;color:var(--muted)}';
  style.textContent = style.textContent.replace(/#view-partb (\.x[a-z]*[^{},]*)\{/g, '#view-partb $1,#pb-shortcut $1{');
  var both = function (sel, css) { return '#view-partb ' + sel + ',#pb-shortcut ' + sel + '{' + css + '}'; };
  style.textContent += both('details.xs', 'display:block;flex:none') +
    both('details summary', 'list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:48px') +
    both('details summary::-webkit-details-marker', 'display:none') +
    both('details summary::after', 'content:"+";margin-inline-start:auto;font-size:24px;color:var(--muted);padding-inline-end:14px') +
    both('details[open]>summary::after', 'content:"−"') +
    both('details.card>summary::after', 'padding-inline-end:0') +
    both('details summary h2', 'margin:0;font-size:17px') + both('details summary h3', 'margin:0;font-size:17px') +
    both('.xs .xl', 'align-self:stretch;min-height:56px') + both('.xs .xb', 'padding:0 12px 12px') +
    '#pb-shortcut{display:flex;flex-direction:column;gap:10px}#pb-shortcut .pbin{display:flex;flex-direction:column;gap:12px;padding-top:10px}';
  document.head.appendChild(style);

  var tab = document.createElement('button');
  tab.className = 'tab'; tab.type = 'button'; tab.id = 'tab-partb';
  tab.setAttribute('role', 'tab'); tab.setAttribute('data-tab', 'partb'); tab.setAttribute('aria-selected', 'false');
  tab.textContent = 'מבחן חלק ב';
  tabs.appendChild(tab);

  var view = document.createElement('section');
  view.id = 'view-partb'; view.hidden = true; view.lang = 'he'; view.dir = 'rtl';
  simSection.parentNode.insertBefore(view, simSection);

  var line = document.getElementById('exam-line');
  if (line) line.textContent = countdown();

  var OTHER = { study: 'view-bls', info: 'view-info', sim: 'view-sim' };
  var st = { screen: 'home' };

  tabs.addEventListener('click', function (ev) {
    var b = ev.target.closest('.tab');
    if (!b) return;
    var mine = b === tab, key = b.getAttribute('data-tab');
    Object.keys(OTHER).forEach(function (k) {
      var el = document.getElementById(OTHER[k]);
      if (el) el.hidden = mine || k !== key;
    });
    view.hidden = !mine;
    var main = document.querySelector('main');
    if (main) main.className = (!mine && (key === 'info' || key === 'sim')) ? 'wide' : '';
    tabs.querySelectorAll('.tab').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    if (mine) { ev.stopPropagation(); render(); }
  }, true);
  window.addEventListener('hashchange', function () { view.hidden = true; tab.setAttribute('aria-selected', 'false'); });

  /* ---------- screens ---------- */
  function home() {
    var subs = subjects();
    var total = subs.reduce(function (n, s) { return n + s.qs.length; }, 0);
    var h = '<div class="card bcard"><div class="bbig">' + countdown() + '</div><p class="bsub">13.12.2026 בשעה 17:00. שיעורים 22-29.</p>' +
      '<button type="button" class="bprimary" data-pb="exam">מבחן עיוני (' + Math.min(30, total) + ' שאלות)</button>' +
      '<p class="bsub">' + (S.best.exam != null ? 'ציון מיטבי ' + S.best.exam + '%' : 'עוד לא נעשה') + '</p></div>';
    h += '<div class="card bcard"><h2>אינפוגרפיקות</h2><button type="button" class="bsec" data-pb="abcde">חולה: ABCDE, מדדים ו-ALS</button><button type="button" class="bsec" data-pb="xabc">טראומה: XABCDE</button></div>';
    h += '<div class="card bcard"><h2>תרגול לפי נושא</h2><p class="bsub">שאלה אחת בכל פעם, עד 10 לנושא. עוברים ב-80%.</p><div class="blist">';
    subs.forEach(function (s) {
      var best = S.best[s.id];
      h += '<button type="button" class="bbtn' + (best >= 80 ? ' bdone' : '') + '" data-pb="quiz" data-id="' + esc(s.id) + '"><b>' + esc(s.title) + '</b><small>' + (best != null ? 'ציון מיטבי ' + best + '% · ' : '') + esc(s.src || '') + '</small></button>';
    });
    h += '</div></div><div class="card bcard"><h2>תרגול מעשי</h2><div class="blist">';
    Object.keys(CHECKS).forEach(function (k) {
      h += '<button type="button" class="bbtn" data-pb="check" data-id="' + k + '"><b>' + CHECKS[k].title + '</b><small>רשימת תיוג · ' + CHECKS[k].src + '</small></button>';
    });
    h += '</div></div><div class="card bcard"><h2>שיעורים 22-29</h2>';
    LESSONS.forEach(function (l) {
      h += '<div class="pbl"><b>' + l[0] + '</b><p>' + l[1] + (l[3] ? '<span class="pbm">' + l[3] + ' (אין מצגת)</span>' : '') + '</p>' + (l[2] ? '<button type="button" class="btn" style="flex:none" data-pb="study" data-id="' + l[2] + '">ללמוד</button>' : '') + (l[0] === '26' || l[0] === '28' ? '<button type="button" class="btn" style="flex:none" data-pb="xabc">XABCDE</button>' : '') + (l[0] === '24' || l[0] === '25' ? '<button type="button" class="btn" style="flex:none" data-pb="abcde">ABCDE</button>' : '') + '</div>';
    });
    return h + '</div>';
  }
  function question() {
    var back = '<button type="button" class="bback" data-pb="home">חזרה</button><div class="card bcard">';
    if (st.i >= st.qs.length) return back + result() + '</div>';
    var q = st.qs[st.i];
    var h = '<p class="bprog">' + esc(st.title) + ' · שאלה ' + (st.i + 1) + ' מתוך ' + st.qs.length + '</p><p class="bq">' + esc(q.q) + '</p><div class="bopts">';
    st.order.forEach(function (idx) {
      var cls = 'bopt';
      if (st.pick != null) {
        if (st.feedback) { if (idx === q.a) cls += ' ok'; else if (idx === st.pick) cls += ' bad'; }
        if (idx === st.pick) cls += ' sel';
      }
      h += '<button type="button" class="' + cls + '" data-pb="pick" data-id="' + idx + '"' + (st.pick != null && st.feedback ? ' disabled' : '') + '>' + esc(q.o[idx]) + '</button>';
    });
    h += '</div>';
    if (st.pick != null) {
      if (st.feedback) h += '<p class="bfb ' + (st.pick === q.a ? 'ok">נכון' : 'bad">לא נכון') + '</p><p class="bexp">' + esc(q.e) + '</p>';
      h += '<button type="button" class="bprimary" data-pb="next">' + (st.i + 1 === st.qs.length ? 'לסיום' : 'לשאלה הבאה') + '</button>';
    }
    return back + h + '</div>';
  }
  function result() {
    var n = st.qs.length, ok = n - st.wrong.length, pct = Math.round(ok / n * 100);
    var h = '<div class="bbig">' + ok + ' מתוך ' + n + ' (' + pct + '%)</div><p class="bfb ' + (pct >= 80 ? 'ok">עברת' : 'bad">עוד לא. היעד הוא 80%') + '</p>';
    st.wrong.forEach(function (w) {
      h += '<div class="brev"><p class="bq">' + esc(w.q.q) + '</p><p class="bexp">בחרת: ' + esc(w.q.o[w.pick]) + '</p><p class="bexp"><b>נכון: ' + esc(w.q.o[w.q.a]) + '</b></p><p class="bexp">' + esc(w.q.e) + '</p></div>';
    });
    return h + '<button type="button" class="bprimary" data-pb="home">חזרה</button>';
  }
  var ALL = '<button type="button" class="bsec" data-all="1">לפתוח / לסגור הכול</button>';
  function card(title, body, extra) {
    return '<details class="card bcard"' + (extra || '') + '><summary><h2>' + title + '</h2></summary>' + body + '</details>';
  }
  /* ---------- XABCDE infographic, content from slides 3-2 ---------- */
  var XSTEPS = [
    ['X', '#b3261e', 'דימום מאסיבי', 'Exsanguinating Hemorrhage', ['חוסם עורקים (לרוב)', 'לחץ ישיר', 'נקודת לחץ', 'פקינג'], 'עצירת הדימום קודמת לכל פרוצדורה אחרת. נעצר? עוברים מיד ל-A'],
    ['A', '#c2410c', 'נתיב אוויר + עמש״צ', 'Airway', ['הסרת קסדה', 'פתיחת פה', 'סילוק הפרשות', 'דחיקת לסת', 'AW', 'סריקת פנים וצוואר'], 'ייצוב עמש״צ מההגעה עד הפינוי. אין צווארון למי שזקוק לניהול נתיב אוויר או להנשמות'],
    ['B', '#a16207', 'נשימה', 'Breathing', ['קצב ועומק', 'חשיפת חזה: להביט ולמשש', 'סטורציה מעל 94%', 'פציעה חודרת: חבישת חזה ייעודית'], 'לא נושם: הנשמות. מחוסר הכרה שנושם פחות מ-10 או יותר מ-20: לשקול סיוע נשימתי'],
    ['C', '#1d7f4e', 'מחזור הדם', 'Circulation', ['דימומים חיצוניים', 'דופק רדיאלי', 'צבע, חום ולחות העור', 'מילוי קפילרי', 'סימני הלם'], 'דימום פנימי (בטן, אגן, ירך): פינוי דחוף מיד בסיום הסבב'],
    ['D', '#1d6f99', 'מצב נוירולוגי', 'Disability', ['AVPU', 'תנועה ותחושה בגפיים', 'התנהגות', 'אישונים: קוטר, שוויון, תגובה לאור'], 'אגרסיביות או אי שקט יכולים להעיד על חבלת ראש'],
    ['E', '#5b4bb0', 'חשיפה', 'Exposure', ['חיפוש פציעות נוספות', 'ידיים על החלקים האחוריים', 'בדיקת גב בהעמסה ללוח', 'צנעת הפרט'], 'לכסות: מניעת היפותרמיה']
  ];
  function xinfo() {
    var h = '<button type="button" class="bback" data-pb="home">חזרה</button><div class="card bcard"><h2>טראומה: סבב ראשוני XABCDE</h2><p class="bsub">בטיחות והערכת סביבה, ואז לפי הסדר. מצגת 3-2.</p>' + ALL + '</div>';
    XSTEPS.forEach(function (s, i) {
      h += (i ? '<div class="xarr">↓</div>' : '') + '<details class="xs" style="--xc:' + s[1] + '"><summary><span class="xl">' + s[0] + '</span><h3>' + s[2] + '</h3></summary><div class="xb"><small>' + s[3] + '</small><div class="xchips">' + s[4].map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><p class="xkey">' + s[5] + '</p></div></details>';
    });
    h += card('החלטה: דחוף לפינוי?', '<p class="bexp"><b>דחוף:</b> כל בעיה ב-ABCD, דימום בלתי נשלט, סימני הלם, ערפול או חוסר הכרה. מפנים מיד, וכל טיפול נוסף (גם עירוי) בדרך.</p><p class="bexp"><b>דחוף גם כשנראה טוב:</b> קינמטיקה קשה, פצוע קשה או הרוג באותה תאונה, אישה בהריון בתאונה או בחבלה קהה.</p>');
    h += card('סבב שניוני', '<p class="bsub">שימו לב: D ו-E משנות משמעות.</p><p class="bexp"><b>A</b> נתיב אוויר + עמש״צ<br><b>B</b> בדיקת נשימה<br><b>C</b> דופק, לחץ דם, IV<br><b>D</b> חבישות וקיבועים<br><b>E</b> פינוי: צווארון + לוח גב אם לא בוצע</p><button type="button" class="bsec" data-pb="xfull">לטבלה המלאה בפרק ג</button>');
    return h;
  }
  /* ---------- ABCDE for the medical patient: slides 2-1, sugar values from 2-4 ---------- */
  var MSTEPS = [
    ['A', '#c2410c', 'נתיב אוויר', ['גוף זר, כולל שיניים תותבות', 'הפרשות ודימומים', 'ריחות מהפה', 'כוויה בשפתיים', 'נפיחות בפה ובצוואר'],
      [['מדבר?', 'בהכרה ומדבר = סימן חיובי', 'פתוח']],
      'שאיבה, הוצאת גוף זר, הטיית ראש לאחור, AW'],
    ['B', '#a16207', 'נשימה', ['עומק וסדירות', 'קולות חריגים', 'שרירי עזר', 'משלים משפט?', 'תנוחה (טריפוד)', 'כיחלון'],
      [['קצב נשימה', 'פחות מ-12 ברדיפנאה, יותר מ-20 טכיפנאה', '12-20'], ['סטורציה', 'בהרעלת CO הקריאה תקינה בטעות', '≥94%']],
      'חמצן: קצב חריג, מצוקה, או סטורציה מתחת ל-94%. אמבו רק למחוסר הכרה: פחות מ-6 בדקה, או קצב חריג עם סימני כשל נשימתי'],
    ['C', '#1d7f4e', 'מחזור הדם', ['דופק: קצב, עוצמה, סדירות', 'עור: צבע, חום, לחות', 'קריר, לח ודביק = הלם'],
      [['דופק', 'פחות מ-60 ברדיקרדיה, יותר מ-100 טכיקרדיה', '60-100'], ['לחץ דם סיסטולי', 'בלי סטטוסקופ: במישוש, סיסטולי בלבד', '90-140'], ['לחץ דם דיאסטולי', 'מ״מ כספית', '60-90'], ['מילוי קפילרי', 'ידע כללי, לא מופיע במצגת 2-1', '≤2 שנ׳']],
      'לפי הצורך: אספירין (לבדוק התוויות נגד), אפיפן, עירוי ונוזלים לפי הנחיות הארגון'],
    ['D', '#1d6f99', 'מצב נוירולוגי', ['AVPU', 'אישונים', 'תחושה ותנועה בגפיים', 'כוח גס'],
      [['הכרה', 'V קול, P כאב, U לא מגיב', 'A'], ['סוכר בצום', 'עד 140 בשעה שאחרי ארוחה. mg/dL', '70-100'], ['היפוגליקמיה', 'סימנים לרוב מתחת ל-60. LOW במכשיר: לרוב מתחת ל-30', '<70']],
      'סוכר נמוך ובהכרה מלאה: מתוק או גלוקוג׳ל. מעורפל או מחוסר הכרה: למרוח גלוקוג׳ל, בלי אוכל ושתייה'],
    ['E', '#5b4bb0', 'הפשטה', ['סימני חבלה ופציעות', 'מדבקות רפואיות', 'משאבה, קטטר, קוצב', 'צמידים ושרשראות', 'נפיחות ברגליים'],
      [['חום גוף', 'מתחת ל-35 היפותרמיה. מעל 40.5 עם שינוי הכרה: מכת חום, ALS (מצגת 3-11)', '36.5-37.5°']],
      'לא תמיד צריך הפשטה מלאה. לכסות ולשמור על צנעת הפרט']
  ];
  function minfo() {
    var h = '<button type="button" class="bback" data-pb="home">חזרה</button><div class="card bcard"><h2>חולה: סכמת ABCDE</h2><p class="bsub">קודם בטיחות, רושם ראשוני והכרה. ערכים למבוגר.</p>' + ALL + '</div>';
    MSTEPS.forEach(function (s, i) {
      h += (i ? '<div class="xarr">↓</div>' : '') + '<details class="xs" style="--xc:' + s[1] + '"><summary><span class="xl">' + s[0] + '</span><h3>' + s[2] + '</h3></summary><div class="xb"><div class="xh">לבדוק</div><div class="xchips">' + s[3].map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' + (s[4].length ? '<div class="xh">למדוד · תקין</div>' : '') + s[4].map(function (m) { return '<div class="xm"><span>' + m[0] + '<small>' + m[1] + '</small></span><b' + (m[0] === 'היפוגליקמיה' ? ' style="color:var(--warn)"' : '') + '><bdi dir="ltr">' + m[2] + '</bdi></b></div>'; }).join('') + '<p class="xkey">' + s[5] + '</p></div></details>';
    });
    function box(title, rows, note) {
      return card(title, rows.map(function (r) { return '<div class="xm" style="display:block"><strong>' + r[0] + ':</strong> ' + r[1] + '</div>'; }).join('') + (note ? '<p class="bsub">' + note + '</p>' : ''));
    }
    h += box('עור: לחות, חום וצבע', [
      ['לח או רטוב', 'הלם, חום, מצב לבבי או סוכרתי'],
      ['יבש באופן חריג', 'התייבשות חמורה או פגיעה בעמוד השדרה'],
      ['חם', 'חום, זיהום מקומי, חשיפה לחום'],
      ['קר', 'זרימת דם לא מספקת, הלם, חשיפה לקור'],
      ['חיוור או מנומר', 'הלם'],
      ['כחול', 'היפוקסיה, סימן מאוחר'],
      ['אדום', 'הלם אנפילקטי או וזוגני, הרעלה, מנת יתר'],
      ['צהוב', 'בעיה בכבד']
    ], 'מצגת 2-1.');
    h += box('עיניים', [
      ['אישונים', 'לבדוק קוטר, שוויון ותגובה לאור. תקין: שווים ומגיבים לאור'],
      ['אישוני סיכה + נשימה איטית', 'חשד לאופיאטים'],
      ['עיניים שקועות', 'התייבשות, היפרגליקמיה'],
      ['המטומת משקפיים', 'שבר בבסיס הגולגולת, סימן מאוחר']
    ]);
    h += box('נפיחות ברגליים (בצקת)', [
      ['לחשוד', 'אי ספיקת לב'],
      ['לחפש גם', 'קוצר נשימה, שיעול עם כיח, קושי לישון, השתנה מרובה בלילה, עייפות, בלבול, לחץ דם גבוה']
    ], 'מצגת 2-6.');
    h += box('אנמנזה: מה לשאול', [
      ['האירוע', 'מה קרה? למה קראת לנו? מתי התחיל? מה עורר את זה?'],
      ['כאב', 'איפה? אופי? מקרין? עוצמה 1-10? רציף או לסירוגין? מה מקל ומה מחמיר?'],
      ['תלונות נוספות', 'עוד משהו כואב או מפריע?'],
      ['רקע', 'מחלות רקע, רגישויות, הרגלים, היסטוריה משפחתית'],
      ['תרופות', 'מה לוקח בקבוע? לקח היום?'],
      ['עבר', 'אירוע דומה בעבר? אשפוזים או ניתוחים? מכתב שחרור?'],
      ['ארוחה אחרונה', 'מתי אכל ושתה?'],
      ['בזירה', 'מסמכים, תרופות, צמיד רפואי, מחולל חמצן']
    ], 'אשפוזים, ניתוחים וארוחה אחרונה הן תוספת, לא ממצגת 2-1.');
    h += card('מתי מזמינים ALS?', '<p class="bexp"><b>מזמינים אם אחד מאלה:</b><br>• בעיה משמעותית ב-ABCD<br>• ל-ALS יתרון באבחון או בטיפול<br>• מקרה שהוגדר בקורס כמחייב ALS<br>• יש לך ספק, אפילו הקטן ביותר</p><p class="bexp"><b>לא מזמינים:</b> הבעיה לא חמורה, אין ל-ALS יתרון משמעותי ואין לך שום ספק.</p><p class="bexp"><b>דוגמה:</b> היפרגליקמיה במעורפל או מחוסר הכרה: להזעיק ALS.</p><p class="bexp"><b>מתי מחליטים:</b> לכל המאוחר בסיום E.</p>', ' style="border:2px solid var(--warn)"');
    h += card('ואחרי ההחלטה', '<p class="bexp"><b>דחוף:</b> לפנות מיד ולחבור לנט״ן בדרך.<br><b>לא דחוף:</b> פינוי באמבולנס תוך ניטור. אסור ברכב פרטי.<br><b>בדיקות חוזרות:</b> כל 5-10 דקות לפחות.</p><p class="bsub">בטראומה הסף לסיוע נשימתי אחר: מחוסר הכרה שנושם מתחת ל-10 או מעל 20.</p>');
    return h;
  }
  /* ---------- the two schemas inside the infographics tab, collapsible ---------- */
  function embed(html) {
    return html.replace(/<button type="button" class="bback"[^>]*>[^<]*<\/button>/, '').replace(/<button type="button" class="bsec" data-pb="xfull">[^<]*<\/button>/, '');
  }
  function addInfoShortcut() {
    var info = document.getElementById('view-info');
    if (!info || document.getElementById('pb-shortcut')) return;
    var box = document.createElement('div');
    box.id = 'pb-shortcut'; box.dir = 'rtl';
    box.style.cssText = 'text-align:right;margin-bottom:12px';
    box.innerHTML = card('חולה: ABCDE, מדדים ו-ALS', '<div class="pbin">' + embed(minfo()) + '</div>') + card('טראומה: XABCDE', '<div class="pbin">' + embed(xinfo()) + '</div>');
    info.insertBefore(box, info.firstChild);
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-all]');
    if (!b) return;
    var list = Array.prototype.slice.call(b.closest('.pbin, #view-partb').querySelectorAll('details'));
    var open = list.some(function (d) { return !d.open; });
    list.forEach(function (d) { d.open = open; });
  });
  addInfoShortcut();
  var infoTab = document.getElementById('tab-info');
  if (infoTab) infoTab.addEventListener('click', addInfoShortcut);
  function checklist() {
    var c = CHECKS[st.id], t = S.ticks[st.id] || {};
    var done = c.items.filter(function (_, i) { return t[i]; }).length;
    var h = '<button type="button" class="bback" data-pb="home">חזרה</button><div class="card bcard"><h2>' + c.title + '</h2><p class="bsub">תרגל בקול וסמן. ' + done + ' מתוך ' + c.items.length + '. הסדר לפי ' + c.src + ', לא טופס הבוחן.</p>';
    c.items.forEach(function (x, i) {
      h += '<label class="pbc"><input type="checkbox" data-tick="' + i + '"' + (t[i] ? ' checked' : '') + '><span>' + x + '</span></label>';
    });
    return h + '<button type="button" class="bsec" data-pb="clear">לנקות ולהתחיל מחדש</button></div>';
  }
  function render() {
    view.innerHTML = st.screen === 'abcde' ? minfo() : st.screen === 'xabc' ? xinfo() : st.screen === 'q' ? question() : st.screen === 'check' ? checklist() : home();
  }

  function newOrder() {
    st.pick = null;
    if (st.i < st.qs.length) st.order = shuffle(st.qs[st.i].o.map(function (_, i) { return i; }));
  }
  function start(key, title, qs, feedback) {
    st = { screen: 'q', key: key, title: title, qs: qs, i: 0, wrong: [], feedback: feedback };
    newOrder();
  }
  function examSet() {
    /* spread the exam over all subjects: take one from each in turn */
    var piles = shuffle(subjects().map(function (s) { return unseenFirst(s.qs); })), out = [], added = true;
    while (out.length < 30 && added) {
      added = false;
      piles.forEach(function (p) { if (p.length && out.length < 30) { out.push(p.shift()); added = true; } });
    }
    return shuffle(out);
  }

  view.addEventListener('change', function (ev) {
    var i = ev.target.getAttribute('data-tick');
    if (i == null) return;
    var t = S.ticks[st.id] || (S.ticks[st.id] = {});
    t[i] = ev.target.checked; save(); render();
  });
  view.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pb]');
    if (!b) return;
    var act = b.getAttribute('data-pb'), id = b.getAttribute('data-id');
    if (act === 'home') st = { screen: 'home' };
    else if (act === 'exam') start('exam', 'מבחן עיוני', examSet(), false);
    else if (act === 'quiz') {
      var s = subjects().filter(function (x) { return x.id === id; })[0];
      start(s.id, s.title, unseenFirst(s.qs).slice(0, 10), true);
    }
    else if (act === 'pick') st.pick = +id;
    else if (act === 'next') {
      var q = st.qs[st.i];
      if (st.pick !== q.a) st.wrong.push({ q: q, pick: st.pick });
      S.seen[q.id] = (S.seen[q.id] || 0) + 1;
      st.i++;
      if (st.i >= st.qs.length) {
        var pct = Math.round((st.qs.length - st.wrong.length) / st.qs.length * 100);
        if (S.best[st.key] == null || pct > S.best[st.key]) S.best[st.key] = pct;
      }
      save(); newOrder();
    }
    else if (act === 'abcde') st = { screen: 'abcde' };
    else if (act === 'xabc') st = { screen: 'xabc' };
    else if (act === 'xfull') {
      document.getElementById('tab-info').click();
      setTimeout(function () {
        var chip = document.querySelector('.ig-ch[data-ch="c"]');
        if (chip) chip.click();
        var card = document.getElementById('c-xabcde');
        if (card) card.scrollIntoView();
      }, 150);
      return;
    }
    else if (act === 'check') st = { screen: 'check', id: id };
    else if (act === 'clear') { delete S.ticks[st.id]; save(); }
    else if (act === 'study') {
      document.getElementById('tab-info').click();
      setTimeout(function () {
        var chip = document.querySelector('.ig-ch[data-ch="e"]');
        if (chip) chip.click();
        var card = document.getElementById(id);
        if (card) card.scrollIntoView();
      }, 150);
      return;
    }
    render();
    if (act !== 'pick' && act !== 'clear') window.scrollTo(0, 0);
  });
})();
