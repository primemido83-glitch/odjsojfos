const GUIDE_DATA = [
  {
    "id": "global-start",
    "page": "عام في كل الصفحات",
    "kind": "js",
    "title": "الصورة الكبيرة للجافا سكريبت قبل ما تفصص صفحة صفحة",
    "summary": "ملف app.js هو عقل الموقع. بيشتغل أول ما الصفحة تفتح، يظبط الثيم، الكارت، الفاليديشن، المنيو، العروض، والتنقل.",
    "whatToSay": [
      "الجافا عندي معمولة بطريقة event delegation: بدل ما أدي listener لكل زر لوحده، حاطط listener واحد على document وبيشوف المستخدم داس على إيه.",
      "استخدمت data attributes عشان أربط HTML بالـ JS من غير ما أعتمد على أسماء الكلاسات بتاعة التصميم.",
      "localStorage للكارت والثيم لأنها بيانات تفضل بعد قفل المتصفح، sessionStorage لبيانات مؤقتة أثناء الجلسة، و cookies لإثبات استخدام الكوكيز وحفظ اختيارات بسيطة."
    ],
    "htmlHooks": [
      "data-theme-toggle: زرار تغيير الثيم.",
      "data-cart-count: رقم صغير فوق Cart يتحدث مع الكارت.",
      "data-add-cart: أي زر يضيف منتج للكارت.",
      "data-fresh-form: أي form عايز custom validation.",
      "data-form-message: مكان ظهور رسالة النجاح.",
      "data-modal و data-close-modal: مودال الريسيت/الفاتورة."
    ],
    "cssUsed": [
      "body.night: يغير شكل الموقع كله للدارك مود.",
      ".show: بتظهر عناصر كانت مخفية زي cart count أو الرسائل.",
      ".bad: بتظهر الخطأ في حقول الفورم.",
      ".open: بتفتح السايد ناف.",
      ".hide: بتخفي كروت المنيو أو العروض."
    ],
    "jsUsed": [
      "$ و $$: اختصارات لـ querySelector و querySelectorAll.",
      "get / set: قراءة وكتابة JSON من localStorage.",
      "initTheme / paintTheme: تشغيل شكل الثيم وتحديث نص الزرار.",
      "clickControl: يتحكم في أغلب كليكات الموقع.",
      "start: الدالة اللي بتستدعي كل حاجة عند DOMContentLoaded."
    ],
    "walkthrough": [
      {
        "code": "const $ = (s, p = document) => p.querySelector(s);",
        "explain": "ده اختصار. بدل document.querySelector('.btn') بكتب $('.btn')."
      },
      {
        "code": "const $$ = (s, p = document) => [...p.querySelectorAll(s)];",
        "explain": "بيرجع Array عشان أقدر أستخدم forEach و map بسهولة."
      },
      {
        "code": "localStorage.freshTheme = chosenTheme;",
        "explain": "بيحفظ اختيار المستخدم للثيم عشان يفضل موجود بعد الريفريش."
      },
      {
        "code": "document.addEventListener('click', clickControl);",
        "explain": "كل كليكات الموقع بتروح لدالة واحدة وهي بتحدد التصرف حسب data attribute."
      },
      {
        "code": "document.addEventListener('DOMContentLoaded', start);",
        "explain": "يعني استنى HTML يتحمل الأول وبعدين شغل كل الدوال."
      }
    ],
    "snippets": [
      {
        "title": "اختصارات البحث في الصفحة + التخزين",
        "code": "001  const $ = (s, p = document) => p.querySelector(s);\n002  const $$ = (s, p = document) => [...p.querySelectorAll(s)];\n003  const money = n => parsePrice(n).toLocaleString('en-US') + ' EGP';\n004  function get(k) {\n005    try {\n006      return JSON.parse(localStorage.getItem(k) || '[]');\n007    }\n008    catch {\n009      return [];\n010    }\n011  }\n012  const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));"
      },
      {
        "title": "Cookies + sessionStorage proof",
        "code": "014  function setCookie(name, value, days = 30) {\n015    const maxAge = days * 24 * 60 * 60;\n016    document.cookie = encodeURIComponent(name) + '=' + encodeURIComponent(value) + '; max-age=' + maxAge + '; path=/; SameSite=Lax';\n017  }\n018  function getCookie(name) {\n019    const target = encodeURIComponent(name) + '=';\n020    return document.cookie.split('; ').reduce((found, part) => found || (part.startsWith(target) ? decodeURIComponent(part.slice(target.length)) : ''), '');\n021  }\n022  function initStorageProof() {\n023    const page = location.pathname.split('/').pop() || 'index.html';\n024    const visits = Number(sessionStorage.getItem('freshSessionVisits') || '0') + 1;\n025    sessionStorage.setItem('freshSessionVisits', String(visits));\n026    sessionStorage.setItem('freshLastPage', page);\n027    if (!getCookie('freshFirstVisit')) {\n028      setCookie('freshFirstVisit', new Date().toISOString());\n029    }\n030    $$('[data-storage-note]').forEach(note => {\n031      note.textContent = 'Storage: local theme/cart + session page visit #' + visits + ' + cookie first visit saved.';\n032    });\n033  }"
      },
      {
        "title": "تشغيل الدارك مود",
        "code": "058  function initTheme() {\n059    const savedTheme = localStorage.freshTheme || getCookie('freshTheme') || 'day';\n060    if (savedTheme === 'night' || savedTheme === 'dark') {\n061      document.body.classList.add('night');\n062    }\n063    else {\n064      document.body.classList.remove('night');\n065    }\n066    paintTheme();\n067    initStorageProof();\n068  }\n069  function paintTheme() {\n070    const night = document.body.classList.contains('night');\n071    $$('[data-mood-label]').forEach(x => x.textContent = night ? 'Light' : 'Night');\n072    $$('[data-theme-icon]').forEach(x => x.textContent = night ? '☀️' : '🌙');\n073    if ($('[data-storage-note]')) {\n074      $('[data-storage-note]').textContent = night ? 'Night mode is on.' : 'Day mode is on.';\n075    }"
      },
      {
        "title": "زر الدارك مود داخل clickControl",
        "code": "288    if (t.closest('[data-theme-toggle]')) {\n289      e.preventDefault();\n290      document.body.classList.toggle('night');\n291      const chosenTheme = document.body.classList.contains('night') ? 'night' : 'day';\n292      localStorage.freshTheme = chosenTheme;\n293      setCookie('freshTheme', chosenTheme);\n294      sessionStorage.setItem('freshThemeChangedOn', location.pathname.split('/').pop() || 'index.html');\n295      paintTheme();\n296      initStorageProof();\n297    }"
      },
      {
        "title": "start: نقطة بداية تشغيل الموقع كله",
        "code": "394  function start() {\n395    initTheme();\n396    initNav();\n397    updateCount();\n398    drawCart();\n399    initMenu();\n400    initOffers();\n401    initDate();\n402    pageMotion();\n403    $$('[data-fresh-form]').forEach(f => f.noValidate = true);\n404    document.addEventListener('click', clickControl);\n405    document.addEventListener('input', e => {\n406      if (e.target.matches('[data-menu-search]')) updateMenu({ page: 1 });\n407      if (e.target.matches('input, textarea, select')) checkField(e.target);\n408    });\n409    document.addEventListener('submit', e => {\n410      if (!e.target.matches('[data-fresh-form]')) {\n411        return;\n412      }\n413      e.preventDefault();\n414      sendForm(e.target);\n415    });\n416    document.addEventListener('keydown', e => {\n417      if (e.key === 'Escape') $('.side-nav, .sidenav')?.classList.remove('open');\n418    });\n419  }\n420  document.addEventListener('DOMContentLoaded', start);"
      }
    ],
    "questions": [
      {
        "q": "ليه استخدمت data attributes؟",
        "a": "عشان الكلاس يبقى للتصميم، والـ data attribute يبقى للوظيفة. كده لو غيرت شكل الكلاس مش هبوظ الجافا."
      },
      {
        "q": "إيه الفرق بين localStorage و sessionStorage و cookies؟",
        "a": "localStorage بيفضل بعد قفل المتصفح، sessionStorage بيتمسح لما الجلسة تقفل، cookies ممكن تتبعت مع request وليها max-age."
      },
      {
        "q": "يعني إيه event delegation؟",
        "a": "بدل ما أعمل addEventListener لكل زر، بسمع للكليك على document وبستخدم closest أعرف الزر اللي اتداس عليه."
      }
    ]
  },
  {
    "id": "index-page",
    "page": "index.html",
    "kind": "page",
    "title": "الصفحة الرئيسية: Hero + منتجات سريعة + Add to cart",
    "summary": "دي واجهة الموقع. فيها الهيدر، صورة كبيرة، سلايدر نصي بسيط، كروت منتجات، وأزرار إضافة للكارت.",
    "whatToSay": [
      "الصفحة الرئيسية بتعرض فكرة البراند بسرعة وتدي المستخدم CTA زي Order Now و See Offers.",
      "أزرار Add to Cart مش محتاجة كود مختلف لكل منتج؛ كل زر عليه data-name و data-price والجافا تقراهم.",
      "نفس نظام الكارت العام شغال هنا من خلال addItem و updateCount و toast."
    ],
    "htmlHooks": [
      "data-add-cart موجود على أزرار المنتجات.",
      "data-name و data-price شايلين اسم المنتج وسعره.",
      "data-cart-count الرقم اللي فوق زر Cart.",
      "data-shop-toast مكان رسالة Added to your order.",
      "receipt templates موجودة في آخر الصفحة عشان المودال."
    ],
    "cssUsed": [
      ".hero و .hero-in: تقسيم أول جزء في الصفحة Grid بين الكلام والصورة.",
      ".big و .stroke: عنوان كبير وشكل النص المفرغ.",
      ".float و .main-img و .stamp: الكروت العايمة فوق الصورة.",
      ".ticker و @keyframes scroll: شريط متحرك.",
      ".box: شكل الكروت العامة."
    ],
    "jsUsed": [
      "addItem(name, price): تضيف المنتج في localStorage.",
      "updateCount(): تحدث رقم الكارت.",
      "toast(text): تظهر رسالة صغيرة للمستخدم.",
      "clickControl(): يلتقط الضغط على data-add-cart."
    ],
    "walkthrough": [
      {
        "code": "<button data-add-cart data-name=\"Vegan Caesar Crunch\" data-price=\"165\">Add to Cart</button>",
        "explain": "الزر شايل بيانات المنتج، والجافا تقراها من dataset بدل ما أكتب دالة لكل منتج."
      },
      {
        "code": "const add = t.closest('[data-add-cart]');",
        "explain": "بيشوف هل العنصر اللي اتداس عليه زرار إضافة للكارت أو جوه الزرار."
      },
      {
        "code": "addItem(add.dataset.name, add.dataset.price);",
        "explain": "بيمرر الاسم والسعر للدالة اللي هتحفظهم في الكارت."
      },
      {
        "code": "toast(name + ' added to your order.');",
        "explain": "بعد الإضافة بتظهر رسالة تأكيد بسيطة."
      }
    ],
    "snippets": [
      {
        "title": "HTML: زرار المنتج في الصفحة الرئيسية",
        "code": "077  <article class=\"box\">\n078  <span class=\"label\">People's Pick</span>\n079  <h3>Vegan Caesar Crunch</h3>\n080  <p>Romaine, kale, toasted bread, sunflower seeds and light Caesar dressing.</p>\n081  <div class=\"price\">165 EGP</div>\n082  <button class=\"btn light\" data-add-cart=\"\" data-name=\"Vegan Caesar Crunch\" data-price=\"165\" type=\"button\">Add to Cart</button>\n083  </article>\n084  <article class=\"box\">\n085  <span class=\"label\">Warm Bowl</span>\n086  <h3>Bang Bang Chicken Bowl</h3>\n087  <p>Grilled chicken, warm rice, cabbage, crispy onion, sesame and spicy sauce.</p>\n088  <div class=\"price\">225 EGP</div>\n089  <button class=\"btn light\" data-add-cart=\"\" data-name=\"Bang Bang Chicken Bowl\" data-price=\"225\" type=\"button\">Add to Cart</button>\n090  </article>\n091  <article class=\"box\">\n092  <span class=\"label\">Dessert</span>\n093  <h3>Honey Berry Cake</h3>\n094  <p>Soft cake layers with berries, honey cream and toasted almonds.</p>\n095  <div class=\"price\">145 EGP</div>\n096  <button class=\"btn light\" data-add-cart=\"\" data-name=\"Honey Berry Cake\" data-price=\"145\" type=\"button\">Add to Cart</button>"
      },
      {
        "title": "JS: إضافة المنتج للكارت",
        "code": "082  function addItem(name, price) {\n083    const unitPrice = parsePrice(price);\n084    if (!name || !unitPrice) {\n085      toast('Could not add this item. Please try again.');\n086      return;\n087    }\n088    const items = getCart();\n089    const found = items.find(x => x.name === name);\n090    if (found) {\n091      found.qty += 1;\n092      found.price = unitPrice;\n093    }\n094    else {\n095      items.push({ name, price: unitPrice, qty: 1 });\n096    }\n097    saveCart(items);\n098    drawCart();\n099    updateCount();\n100    toast(name + ' added to your order.');\n101  }"
      },
      {
        "title": "CSS: Hero والصورة",
        "code": "066  .hero {\n067    padding: 70px 0 35px;\n068  }\n069  \n070  .wrap {\n071    width: min(1180px,92%);\n072    margin: auto;\n073  }\n074  \n075  .hero-in {\n076    display: grid;\n077    grid-template-columns: 1.08fr .92fr;\n078    gap: 46px;\n079    align-items: center;\n080  }\n081  \n082  @media (max-width:900px) {\n083  \n084    .hero-in {\n085      grid-template-columns: 1fr;\n086    }\n087  }\n088  \n089  .kicker {\n090    display: inline-flex;\n091    width: fit-content;\n092    padding: 7px 11px;\n093    border: 2px solid var(--ink);\n094    border-radius: 999px;\n095    background: var(--yellow);\n096    color: var(--ink);\n097    font-weight: 900;\n098    text-transform: uppercase;\n099    font-size: 12px;\n100    letter-spacing: .08em;\n101  }\n102  \n103  .big {\n104    margin: 10px 0;\n105    font-family: var(--headline);\n106    font-size: clamp(78px,12vw,164px);\n107    line-height: .86;\n108    letter-spacing: .5px;\n109    text-transform: uppercase;\n110  }\n111  \n112  @media (max-width:560px) {\n113  \n114    .big {\n115      font-size: 62px;\n116    }\n117  }\n118  \n119  @media (max-width:900px) {\n120  \n121    .big {\n122      font-size: 76px;\n123    }\n124  }\n125  \n126  .stroke {\n127    color: transparent;\n128    -webkit-text-stroke: 2px var(--ink);\n129  }\n130  \n131  .sub {\n132    max-width: 720px;\n133    color: var(--muted);\n134    font-size: 18px;\n135  }\n136  \n137  .lead {\n138    max-width: 720px;\n139    color: var(--muted);\n140    font-size: 18px;\n141    font-weight: 700;\n142  }\n143  \n144  .hero-btns {\n145    display: flex;\n146    flex-wrap: wrap;\n147    gap: 12px;\n148    margin-top: 22px;\n149  }\n150  \n151  .btn {\n152    border: 2px solid var(--ink);\n153    border-radius: 999px;\n154    cursor: pointer;\n155    font-weight: 900;\n156    text-transform: uppercase;\n157    transition: .18s ease;\n158    display: inline-flex;\n159    align-items: center;\n160    justify-content: center;\n161    gap: 9px;\n162    padding: 13px 18px;\n163    border-width: 3px;\n164    background: var(--orange);\n165    color: white;\n166    box-shadow: 5px 5px 0 var(--ink);\n167  }\n168  \n169  .btn:hover {\n170    transform: translateY(-2px);\n171    box-shadow: 5px 5px 0 var(--ink);\n172  }\n173  \n174  .light {\n175    background: var(--cream-2);\n176    color: var(--ink);\n177  }\n178  \n179  .hero-img {\n180    position: relative;\n181    min-height: 500px;\n182  }\n183  \n184  @media (max-width:900px) {\n185  \n186    .hero-img {\n187      min-height: 430px;\n188    }\n189  }\n190  \n191  .float {\n192    position: absolute;\n193    border: 4px solid var(--ink);\n194    border-radius: 30px;\n195    background: var(--paper);\n196    box-shadow: 12px 12px 0 var(--ink);\n197  }\n198  \n199  .main-img {\n200    inset: 15px 25px auto 10px;\n201    padding: 28px;\n202    transform: rotate(2deg);\n203  }\n204  \n205  .main-img img {\n206    width: 100%;\n207    min-height: 360px;\n208    object-fit: contain;\n209  }"
      },
      {
        "title": "CSS: أزرار الموقع",
        "code": "151  .btn {\n152    border: 2px solid var(--ink);\n153    border-radius: 999px;\n154    cursor: pointer;\n155    font-weight: 900;\n156    text-transform: uppercase;\n157    transition: .18s ease;\n158    display: inline-flex;\n159    align-items: center;\n160    justify-content: center;\n161    gap: 9px;\n162    padding: 13px 18px;\n163    border-width: 3px;\n164    background: var(--orange);\n165    color: white;\n166    box-shadow: 5px 5px 0 var(--ink);\n167  }\n168  \n169  .btn:hover {\n170    transform: translateY(-2px);\n171    box-shadow: 5px 5px 0 var(--ink);\n172  }"
      }
    ],
    "questions": [
      {
        "q": "لما أدوس Add to Cart إيه اللي بيحصل؟",
        "a": "الجافا بتلقط الزر من data-add-cart، تقرأ data-name و data-price، تضيف المنتج في freshShopCart داخل localStorage، وبعدها تحدث رقم الكارت وتطلع toast."
      },
      {
        "q": "ليه حاطط data-name و data-price؟",
        "a": "عشان أخلي HTML هو مصدر بيانات المنتج، والجافا تبقى reusable لكل المنتجات."
      }
    ]
  },
  {
    "id": "menu-page",
    "page": "menu.html",
    "kind": "page",
    "title": "صفحة المنيو: Search + Filter + Pagination",
    "summary": "أهم صفحة في المنيو. المستخدم يقدر يبحث، يفلتر حسب التصنيف، ويتنقل بين الصفحات، وكل ده من غير Backend.",
    "whatToSay": [
      "كل كارت أكلة عليه data-category و data-search، ودي هي البيانات اللي الجافا بتفلتر بيها.",
      "updateMenu هي الدالة الأساسية: بتقرأ البحث والتصنيف، تخفي كل الكروت، وتظهر المناسب بس.",
      "الـ pagination معمول بـ slice: كل صفحة بتعرض 6 كروت."
    ],
    "htmlHooks": [
      "data-menu-search على input البحث.",
      "data-category على أزرار الفلترة وكروت الأكل.",
      "data-food-card على كل كارت أكلة.",
      "data-search نص طويل يساعد البحث.",
      "data-menu-results هو container الكروت.",
      "data-page أزرار التقليب بين الصفحات."
    ],
    "cssUsed": [
      ".filters و .filter-btn: شكل أزرار الفلترة.",
      ".filter-btn.on: الزرار النشط.",
      ".dish-list.grid: Grid من 3 أعمدة.",
      ".dish.hide: display none لإخفاء الكارت.",
      ".dish:hover: حركة بسيطة عند الوقوف على الكارت."
    ],
    "jsUsed": [
      "initMenu(): يحضر state أولي للمنيو.",
      "updateMenu(next): يعمل بحث وفلترة و pagination.",
      "clickControl(): يتعامل مع ضغط أزرار category و page.",
      "input listener: لما تكتب في البحث يحدث المنيو مباشرة."
    ],
    "walkthrough": [
      {
        "code": "list.state = { cat: 'All', page: 1 };",
        "explain": "بنعمل حالة افتراضية: كل التصنيفات والصفحة الأولى."
      },
      {
        "code": "const word = ($('[data-menu-search]')?.value || '').toLowerCase();",
        "explain": "يجيب كلمة البحث، ولو مفيش input يرجع نص فاضي، ويحولها لحروف صغيرة."
      },
      {
        "code": "const shown = cards.filter(c => ...);",
        "explain": "يفلتر الكروت حسب التصنيف وكلمة البحث."
      },
      {
        "code": "shown.slice((state.page - 1) * 6, state.page * 6)",
        "explain": "يعرض 6 منتجات في الصفحة الواحدة."
      },
      {
        "code": "c.classList.add('hide') / remove('hide')",
        "explain": "يخفي كل الكروت الأول، وبعدها يظهر الكروت المطلوبة."
      }
    ],
    "snippets": [
      {
        "title": "HTML: search + filters",
        "code": "048  <div class=\"bar\">\n049  <div class=\"search\">\n050  <label for=\"search\">Search the menu</label>\n051  <input data-menu-search=\"\" id=\"search\" placeholder=\"Try: chicken, falafel, smoothie, cake...\"/>\n052  </div>\n053  </div>\n054  <div class=\"filters\">\n055  <button class=\"filter-btn on\" data-category=\"All\">All</button>\n056  <button class=\"filter-btn\" data-category=\"Salads\">Salads</button>\n057  <button class=\"filter-btn\" data-category=\"Bowls\">Bowls</button>\n058  <button class=\"filter-btn\" data-category=\"Wraps\">Wraps</button>\n059  <button class=\"filter-btn\" data-category=\"Drinks\">Drinks</button>\n060  <button class=\"filter-btn\" data-category=\"Desserts\">Desserts</button>\n061  <button class=\"filter-btn\" data-category=\"Sides\">Sides</button>\n062  </div>\n063  <p class=\"dish-count\">Explore the menu. All prices are in EGP.</p>\n064  <div class=\"dish-list grid\" data-menu-results=\"\">"
      },
      {
        "title": "HTML: مثال كارت أكلة",
        "code": "065  <article class=\"dish\" data-category=\"Salads\" data-food-card=\"\" data-search=\"salads vegan caesar crunch romaine, kale, toasted bread, sunflower seeds, and a light caesar dressing. chicken falafel smoothie cake salad wrap\">\n066  <figure aria-label=\"Vegan Caesar Crunch\" class=\"photo-frame\"><img alt=\"Fresh Rebel shop photo\" loading=\"lazy\" src=\"assets/img/WhatsApp Image 2026-04-30 at 7.14.07 PM (1).jpeg\"/></figure>\n067  <div>\n068  <span class=\"label\">Salads</span>\n069  <h3>Vegan Caesar Crunch</h3>\n070  <p>Romaine, kale, toasted bread, sunflower seeds, and a light Caesar dressing.</p>\n071  <div class=\"dish-info\"><strong>165 EGP</strong></div>\n072  <button class=\"mini-btn add-shop-btn\" data-add-cart=\"\" data-name=\"Vegan Caesar Crunch\" data-price=\"165\" type=\"button\">Add to Cart</button>\n073  </div>\n074  </article>"
      },
      {
        "title": "JS: initMenu و updateMenu",
        "code": "198  function initMenu() {\n199    const list = $('[data-menu-results]');\n200    if (!list) {\n201      return;\n202    }\n203    list.state = { cat: 'All', page: 1 };\n204    updateMenu();\n205  }\n\n352  function updateMenu(next) {\n353    const list = $('[data-menu-results]');\n354    if (!list) {\n355      return;\n356    }\n357    list.state = Object.assign(list.state || { cat: 'All', page: 1 }, next);\n358    const state = list.state;\n359    const cards = $$('[data-food-card]', list);\n360    const word = ($('[data-menu-search]')?.value || '').toLowerCase();\n361    const shown = cards.filter(c => (state.cat === 'All' || c.dataset.category === state.cat) && c.dataset.search.includes(word));\n362    const max = Math.max(1, Math.ceil(shown.length / 6));\n363    state.page = Math.min(state.page, max);\n364    list.className = 'dish-list grid';\n365    cards.forEach(c => c.classList.add('hide'));\n366    shown.slice((state.page - 1) * 6, state.page * 6).forEach(c => c.classList.remove('hide'));\n367    const pagination = $('[data-pagination]');\n368    if (pagination) {\n369      $$('[data-page]', pagination).forEach((button, i) => {\n370        const pageNumber = i + 1;\n371        button.dataset.page = pageNumber;\n372        button.textContent = pageNumber;\n373        button.hidden = pageNumber > max;\n374        button.classList.toggle('on', state.page === pageNumber);\n375      });\n376    }\n377  }"
      },
      {
        "title": "JS: كليك الفلتر والصفحات",
        "code": "331    if (cat) {\n332      $$('.filter-btn[data-category]').forEach(x => x.classList.remove('on'));\n333      cat.classList.add('on');\n334      const results = $('[data-menu-results]');\n335      if (results) {\n336        results.dataset.cat = cat.dataset.category;\n337        updateMenu({ cat: cat.dataset.category, page: 1 });\n338      }\n339    }\n340    if (page) {\n341      updateMenu({ page: Number(page.dataset.page) });\n342    }"
      },
      {
        "title": "CSS: المنيو والكروت",
        "code": "523  .filters {\n524    display: flex;\n525    flex-wrap: wrap;\n526    gap: 10px;\n527    margin: 12px 0;\n528  }\n529  \n530  .filter-btn {\n531    border: 2px solid var(--ink);\n532    border-radius: 999px;\n533    cursor: pointer;\n534    font-weight: 900;\n535    text-transform: uppercase;\n536    transition: .18s ease;\n537    padding: 10px 14px;\n538    background: var(--cream-2);\n539    color: var(--ink);\n540  }\n541  \n542  .night .filter-btn {\n543    background: #203b2a;\n544    color: var(--ink);\n545  }\n546  \n547  .filter-btn:hover {\n548    transform: translateY(-2px);\n549    box-shadow: 5px 5px 0 var(--ink);\n550  }\n551  \n552  .dish-count {\n553    font-weight: 900;\n554    color: var(--green-2);\n555  }\n556  \n557  .dish-list {\n558    display: grid;\n559    gap: 22px;\n560    margin-top: 22px;\n561  }\n562  \n563  .grid {\n564    grid-template-columns: repeat(3,1fr);\n565  }\n566  \n567  @media (max-width:900px) {\n568  \n569    .grid {\n570      grid-template-columns: 1fr;\n571    }\n572  }\n573  \n574  .dish {\n575    position: relative;\n576    overflow: hidden;\n577    padding: 24px;\n578    border: 3px solid var(--ink);\n579    border-radius: var(--radius);\n580    background: var(--paper);\n581    box-shadow: var(--shadow);\n582    transition: .18s ease;\n583  }\n584  \n585  .dish:hover {\n586    transform: translateY(-4px);\n587  }\n588  \n589  .dish h3 {\n590    margin: 12px 0 8px;\n591    font-family: var(--serif);\n592    font-size: 31px;\n593    line-height: 1.05;\n594  }\n595  \n596  .dish p {\n597    color: var(--muted);\n598  }\n599  \n600  .dish.hide {\n601    display: none;\n602  }\n603  \n604  .dish figure {\n605    margin: 0 0 18px;\n606    min-height: 340px;\n607    display: grid;\n608    place-items: center;\n609    border: 3px solid var(--ink);\n610    border-radius: 26px;\n611    background: var(--cream-2);\n612    font-size: 170px;\n613  }\n614  \n615  @media (max-width:900px) {\n616  \n617    .dish figure {\n618      min-height: 260px;\n619      font-size: 135px;\n620    }\n621  }\n622  \n623  .night .dish {\n624    background: #192b20;\n625  }\n626  \n627  .night .dish figure {\n628    background: linear-gradient(135deg,#243f2c,#132319);\n629  }\n630  \n631  .dish-info {\n632    display: flex;\n633    align-items: center;\n634    gap: 12px;\n635    flex-wrap: wrap;\n636    margin: 12px 0;\n637  }\n638  \n639  .dish-info strong {\n640    color: var(--orange);\n641    font-weight: 900;\n642    font-size: 22px;\n643  }\n644  \n645  .add-shop-btn {\n646    margin-top: 8px;\n647  }"
      }
    ],
    "questions": [
      {
        "q": "البحث شغال إزاي؟",
        "a": "كل كارت عليه data-search فيه كلمات مرتبطة بالأكلة. updateMenu بتقرأ قيمة input وتقارنها بـ c.dataset.search.includes(word)."
      },
      {
        "q": "الفلتر شغال إزاي؟",
        "a": "لما أدوس على زر category بحط قيمته في state.cat، وبعدها أظهر الكروت اللي data-category بتاعتها نفس القيمة."
      },
      {
        "q": "pagination معمول إزاي؟",
        "a": "بقسم النتائج بعد الفلترة باستخدام slice، وكل صفحة بتاخد 6 عناصر."
      }
    ]
  },
  {
    "id": "cart-page",
    "page": "cart.html",
    "kind": "page",
    "title": "صفحة الكارت: Table + Template + localStorage",
    "summary": "دي صفحة مهمة جدًا. بتقرأ الكارت من localStorage، ترسم الصفوف في جدول، وتسمح بتزويد وتقليل وحذف المنتجات.",
    "whatToSay": [
      "الكارت متخزن في localStorage كمصفوفة JSON باسم freshShopCart.",
      "بدل ما أبني HTML بسلاسل نصية، استخدمت template في HTML واستنسخته بـ cloneNode.",
      "كل تعديل في الكمية بيعيد حفظ الكارت ويرسم الجدول تاني."
    ],
    "htmlHooks": [
      "data-shop-items هو tbody اللي بنحط فيه المنتجات.",
      "cart-row-template هو شكل الصف الواحد.",
      "data-cart-plus و data-cart-minus لتغيير الكمية.",
      "data-cart-remove لحذف صف.",
      "data-shop-total لإجمالي السعر.",
      "data-shop-checkout لفتح الريسيت.",
      "data-clear-cart لمسح الكارت."
    ],
    "cssUsed": [
      ".table-box: إطار حوالين الجدول ومعاه overflow-x للموبايل.",
      ".cart-table: جدول كامل العرض.",
      ".qty: يخلي أزرار + و - جنب الكمية.",
      ".msg.show: تظهر رسالة الكارت فاضي.",
      ".pop.show / .receiptmodal.show: تظهر مودال الريسيت."
    ],
    "jsUsed": [
      "getCart() و saveCart(): قراءة وكتابة الكارت.",
      "addItem(): إضافة منتج أو زيادة كميته لو موجود.",
      "changeItem(): زيادة أو تقليل الكمية.",
      "removeItem(): حذف المنتج.",
      "drawCart(): رسم الجدول.",
      "receipt(): بناء فاتورة وعرضها."
    ],
    "walkthrough": [
      {
        "code": "const items = getCart();",
        "explain": "نجيب المنتجات من localStorage بعد تنظيفها."
      },
      {
        "code": "const total = items.reduce((t, x) => t + parsePrice(x.price) * x.qty, 0);",
        "explain": "نحسب الإجمالي بضرب سعر كل منتج في كميته."
      },
      {
        "code": "const row = template.content.firstElementChild.cloneNode(true);",
        "explain": "ننسخ صف جاهز من template بدل ما نكتب HTML string."
      },
      {
        "code": "body.replaceChildren(...rows);",
        "explain": "نمسح الصفوف القديمة ونحط الصفوف الجديدة."
      },
      {
        "code": "items.splice(i, 1);",
        "explain": "يحذف عنصر من المصفوفة حسب index."
      }
    ],
    "snippets": [
      {
        "title": "HTML: جدول الكارت والـ template",
        "code": "048  <p class=\"msg\" data-shop-empty=\"\">Your cart is empty. Pick something from the menu and it will show up here.</p>\n049  <div class=\"table-box\">\n050  <table class=\"cart-table\">\n051  <caption class=\"caption-visually-hidden\">Fresh Rebel order summary table with item price quantity total and remove actions.</caption>\n052  <colgroup>\n053  <col span=\"1\"/>\n054  <col span=\"1\"/>\n055  <col span=\"1\"/>\n056  <col span=\"1\"/>\n057  <col span=\"1\"/>\n058  </colgroup>\n059  <thead>\n060  <tr>\n061  <th scope=\"col\">Item</th>\n062  <th scope=\"col\">Price</th>\n063  <th scope=\"col\">Qty</th>\n064  <th scope=\"col\">Total</th>\n065  <th scope=\"col\">Remove</th>\n066  </tr>\n067  </thead>\n068  <tbody data-shop-items=\"\"></tbody>\n069  <template id=\"cart-row-template\">\n070  <tr>\n071  <td data-cart-item-name=\"\"></td>\n072  <td data-cart-item-price=\"\"></td>\n073  <td>\n074  <span class=\"qty\">\n075  <button data-cart-minus=\"\" type=\"button\">-</button>\n076  <strong data-cart-item-qty=\"\"></strong>\n077  <button data-cart-plus=\"\" type=\"button\">+</button>\n078  </span>\n079  </td>\n080  <td data-cart-item-total=\"\"></td>\n081  <td>\n082  <button class=\"mini-btn\" data-cart-remove=\"\" type=\"button\">Remove</button>\n083  </td>\n084  </tr>\n085  </template>\n086  <tfoot>\n087  <tr>\n088  <th colspan=\"3\" scope=\"row\">Grand Total</th>\n089  <td colspan=\"2\" data-shop-total=\"\">0 EGP</td>\n090  </tr>\n091  </tfoot>\n092  </table>\n093  </div>\n094  <div class=\"hero-btns cart-actions\">\n095  <button class=\"btn\" data-shop-checkout=\"\" type=\"button\">Checkout</button>\n096  <button class=\"btn light\" data-clear-cart=\"\" type=\"button\">Clear Cart</button>\n097  <a class=\"btn green\" href=\"menu.html\">Back to Menu</a>"
      },
      {
        "title": "JS: تنظيف وحفظ الكارت",
        "code": "035  function parsePrice(value) {\n036    if (typeof value === 'number' && Number.isFinite(value)) {\n037      return value;\n038    }\n039    const cleaned = String(value || '').replace(/,/g, '').match(/\\d+(?:\\.\\d+)?/);\n040    return cleaned ? Number(cleaned[0]) : 0;\n041  }\n042  function normalizeCartItems(items) {\n043    return (Array.isArray(items) ? items : [])\n044      .map(x => ({\n045        name: String(x.name || 'Item').trim(),\n046        price: parsePrice(x.price),\n047        qty: Math.max(1, parseInt(x.qty, 10) || 1)\n048      }))\n049      .filter(x => x.name && x.price > 0);\n050  }\n051  function getCart() {\n052    return normalizeCartItems(get('freshShopCart'));\n053  }\n054  function saveCart(items) {\n055    set('freshShopCart', normalizeCartItems(items));\n056  }"
      },
      {
        "title": "JS: add/change/remove/update count",
        "code": "082  function addItem(name, price) {\n083    const unitPrice = parsePrice(price);\n084    if (!name || !unitPrice) {\n085      toast('Could not add this item. Please try again.');\n086      return;\n087    }\n088    const items = getCart();\n089    const found = items.find(x => x.name === name);\n090    if (found) {\n091      found.qty += 1;\n092      found.price = unitPrice;\n093    }\n094    else {\n095      items.push({ name, price: unitPrice, qty: 1 });\n096    }\n097    saveCart(items);\n098    drawCart();\n099    updateCount();\n100    toast(name + ' added to your order.');\n101  }\n102  function changeItem(index, step) {\n103    const items = getCart();\n104    const i = Number(index);\n105    if (!items[i]) {\n106      return;\n107    }\n108    items[i].qty += Number(step);\n109    if (items[i].qty < 1) {\n110      items.splice(i, 1);\n111    }\n112    saveCart(items);\n113    drawCart();\n114    updateCount();\n115  }\n116  function removeItem(index) {\n117    const items = getCart();\n118    const i = Number(index);\n119    if (!items[i]) {\n120      return;\n121    }\n122    items.splice(i, 1);\n123    saveCart(items);\n124    drawCart();\n125    updateCount();\n126  }\n127  function updateCount() {\n128    const count = getCart().reduce((t, x) => t + x.qty, 0);\n129    $$('[data-cart-count]').forEach(x => {\n130      x.textContent = count;\n131      x.classList.toggle('show', count > 0);\n132    });"
      },
      {
        "title": "JS: drawCart و receipt",
        "code": "134  function drawCart() {\n135    const body = $('[data-shop-items]');\n136    if (!body) {\n137      return;\n138    }\n139    const items = getCart();\n140    saveCart(items);\n141    const total = items.reduce((t, x) => t + parsePrice(x.price) * x.qty, 0);\n142    $('[data-shop-empty]')?.classList.toggle('show', items.length === 0);\n143    const totalBox = $('[data-shop-total]');\n144    if (totalBox) {\n145      totalBox.textContent = money(total);\n146    }\n147    const template = $('#cart-row-template');\n148    if (!template) {\n149      return;\n150    }\n151    const rows = items.map((x, i) => {\n152      const row = template.content.firstElementChild.cloneNode(true);\n153      $('[data-cart-item-name]', row).textContent = x.name;\n154      $('[data-cart-item-price]', row).textContent = money(x.price);\n155      $('[data-cart-item-qty]', row).textContent = x.qty;\n156      $('[data-cart-item-total]', row).textContent = money(parsePrice(x.price) * x.qty);\n157      $('[data-cart-minus]', row).dataset.cartMinus = i;\n158      $('[data-cart-plus]', row).dataset.cartPlus = i;\n159      $('[data-cart-remove]', row).dataset.cartRemove = i;\n160      return row;\n161    });\n162    body.replaceChildren(...rows);\n163  }\n164  function receipt() {\n165    const items = getCart();\n166    if (!items.length) {\n167      return alert('Your cart is empty. Pick something from the menu first.');\n168    }\n169    const total = items.reduce((t, x) => t + parsePrice(x.price) * x.qty, 0);\n170    const box = $('[data-receipt]');\n171    const lineTemplate = $('#receipt-line-template');\n172    const totalTemplate = $('#receipt-total-template');\n173    if (!box || !lineTemplate || !totalTemplate) {\n174      return alert('Total: ' + money(total));\n175    }\n176    const lines = items.map(x => {\n177      const line = lineTemplate.content.firstElementChild.cloneNode(true);\n178      $('[data-receipt-name]', line).textContent = x.name;\n179      $('[data-receipt-qty]', line).textContent = x.qty;\n180      $('[data-receipt-line-total]', line).textContent = money(parsePrice(x.price) * x.qty);\n181      return line;\n182    });\n183    const totalLine = totalTemplate.content.cloneNode(true);\n184    $('[data-receipt-total]', totalLine).textContent = money(total);\n185    box.replaceChildren(...lines, totalLine);\n186    $('[data-modal]')?.classList.add('show');\n187  }"
      },
      {
        "title": "CSS: جدول الكارت",
        "code": "705  .table-box {\n706    position: relative;\n707    overflow-x: auto;\n708    padding: 24px;\n709    border: 3px solid var(--ink);\n710    border-radius: var(--radius);\n711    background: var(--paper);\n712    box-shadow: var(--shadow);\n713    transition: .18s ease;\n714  }\n715  \n716  .night .table-box {\n717    background: #192b20;\n718  }\n719  \n720  .cart-table {\n721    width: 100%;\n722    border-collapse: collapse;\n723    overflow: hidden;\n724  }\n725  \n726  .cart-table th {\n727    padding: 14px;\n728    border-bottom: 2px solid var(--line);\n729    text-align: left;\n730    background: var(--cream-2);\n731    font-weight: 900;\n732  }\n733  \n734  .cart-table td {\n735    padding: 14px;\n736    border-bottom: 2px solid var(--line);\n737    text-align: left;\n738  }\n739  \n740  .cart-table tfoot td {\n741    background: var(--cream-2);\n742    font-weight: 900;\n743  }\n744  \n745  .night .cart-table th {\n746    background: #203b2a;\n747  }\n748  \n749  .night .cart-table tfoot td {\n750    background: #203b2a;\n751  }\n752  \n753  .qty {\n754    display: inline-flex;\n755    align-items: center;\n756    gap: 8px;\n757  }\n758  \n759  .qty button {\n760    width: 30px;\n761    height: 30px;\n762    border: 2px solid var(--ink);\n763    border-radius: 50%;\n764    background: var(--yellow);\n765    font-weight: 900;\n766    cursor: pointer;\n767  }\n768  \n769  .cart-actions {\n770    margin-top: 25px;\n771  }\n772  \n773  .green {\n774    background: var(--green);\n775    color: var(--cream-2);\n776  }"
      }
    ],
    "questions": [
      {
        "q": "ليه استخدمت template؟",
        "a": "عشان الصف شكله يبقى في HTML semantic، والجافا بس تنسخه وتملأ البيانات. ده أنضف من innerHTML."
      },
      {
        "q": "إيه اللي بيحصل لما الكمية توصل صفر؟",
        "a": "changeItem بتقلل qty، ولو بقت أقل من 1 بتعمل splice وتحذف المنتج من المصفوفة."
      },
      {
        "q": "الكارت بيروح فين بعد الريفريش؟",
        "a": "بيفضل موجود لأننا حفظناه في localStorage تحت اسم freshShopCart."
      }
    ]
  },
  {
    "id": "reservation-page",
    "page": "reservation.html",
    "kind": "page",
    "title": "صفحة الحجز: أهم صفحة للفورم والـ validation",
    "summary": "دي صفحة الحجز. فيها فورم فيه name, people, phone, date, time. أهم حاجة هنا custom validation من الجافا سكريبت بدون الاعتماد على HTML5 validation.",
    "whatToSay": [
      "الفورم عليه data-fresh-form عشان الجافا تعرف إن الفورم ده يتراجع بـ custom validation.",
      "أنا حاطط novalidate وكمان في start بعمل f.noValidate = true عشان أقفل validation الافتراضي للمتصفح.",
      "كل input عليه data attributes توضح قواعد التحقق: required, phone, min, date not past.",
      "لو الحقل غلط، الجافا تضيف class bad على parent fieldbox، والـ CSS يظهر errorline ويغير لون البوردر."
    ],
    "htmlHooks": [
      "formpanel: Grid للفورم.",
      "fieldbox: container لكل label + input + error.",
      "widefield: يخلي حقل الاسم واخد عرض الفورم كله.",
      "data-required='true': الحقل لازم يتملأ.",
      "data-min='1': عدد الأشخاص لازم يبقى واحد أو أكتر.",
      "data-type='phone': يطبق Regex رقم موبايل.",
      "data-date-not-past: يمنع تاريخ قديم.",
      "data-form-message: مكان رسالة Table reserved successfully."
    ],
    "cssUsed": [
      ".splitlayout: يقسم الصفحة بين الفورم و Notes.",
      ".panel: كارت كبير للفورم أو الملاحظات.",
      ".formpanel: grid من عمودين.",
      ".fieldbox: ترتيب label/input/error.",
      ".fieldbox.bad input: يخلي البوردر برتقالي عند الخطأ.",
      ".fieldbox.bad .errorline: يظهر رسالة الخطأ.",
      ".formnotice.show: يظهر رسالة النجاح بعد الحجز."
    ],
    "jsUsed": [
      "initDate(): يحط minimum date النهارده على input التاريخ.",
      "checkField(input): يراجع كل input حسب data attributes.",
      "sendForm(form): يجمع نتيجة كل الحقول، يحفظ سجل بسيط، ويظهر رسالة النجاح.",
      "input event: يراجع الحقل أثناء الكتابة.",
      "submit event: يمنع reload ويشغل sendForm."
    ],
    "walkthrough": [
      {
        "code": "<form class=\"formpanel\" data-fresh-form data-success=\"Table reserved successfully.\" novalidate>",
        "explain": "ده بيقول للجافا: الفورم ده يتفحص custom، ولو تمام اعرض رسالة النجاح دي."
      },
      {
        "code": "<input data-min=\"1\" data-required=\"true\" type=\"number\">",
        "explain": "حقل عدد الأشخاص مطلوب ومينفعش يكون أقل من 1."
      },
      {
        "code": "<input data-date-not-past data-required=\"true\" type=\"date\">",
        "explain": "ده الحقل اللي initDate هيمسكه ويحط له min بتاريخ النهارده."
      },
      {
        "code": "const ok = $$('input, textarea, select', form).map(checkField).every(Boolean);",
        "explain": "يراجع كل الحقول، ولو كلهم true يبقى الفورم صحيح."
      },
      {
        "code": "input.closest('.input-box, .fieldbox')?.classList.toggle('bad', !ok);",
        "explain": "لو غلط يضيف bad على fieldbox، ولو صح يشيلها."
      }
    ],
    "snippets": [
      {
        "title": "HTML: فورم الحجز بالكامل",
        "code": "046  <section class=\"contentarea\">\n047  <div class=\"pagewrap splitlayout\">\n048  <article class=\"panel\">\n049  <h3>Reserve Table</h3>\n050  <form class=\"formpanel\" data-fresh-form=\"\" data-success=\"Table reserved successfully.\" novalidate=\"\">\n051  <div class=\"fieldbox widefield\">\n052  <label>Name</label>\n053  <input data-required=\"true\" name=\"name\" placeholder=\"Your name\"/>\n054  <span class=\"errorline\">Name is required.</span>\n055  </div>\n056  <div class=\"fieldbox\">\n057  <label>Number of People</label>\n058  <input data-min=\"1\" data-required=\"true\" min=\"1\" name=\"people\" placeholder=\"2\" type=\"number\"/>\n059  <span class=\"errorline\">Choose at least 1 person.</span>\n060  </div>\n061  <div class=\"fieldbox\">\n062  <label>Phone</label>\n063  <input data-required=\"true\" data-type=\"phone\" name=\"phone\" placeholder=\"0100 250 4040\"/>\n064  <span class=\"errorline\">Enter a valid phone.</span>\n065  </div>\n066  <div class=\"fieldbox\">\n067  <label>Date</label>\n068  <input data-date-not-past=\"\" data-required=\"true\" name=\"date\" type=\"date\"/>\n069  <span class=\"errorline\">Old dates are not allowed.</span>\n070  </div>\n071  <div class=\"fieldbox\">\n072  <label>Time</label>\n073  <input data-required=\"true\" name=\"time\" type=\"time\"/>\n074  <span class=\"errorline\">Choose a time.</span>\n075  </div>\n076  <button class=\"actionbutton\" type=\"submit\">Reserve Now</button>\n077  </form>\n078  <p class=\"formnotice\" data-form-message=\"\"></p>\n079  </article>\n080  <aside class=\"panel\">\n081  <span class=\"taglabel\">Table Notes</span>\n082  <h3>Good to know</h3>\n083  <p>We hold tables for 15 minutes. For more than 8 guests, message us on WhatsApp: 0100 250 4040 before booking.</p>\n084  <p>Fridays fill up fastest, especially after 7 PM.</p>\n085  </aside>"
      },
      {
        "title": "JS: checkField سطر بسطر",
        "code": "207  function checkField(input) {\n208    const value = input.value.trim();\n209    let ok = true;\n210    if (input.dataset.required === 'true' && !value) {\n211      ok = false;\n212    }\n213    if (input.dataset.type === 'email' && value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {\n214      ok = false;\n215    }\n216    if (input.dataset.type === 'phone' && value && !/^[0-9+\\-\\s]{8,}$/.test(value)) {\n217      ok = false;\n218    }\n219    if (input.dataset.match) {\n220      const original = $(input.dataset.match);\n221      if (original && value !== original.value.trim()) {\n222        ok = false;\n223      }\n224    }\n225    if (input.dataset.min && Number(value) < Number(input.dataset.min)) {\n226      ok = false;\n227    }\n228    input.closest('.input-box, .fieldbox')?.classList.toggle('bad', !ok);\n229    return ok;\n230  }"
      },
      {
        "title": "JS: sendForm عند submit",
        "code": "231  function sendForm(form) {\n232    const ok = $$('input, textarea, select', form).map(checkField).every(Boolean);\n233    if (!ok) {\n234      return;\n235    }\n236    const records = get('freshFormRecords');\n237    const formPage = location.pathname.split('/').pop();\n238    records.push({ page: formPage, time: new Date().toLocaleString() });\n239    set('freshFormRecords', records.slice(-20));\n240    sessionStorage.setItem('freshLastSubmittedForm', formPage);\n241    setCookie('freshLastFormPage', formPage);\n242    const msg = $('[data-form-message]', form.parentElement) || $('[data-form-message]');\n243    if (msg) {\n244      msg.textContent = form.dataset.success || 'Thanks — we got it.';\n245      msg.classList.add('show');\n246    }\n247    form.reset();\n248  }"
      },
      {
        "title": "JS: منع التاريخ القديم",
        "code": "266  function initDate() {\n267    const input = $('[data-date-not-past]');\n268    if (!input) {\n269      return;\n270    }\n271    const today = new Date().toISOString().split('T')[0];\n272    input.min = today;\n273    input.addEventListener('input', () => input.closest('.input-box, .fieldbox')?.classList.toggle('bad', input.value < today));\n274  }"
      },
      {
        "title": "JS: أحداث input و submit",
        "code": "403    $$('[data-fresh-form]').forEach(f => f.noValidate = true);\n404    document.addEventListener('click', clickControl);\n405    document.addEventListener('input', e => {\n406      if (e.target.matches('[data-menu-search]')) updateMenu({ page: 1 });\n407      if (e.target.matches('input, textarea, select')) checkField(e.target);\n408    });\n409    document.addEventListener('submit', e => {\n410      if (!e.target.matches('[data-fresh-form]')) {\n411        return;\n412      }\n413      e.preventDefault();\n414      sendForm(e.target);\n415    });"
      },
      {
        "title": "CSS: شكل فورم الحجز والأخطاء",
        "code": "2037  .splitlayout {\n2038    display: grid;\n2039    grid-template-columns: 1fr 1fr;\n2040    gap: 28px;\n2041    align-items: center;\n2042  }\n2043  \n2044  @media (max-width:900px) {\n2045  \n2046    .splitlayout {\n2047      grid-template-columns: 1fr;\n2048    }\n\n2114  .formnotice {\n2115    font-weight: 800;\n2116    color: var(--green-2);\n2117    display: none;\n2118    margin-top: 16px;\n2119    padding: 12px 14px;\n2120    border: 2px solid var(--ink);\n2121    border-radius: 18px;\n2122    background: var(--cream-2);\n2123  }\n2124  \n2125  .night .formnotice {\n2126    background: #203b2a;\n2127  }\n2128  \n2129  .formnotice.show {\n2130    display: block;\n2131  }\n2132  \n2133  .formpanel {\n2134    display: grid;\n2135    grid-template-columns: 1fr 1fr;\n2136    gap: 15px;\n2137  }\n2138  \n2139  @media (max-width:900px) {\n2140  \n2141    .formpanel {\n2142      grid-template-columns: 1fr;\n2143    }\n2144  }\n2145  \n2146  .formpanel .actionbutton {\n2147    grid-column: 1 / -1;\n2148  }\n2149  \n2150  .formpanel .formnotice {\n2151    grid-column: 1 / -1;\n2152  }\n2153  \n2154  .formpanel .fieldbox {\n2155    min-width: 0;\n2156  }\n2157  \n2158  .fieldbox {\n2159    display: grid;\n2160    gap: 7px;\n2161  }\n2162  \n2163  .night .fieldbox input {\n2164    background: #203b2a;\n2165    color: var(--ink);\n2166  }\n2167  \n2168  .night .fieldbox textarea {\n2169    background: #203b2a;\n2170    color: var(--ink);\n2171  }\n2172  \n2173  .night .fieldbox select {\n2174    background: #203b2a;\n2175    color: var(--ink);\n2176  }\n2177  \n2178  .fieldbox label {\n2179    font-weight: 900;\n2180  }\n2181  \n2182  .fieldbox input {\n2183    width: 100%;\n2184    border: 3px solid var(--ink);\n2185    border-radius: 18px;\n2186    padding: 14px 15px;\n2187    background: var(--paper);\n2188    color: var(--ink);\n2189    font-size: 16px;\n2190    outline: none;\n2191  }\n2192  \n2193  .fieldbox textarea {\n2194    width: 100%;\n2195    border: 3px solid var(--ink);\n2196    border-radius: 18px;\n2197    padding: 14px 15px;\n2198    background: var(--paper);\n2199    color: var(--ink);\n2200    font-size: 16px;\n2201    outline: none;\n2202  }\n2203  \n2204  .fieldbox select {\n2205    width: 100%;\n2206    border: 3px solid var(--ink);\n2207    border-radius: 18px;\n2208    padding: 14px 15px;\n2209    background: var(--paper);\n2210    color: var(--ink);\n2211    font-size: 16px;\n2212    outline: none;\n2213  }\n2214  \n2215  .fieldbox input:focus {\n2216    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2217  }\n2218  \n2219  .fieldbox textarea:focus {\n2220    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2221  }\n2222  \n2223  .fieldbox select:focus {\n2224    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2225  }\n2226  \n2227  .fieldbox.bad input {\n2228    border-color: var(--orange);\n2229  }\n2230  \n2231  .fieldbox.bad textarea {\n2232    border-color: var(--orange);\n2233  }\n2234  \n2235  .fieldbox.bad select {\n2236    border-color: var(--orange);\n2237  }\n2238  \n2239  .fieldbox.bad .errorline {\n2240    display: block;\n2241  }\n2242  \n2243  .widefield {\n2244    grid-column: 1 / -1;\n2245  }\n2246  \n2247  .errorline {\n2248    display: none;\n2249    color: var(--orange);\n2250    font-size: 13px;\n2251    font-weight: 800;\n2252  }"
      }
    ],
    "questions": [
      {
        "q": "قولي validation في reservation شغال إزاي؟",
        "a": "عند submit بمنع الإرسال الطبيعي، أجيب كل inputs، أشغل checkField عليهم. checkField تقرأ data-required و data-type و data-min، ولو في خطأ تضيف bad على fieldbox فتظهر errorline. لو كله صح sendForm تحفظ record وتظهر رسالة النجاح."
      },
      {
        "q": "ليه مستخدم novalidate؟",
        "a": "عشان المتصفح ميطلعش رسائله الافتراضية، وأنا أتحكم في شكل ورسالة الخطأ بنفسي بالـ JS و CSS."
      },
      {
        "q": "إزاي منعت التاريخ القديم؟",
        "a": "initDate بتجيب تاريخ النهارده بـ new Date().toISOString().split('T')[0] وتحطه input.min، وكمان تراجع لو المستخدم اختار تاريخ أقدم."
      },
      {
        "q": "إيه وظيفة fieldbox؟",
        "a": "ده container لكل حقل. الجافا تضيف عليه class bad، والـ CSS من خلاله يغير لون input ويظهر errorline."
      }
    ]
  },
  {
    "id": "login-page",
    "page": "login.html",
    "kind": "page",
    "title": "صفحة Login: Form validation بأسماء كلاسات طبيعية",
    "summary": "صفحة الدخول شبه الحجز لكن أبسط. فيها email و password، والكلاسات فيها متسمية كلمات واضحة زي formpanel و fieldbox و actionbutton.",
    "whatToSay": [
      "صفحة login بتستخدم نفس validation العام، لكن القواعد أقل: email required + type email، و password required.",
      "غيرنا أسماء الكلاسات لأسماء طبيعية بدون شرطات كتير: headerbar, formpanel, fieldbox, actionbutton.",
      "الـ JS مش مربوط بالكلاسات دي بشكل أساسي؛ هو مربوط بـ data-fresh-form و data-required."
    ],
    "htmlHooks": [
      "data-fresh-form على الفورم.",
      "data-success='Logged in successfully.' رسالة النجاح.",
      "data-type='email' على حقل الإيميل.",
      "data-required='true' على الإيميل والباسورد.",
      "data-form-message مكان ظهور رسالة النجاح."
    ],
    "cssUsed": [
      ".headerbar و .topinner للهيدر في صفحات login/reservation.",
      ".formpanel و .fieldbox للفورم.",
      ".errorline للرسالة المخفية.",
      ".actionbutton للزر.",
      ".fieldbox.bad input لإظهار الخطأ."
    ],
    "jsUsed": [
      "checkField(): يراجع required والإيميل regex.",
      "sendForm(): يظهر رسالة النجاح ويمسح الفورم.",
      "start(): يقفل HTML5 validation لكل data-fresh-form."
    ],
    "walkthrough": [
      {
        "code": "<input data-required=\"true\" data-type=\"email\" name=\"email\">",
        "explain": "الجافا هتتأكد إن الإيميل مش فاضي وشكله فيه @ ودومين."
      },
      {
        "code": "<input data-required=\"true\" name=\"password\" type=\"password\">",
        "explain": "مطلوب يكون فيه قيمة، لكن مفيش شرط طول معين في الكود الحالي."
      },
      {
        "code": "form.reset();",
        "explain": "بعد النجاح يفضي الفورم."
      }
    ],
    "snippets": [
      {
        "title": "HTML: فورم login",
        "code": "046  <section class=\"contentarea\">\n047  <div class=\"pagewrap splitlayout\">\n048  <div class=\"callout\">\n049  <h2>Welcome back.<br/>Order faster.</h2>\n050  <p>Your account keeps your details ready, so every order feels quick and easy.</p>\n051  </div>\n052  <article class=\"panel\">\n053  <h3>Customer Login</h3>\n054  <form class=\"formpanel\" data-fresh-form=\"\" data-success=\"Logged in successfully.\" novalidate=\"\">\n055  <div class=\"fieldbox widefield\">\n056  <label>Email</label>\n057  <input data-required=\"true\" data-type=\"email\" name=\"email\" placeholder=\"name@example.com\"/>\n058  <span class=\"errorline\">Please enter a valid email with @.</span>\n059  </div>\n060  <div class=\"fieldbox widefield\">\n061  <label>Password</label>\n062  <input data-required=\"true\" name=\"password\" placeholder=\"Password\" type=\"password\"/>\n063  <span class=\"errorline\">Password is required.</span>\n064  </div>\n065  <button class=\"actionbutton\" type=\"submit\">Login</button>\n066  </form>\n067  <p class=\"formnotice\" data-form-message=\"\"></p>\n068  <p class=\"formhint\">New here? <a href=\"signup.html\">Create an account.</a></p>"
      },
      {
        "title": "JS: validation المستخدم في Login",
        "code": "207  function checkField(input) {\n208    const value = input.value.trim();\n209    let ok = true;\n210    if (input.dataset.required === 'true' && !value) {\n211      ok = false;\n212    }\n213    if (input.dataset.type === 'email' && value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {\n214      ok = false;\n215    }\n216    if (input.dataset.type === 'phone' && value && !/^[0-9+\\-\\s]{8,}$/.test(value)) {\n217      ok = false;\n218    }\n219    if (input.dataset.match) {\n220      const original = $(input.dataset.match);\n221      if (original && value !== original.value.trim()) {\n222        ok = false;\n223      }\n224    }\n225    if (input.dataset.min && Number(value) < Number(input.dataset.min)) {\n226      ok = false;\n227    }\n228    input.closest('.input-box, .fieldbox')?.classList.toggle('bad', !ok);\n229    return ok;\n230  }\n231  function sendForm(form) {\n232    const ok = $$('input, textarea, select', form).map(checkField).every(Boolean);\n233    if (!ok) {\n234      return;\n235    }\n236    const records = get('freshFormRecords');\n237    const formPage = location.pathname.split('/').pop();\n238    records.push({ page: formPage, time: new Date().toLocaleString() });\n239    set('freshFormRecords', records.slice(-20));\n240    sessionStorage.setItem('freshLastSubmittedForm', formPage);\n241    setCookie('freshLastFormPage', formPage);\n242    const msg = $('[data-form-message]', form.parentElement) || $('[data-form-message]');\n243    if (msg) {\n244      msg.textContent = form.dataset.success || 'Thanks — we got it.';\n245      msg.classList.add('show');\n246    }\n247    form.reset();\n248  }"
      },
      {
        "title": "CSS: كلاسات login/reservation",
        "code": "2285  .headerbar {\n2286    position: sticky;\n2287    top: 0;\n2288    z-index: 60;\n2289    background: rgba(246,234,208,.92);\n2290    border-bottom: 2px solid var(--line);\n2291    backdrop-filter: blur(10px);\n2292  }\n2293  \n2294  .night .headerbar {\n2295    background: rgba(7,18,13,.92);\n2296  }\n2297  \n2298  .topinner {\n2299    min-height: 82px;\n2300    display: flex;\n2301    align-items: center;\n2302    justify-content: space-between;\n2303    gap: 20px;\n2304  }\n2305  \n2306  @media (max-width:560px) {\n2307  \n2308    .topinner {\n2309      min-height: 72px;\n2310    }\n2311  }\n2312  \n2313  .brandlogo {\n2314    display: flex;\n2315    align-items: center;\n2316    gap: 10px;\n2317    font-family: var(--headline);\n2318    font-size: 31px;\n2319    text-transform: uppercase;\n2320    letter-spacing: .8px;\n2321    line-height: 1;\n2322  }\n2323  \n2324  @media (max-width:560px) {\n\n2133  .formpanel {\n2134    display: grid;\n2135    grid-template-columns: 1fr 1fr;\n2136    gap: 15px;\n2137  }\n2138  \n2139  @media (max-width:900px) {\n2140  \n2141    .formpanel {\n2142      grid-template-columns: 1fr;\n2143    }\n2144  }\n2145  \n2146  .formpanel .actionbutton {\n2147    grid-column: 1 / -1;\n2148  }\n2149  \n2150  .formpanel .formnotice {\n2151    grid-column: 1 / -1;\n2152  }\n2153  \n2154  .formpanel .fieldbox {\n2155    min-width: 0;\n2156  }\n2157  \n2158  .fieldbox {\n2159    display: grid;\n2160    gap: 7px;\n2161  }\n2162  \n2163  .night .fieldbox input {\n2164    background: #203b2a;\n2165    color: var(--ink);\n2166  }\n2167  \n2168  .night .fieldbox textarea {\n2169    background: #203b2a;\n2170    color: var(--ink);\n2171  }\n2172  \n2173  .night .fieldbox select {\n2174    background: #203b2a;\n2175    color: var(--ink);\n2176  }\n2177  \n2178  .fieldbox label {\n2179    font-weight: 900;\n2180  }\n2181  \n2182  .fieldbox input {\n2183    width: 100%;\n2184    border: 3px solid var(--ink);\n2185    border-radius: 18px;\n2186    padding: 14px 15px;\n2187    background: var(--paper);\n2188    color: var(--ink);\n2189    font-size: 16px;\n2190    outline: none;\n2191  }\n2192  \n2193  .fieldbox textarea {\n2194    width: 100%;\n2195    border: 3px solid var(--ink);\n2196    border-radius: 18px;\n2197    padding: 14px 15px;\n2198    background: var(--paper);\n2199    color: var(--ink);\n2200    font-size: 16px;\n2201    outline: none;\n2202  }\n2203  \n2204  .fieldbox select {\n2205    width: 100%;\n2206    border: 3px solid var(--ink);\n2207    border-radius: 18px;\n2208    padding: 14px 15px;\n2209    background: var(--paper);\n2210    color: var(--ink);\n2211    font-size: 16px;\n2212    outline: none;\n2213  }\n2214  \n2215  .fieldbox input:focus {\n2216    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2217  }\n2218  \n2219  .fieldbox textarea:focus {\n2220    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2221  }\n2222  \n2223  .fieldbox select:focus {\n2224    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n2225  }\n2226  \n2227  .fieldbox.bad input {\n2228    border-color: var(--orange);\n2229  }\n2230  \n2231  .fieldbox.bad textarea {\n2232    border-color: var(--orange);\n2233  }\n2234  \n2235  .fieldbox.bad select {\n2236    border-color: var(--orange);\n2237  }\n2238  \n2239  .fieldbox.bad .errorline {\n2240    display: block;\n2241  }\n2242  \n2243  .widefield {\n2244    grid-column: 1 / -1;\n2245  }\n2246  \n2247  .errorline {\n2248    display: none;\n2249    color: var(--orange);\n2250    font-size: 13px;\n2251    font-weight: 800;\n2252  }"
      }
    ],
    "questions": [
      {
        "q": "هل login بيعمل تسجيل دخول حقيقي؟",
        "a": "لا، مفيش backend. هو بيطبق custom validation ويظهر رسالة نجاح كجزء من متطلبات الفورم والجافا."
      },
      {
        "q": "ليه ال JS مش بيستخدم class formpanel مباشرة؟",
        "a": "عشان data-fresh-form هو العلامة الوظيفية. الكلاس للستايل فقط."
      }
    ]
  },
  {
    "id": "signup-page",
    "page": "signup.html",
    "kind": "page",
    "title": "صفحة Sign Up: Confirm password + select required",
    "summary": "صفحة إنشاء الحساب فيها قواعد أكثر من login: اسم، موبايل، إيميل، باسورد، تأكيد باسورد، واختيار favorite category.",
    "whatToSay": [
      "أهم حاجة في signup هي data-match، لأنها بتخلي confirm password يطابق password الأصلي.",
      "select عليه data-required، فلو المستخدم ما اختارش category الفورم يرفض.",
      "نفس checkField العامة كفاية لكل القواعد دي بفضل data attributes."
    ],
    "htmlHooks": [
      "id='signup-password' على حقل الباسورد الأصلي.",
      "data-match='#signup-password' على confirm password.",
      "data-type='phone' لمراجعة رقم الهاتف.",
      "data-type='email' لمراجعة الإيميل.",
      "select data-required لاختيار Favorite category."
    ],
    "cssUsed": [
      ".form-box و .input-box: نسخة الفورم العامة في باقي الصفحات.",
      ".wide: يخلي الحقل ياخد عرض كامل.",
      ".input-box.bad input/select: يظهر الخطأ.",
      ".err: رسالة الخطأ المخفية.",
      ".msg.show: رسالة النجاح."
    ],
    "jsUsed": [
      "checkField(): يراجع match من خلال input.dataset.match.",
      "sendForm(): يحفظ آخر submit في sessionStorage و cookie.",
      "input event: يراجع الحقول أثناء الكتابة."
    ],
    "walkthrough": [
      {
        "code": "const original = $(input.dataset.match);",
        "explain": "لو الحقل عليه data-match، الجافا تدور على الحقل الأصلي بالselector."
      },
      {
        "code": "if (original && value !== original.value.trim()) ok = false;",
        "explain": "لو قيمة confirm password مختلفة عن password يبقى الحقل غلط."
      },
      {
        "code": "<select data-required=\"true\" name=\"favorite\">",
        "explain": "القائمة لازم يكون فيها اختيار، وإلا validation يرفض."
      }
    ],
    "snippets": [
      {
        "title": "HTML: فورم signup",
        "code": "047  <div class=\"wrap split\">\n048  <div class=\"call\">\n049  <h2>Your lunch.<br/>Your mood.</h2>\n050  <p>Save your details and keep your favorite orders ready whenever you need them.</p>\n051  </div>\n052  <article class=\"box\">\n053  <h3>Create Account</h3>\n054  <form class=\"form-box\" data-fresh-form=\"\" data-success=\"Account created successfully.\" novalidate=\"\">\n055  <div class=\"input-box wide\">\n056  <label>Full Name</label>\n057  <input data-required=\"true\" name=\"name\" placeholder=\"Your name\"/>\n058  <span class=\"err\">Name is required.</span>\n059  </div>\n060  <div class=\"input-box\">\n061  <label>Phone</label>\n062  <input data-required=\"true\" data-type=\"phone\" name=\"phone\" placeholder=\"01000000000\"/>\n063  <span class=\"err\">Enter a valid phone number.</span>\n064  </div>\n065  <div class=\"input-box\">\n066  <label>Email</label>\n067  <input data-required=\"true\" data-type=\"email\" name=\"email\" placeholder=\"name@example.com\"/>\n068  <span class=\"err\">Please enter a valid email.</span>\n069  </div>\n070  <div class=\"input-box\">\n071  <label>Password</label>\n072  <input data-required=\"true\" id=\"signup-password\" name=\"password\" placeholder=\"Password\" type=\"password\"/>\n073  <span class=\"err\">Password is required.</span>\n074  </div>\n075  <div class=\"input-box\">\n076  <label>Confirm Password</label>\n077  <input data-required=\"true\" data-match=\"#signup-password\" name=\"confirm-password\" placeholder=\"Confirm password\" type=\"password\"/>\n078  <span class=\"err\">Passwords do not match.</span>\n079  </div>\n080  <div class=\"input-box wide\">\n081  <label>Favorite Category</label>\n082  <select data-required=\"true\" name=\"favorite\">\n083  <option value=\"\">Choose favorite</option>\n084  <option>Salads</option>\n085  <option>Bowls</option>\n086  <option>Wraps</option>\n087  <option>Drinks</option>\n088  <option>Desserts</option>\n089  </select>\n090  <span class=\"err\">Choose your favorite category.</span>\n091  </div>\n092  <button class=\"btn\" type=\"submit\">Create Account</button>\n093  </form>\n094  <p class=\"msg\" data-form-message=\"\"></p>"
      },
      {
        "title": "JS: جزء match داخل checkField",
        "code": "219    if (input.dataset.match) {\n220      const original = $(input.dataset.match);\n221      if (original && value !== original.value.trim()) {\n222        ok = false;\n223      }\n224    }"
      },
      {
        "title": "CSS: فورم input-box العام",
        "code": "788  .form-box {\n789    display: grid;\n790    grid-template-columns: 1fr 1fr;\n791    gap: 15px;\n792  }\n793  \n794  @media (max-width:900px) {\n795  \n796    .form-box {\n797      grid-template-columns: 1fr;\n798    }\n799  }\n800  \n801  .form-box .btn {\n802    grid-column: 1 / -1;\n803  }\n804  \n805  .form-box .msg {\n806    grid-column: 1 / -1;\n807  }\n808  \n809  .form-box .input-box {\n810    min-width: 0;\n811  }\n812  \n813  .input-box {\n814    display: grid;\n815    gap: 7px;\n816  }\n817  \n818  .night .input-box input {\n819    background: #203b2a;\n820    color: var(--ink);\n821  }\n822  \n823  .night .input-box textarea {\n824    background: #203b2a;\n825    color: var(--ink);\n826  }\n827  \n828  .night .input-box select {\n829    background: #203b2a;\n830    color: var(--ink);\n831  }\n832  \n833  .input-box label {\n834    font-weight: 900;\n835  }\n836  \n837  .input-box input {\n838    width: 100%;\n839    border: 3px solid var(--ink);\n840    border-radius: 18px;\n841    padding: 14px 15px;\n842    background: var(--paper);\n843    color: var(--ink);\n844    font-size: 16px;\n845    outline: none;\n846  }\n847  \n848  .input-box textarea {\n849    width: 100%;\n850    border: 3px solid var(--ink);\n851    border-radius: 18px;\n852    padding: 14px 15px;\n853    background: var(--paper);\n854    color: var(--ink);\n855    font-size: 16px;\n856    outline: none;\n857  }\n858  \n859  .input-box select {\n860    width: 100%;\n861    border: 3px solid var(--ink);\n862    border-radius: 18px;\n863    padding: 14px 15px;\n864    background: var(--paper);\n865    color: var(--ink);\n866    font-size: 16px;\n867    outline: none;\n868  }\n869  \n870  .input-box input:focus {\n871    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n872  }\n873  \n874  .input-box textarea:focus {\n875    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n876  }\n877  \n878  .input-box select:focus {\n879    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n880  }\n881  \n882  .input-box.bad input {\n883    border-color: var(--orange);\n884  }\n885  \n886  .input-box.bad textarea {\n887    border-color: var(--orange);\n888  }\n889  \n890  .input-box.bad select {\n891    border-color: var(--orange);\n892  }\n893  \n894  .input-box.bad .err {\n895    display: block;\n896  }\n897  \n898  .wide {\n899    grid-column: 1 / -1;\n900  }\n901  \n902  .err {"
      }
    ],
    "questions": [
      {
        "q": "تأكيد الباسورد بيشتغل إزاي؟",
        "a": "حقل confirm عليه data-match='#signup-password'. checkField تجيب الحقل الأصلي وتقارن القيمتين."
      },
      {
        "q": "ليه كتبت rules في HTML بدل JS؟",
        "a": "عشان نفس دالة checkField تشتغل مع فورمات مختلفة، وكل صفحة تحدد قواعدها من HTML."
      }
    ]
  },
  {
    "id": "contact-page",
    "page": "contact.html",
    "kind": "page",
    "title": "صفحة Contact: Form + iframe map",
    "summary": "صفحة التواصل فيها فورم رسالة وخريطة iframe. الفورم يستخدم نفس validation، والخريطة تحقق شرط iframe.",
    "whatToSay": [
      "الفورم فيه name/email/address/message مطلوبين، والphone اختياري لكن لو اتكتب لازم يبقى شكله رقم.",
      "استخدمت iframe لخريطة OpenStreetMap داخل map-box.",
      "الرسالة بتظهر في data-form-message بعد نجاح validation."
    ],
    "htmlHooks": [
      "form-box: شكل الفورم العام.",
      "data-fresh-form و data-success.",
      "data-type='phone' بدون required: يعني optional بس لو اتكتب يتراجع.",
      "textarea data-required للرسالة.",
      "iframe.map-frame داخل map-box."
    ],
    "cssUsed": [
      ".split: تقسيم الفورم والخريطة.",
      ".map-box: إطار الخريطة.",
      ".map-frame: يخلي iframe تاخد العرض والطول كله.",
      ".input-box و .err و .msg للفورم."
    ],
    "jsUsed": [
      "checkField(): يراجع required/email/phone.",
      "sendForm(): رسالة success + تخزين سجل.",
      "لا يوجد JS خاص بالخريطة؛ iframe عنصر HTML جاهز."
    ],
    "walkthrough": [
      {
        "code": "<input data-type=\"phone\" name=\"phone\">",
        "explain": "مفيش data-required؛ فلو فاضي يعدي، لكن لو فيه قيمة لازم تعدي regex phone."
      },
      {
        "code": "<iframe class=\"map-frame\" src=\"...openstreetmap...\">",
        "explain": "يعرض خريطة داخل الصفحة من موقع خارجي."
      },
      {
        "code": "if (input.dataset.type === 'phone' && value && !regex.test(value)) ok = false;",
        "explain": "شرط value هنا معناه راجع الرقم فقط لو المستخدم كتب حاجة."
      }
    ],
    "snippets": [
      {
        "title": "HTML: form + iframe",
        "code": "046  <section class=\"area\">\n047  <div class=\"wrap split\">\n048  <article class=\"box\">\n049  <h3>Send Message</h3>\n050  <form class=\"form-box\" data-fresh-form=\"\" data-success=\"Message sent successfully. We will contact you soon.\" novalidate=\"\">\n051  <div class=\"input-box\">\n052  <label>Name</label>\n053  <input data-required=\"true\" name=\"name\" placeholder=\"Your name\"/>\n054  <span class=\"err\">Name is required.</span>\n055  </div>\n056  <div class=\"input-box\">\n057  <label>Email</label>\n058  <input data-required=\"true\" data-type=\"email\" name=\"email\" placeholder=\"name@example.com\"/>\n059  <span class=\"err\">Please enter a valid email.</span>\n060  </div>\n061  <div class=\"input-box\">\n062  <label>Phone</label>\n063  <input data-type=\"phone\" name=\"phone\" placeholder=\"0100 250 4040\"/>\n064  <span class=\"err\">Please enter a valid phone.</span>\n065  </div>\n066  <div class=\"input-box wide\">\n067  <label>Address</label>\n068  <input data-required=\"true\" name=\"address\" placeholder=\"Your address\"/>\n069  <span class=\"err\">Address is required.</span>\n070  </div>\n071  <div class=\"input-box wide\">\n072  <label>Message</label>\n073  <textarea data-required=\"true\" name=\"msg\" placeholder=\"Tell us what happened or what you need\"></textarea>\n074  <span class=\"err\">Message is required.</span>\n075  </div>\n076  <button class=\"btn\" type=\"submit\">Send Message</button>\n077  </form>\n078  <p class=\"msg\" data-form-message=\"\"></p>\n079  </article>\n080  <aside class=\"box\">\n081  <span class=\"label\">Opening Hours</span>\n082  <h3>Find us</h3>\n083  <p><strong>Sunday - Thursday:</strong> 10:00 AM - 11:00 PM</p>\n084  <p><strong>Friday:</strong> 1:00 PM - 12:00 AM</p>\n085  <p><strong>Saturday:</strong> 12:00 PM - 12:00 AM</p>\n086  <p><strong>WhatsApp:</strong> <a href=\"https://wa.me/201002504040\">0100 250 4040</a></p>\n087  <p><strong>Calls:</strong> <a href=\"tel:+201224504040\">0122 450 4040</a></p>\n088  <p><strong>Email:</strong> <a href=\"mailto:orders@freshrebel.com\">orders@freshrebel.com</a></p>\n089  <p><strong>Address:</strong> 18 Talaat Harb St, Downtown Cairo.</p>\n090  <div class=\"map-box small-map\">\n091  <iframe class=\"map-frame\" loading=\"lazy\" src=\"https://www.openstreetmap.org/export/embed.html?bbox=31.218%2C30.034%2C31.246%2C30.058&amp;layer=mapnik&amp;marker=30.046%2C31.232\" title=\"Fresh Rebel contact map\">\n092  </iframe>\n093  </div>\n094  </aside>"
      },
      {
        "title": "JS: checkField للـ required/email/phone",
        "code": "207  function checkField(input) {\n208    const value = input.value.trim();\n209    let ok = true;\n210    if (input.dataset.required === 'true' && !value) {\n211      ok = false;\n212    }\n213    if (input.dataset.type === 'email' && value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {\n214      ok = false;\n215    }\n216    if (input.dataset.type === 'phone' && value && !/^[0-9+\\-\\s]{8,}$/.test(value)) {\n217      ok = false;\n218    }"
      },
      {
        "title": "CSS: خريطة iframe",
        "code": "909  .map-box {\n910    position: relative;\n911    border: 3px solid var(--ink);\n912    border-radius: var(--radius);\n913    box-shadow: var(--shadow);\n914    transition: .18s ease;\n915    min-height: 360px;\n916    display: grid;\n917    place-items: center;\n918    padding: 0;\n919    overflow: hidden;\n920    background: var(--paper);\n921    color: var(--cream-2);\n922    font-family: var(--headline);\n923    font-size: 48px;\n924  }\n925  \n926  .night .map-box {\n927    background: #192b20;\n928  }\n929  \n930  .small-map {\n931    min-height: 260px;\n932    margin-top: 18px;\n933  }\n934  \n935  .map-frame {\n936    width: 100%;\n937    height: 100%;\n938    min-height: inherit;\n939    border: 0;\n940    display: block;\n941  }"
      },
      {
        "title": "CSS: فورم contact العام",
        "code": "788  .form-box {\n789    display: grid;\n790    grid-template-columns: 1fr 1fr;\n791    gap: 15px;\n792  }\n793  \n794  @media (max-width:900px) {\n795  \n796    .form-box {\n797      grid-template-columns: 1fr;\n798    }\n799  }\n800  \n801  .form-box .btn {\n802    grid-column: 1 / -1;\n803  }\n804  \n805  .form-box .msg {\n806    grid-column: 1 / -1;\n807  }\n808  \n809  .form-box .input-box {\n810    min-width: 0;\n811  }\n812  \n813  .input-box {\n814    display: grid;\n815    gap: 7px;\n816  }\n817  \n818  .night .input-box input {\n819    background: #203b2a;\n820    color: var(--ink);\n821  }\n822  \n823  .night .input-box textarea {\n824    background: #203b2a;\n825    color: var(--ink);\n826  }\n827  \n828  .night .input-box select {\n829    background: #203b2a;\n830    color: var(--ink);\n831  }\n832  \n833  .input-box label {\n834    font-weight: 900;\n835  }\n836  \n837  .input-box input {\n838    width: 100%;\n839    border: 3px solid var(--ink);\n840    border-radius: 18px;\n841    padding: 14px 15px;\n842    background: var(--paper);\n843    color: var(--ink);\n844    font-size: 16px;\n845    outline: none;\n846  }\n847  \n848  .input-box textarea {\n849    width: 100%;\n850    border: 3px solid var(--ink);\n851    border-radius: 18px;\n852    padding: 14px 15px;\n853    background: var(--paper);\n854    color: var(--ink);\n855    font-size: 16px;\n856    outline: none;\n857  }\n858  \n859  .input-box select {\n860    width: 100%;\n861    border: 3px solid var(--ink);\n862    border-radius: 18px;\n863    padding: 14px 15px;\n864    background: var(--paper);\n865    color: var(--ink);\n866    font-size: 16px;\n867    outline: none;\n868  }\n869  \n870  .input-box input:focus {\n871    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n872  }\n873  \n874  .input-box textarea:focus {\n875    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n876  }\n877  \n878  .input-box select:focus {\n879    box-shadow: 0 0 0 4px rgba(233,79,46,.18);\n880  }\n881  \n882  .input-box.bad input {\n883    border-color: var(--orange);\n884  }\n885  \n886  .input-box.bad textarea {\n887    border-color: var(--orange);\n888  }\n889  \n890  .input-box.bad select {\n891    border-color: var(--orange);\n892  }\n893  \n894  .input-box.bad .err {\n895    display: block;\n896  }\n897  \n898  .wide {\n899    grid-column: 1 / -1;\n900  }\n901  \n902  .err {"
      }
    ],
    "questions": [
      {
        "q": "إزاي حققت شرط iframe؟",
        "a": "في contact.html استخدمت iframe لخريطة OpenStreetMap، واديتها class map-frame عشان تملى map-box."
      },
      {
        "q": "هل رقم الهاتف مطلوب؟",
        "a": "في contact لا، لأنه مفيهوش data-required، لكنه لو اتكتب بيتراجع بالphone regex."
      }
    ]
  },
  {
    "id": "offers-page",
    "page": "offers.html",
    "kind": "page",
    "title": "صفحة Offers: فلترة عروض + عداد وقت",
    "summary": "صفحة العروض فيها عداد countdown وفلترة حسب نوع العرض Meals/Desserts/Drinks/Family، وكل عرض ممكن يضاف للكارت.",
    "whatToSay": [
      "العداد بيبدأ من data-seconds الموجود في HTML، والجافا كل ثانية تقلله وتحدث النص.",
      "فلترة العروض تعتمد على data-offer-filter في الأزرار و data-offer-card في الكروت.",
      "أزرار Add Offer تستخدم نفس data-add-cart بتاعة الكارت."
    ],
    "htmlHooks": [
      "data-offer-timer و data-seconds='7200' للعداد.",
      "data-offer-filter على أزرار الفلترة.",
      "data-offer-card على كروت العروض.",
      "data-add-cart و data-name و data-price لإضافة العرض للكارت."
    ],
    "cssUsed": [
      ".countdown: شكل عداد الوقت.",
      ".offers-grid: ترتيب العروض.",
      ".offer-card: كارت العرض.",
      ".offer-photo img: object-fit contain للحفاظ على الصورة.",
      ".hide: تخفي العرض غير المطلوب."
    ],
    "jsUsed": [
      "initOffers(): تشغيل العد التنازلي.",
      "clickControl(): فلترة العروض عند الضغط على data-offer-filter.",
      "addItem(): إضافة العرض للكارت."
    ],
    "walkthrough": [
      {
        "code": "let s = Number(timer.dataset.seconds || 7200);",
        "explain": "يقرأ عدد الثواني من HTML، ولو مش موجود يبدأ من ساعتين."
      },
      {
        "code": "setInterval(() => { ... }, 1000);",
        "explain": "كل ثانية يغير النص وينقص الوقت."
      },
      {
        "code": "c.classList.toggle('hide', offer.dataset.offerFilter !== 'All' && c.dataset.offerCard !== offer.dataset.offerFilter);",
        "explain": "لو مش All ومش نفس نوع العرض، الكارت يتخفي."
      }
    ],
    "snippets": [
      {
        "title": "HTML: العداد والفلتر",
        "code": "039  <section class=\"page-head\">\n040  <div class=\"wrap\">\n041  <p class=\"kicker\">Deals from the counter</p>\n042  <h1>Offers</h1>\n043  <p>Lunch deals, dessert boxes and group combos we can prep quickly.</p>\n044  <span class=\"countdown\" data-offer-timer=\"\" data-seconds=\"7200\">Offer ends soon</span>\n045  </div>\n046  </section>\n047  <section class=\"area\">\n048  <div class=\"wrap\">\n049  <div class=\"filters\">\n050  <button class=\"filter-btn on\" data-offer-filter=\"All\">All</button>\n051  <button class=\"filter-btn\" data-offer-filter=\"Meals\">Meals</button>\n052  <button class=\"filter-btn\" data-offer-filter=\"Desserts\">Desserts</button>\n053  <button class=\"filter-btn\" data-offer-filter=\"Drinks\">Drinks</button>\n054  <button class=\"filter-btn\" data-offer-filter=\"Family\">Family</button>\n055  </div>\n056  <div class=\"offers-grid\">\n057  <article class=\"box offer-card\" data-offer-card=\"Meals\">"
      },
      {
        "title": "HTML: مثال عرض",
        "code": "057  <article class=\"box offer-card\" data-offer-card=\"Meals\">\n058  <div class=\"offer-photo\"><img alt=\"Fresh dessert close-up\" loading=\"lazy\" src=\"assets/img/pexels-aperture-photography-2919538-28445829.jpg\"/></div>\n059  <span class=\"label\">Meals</span>\n060  <h3>Lunch Combo</h3>\n061  <p>Vegan Caesar Crunch + Berry Fresh Juice + Dark Chocolate Cookie</p>\n062  <div class=\"sale-line\">\n063  <span class=\"old\">285 EGP</span>\n064  <span class=\"new\">245 EGP</span>\n065  </div>\n066  <button class=\"btn light\" data-add-cart=\"\" data-name=\"Lunch Combo\" data-price=\"245\" type=\"button\">Add Offer</button>\n067  </article>"
      },
      {
        "title": "JS: countdown",
        "code": "250  function initOffers() {\n251    const timer = $('[data-offer-timer]');\n252    if (!timer) {\n253      return;\n254    }\n255    let s = Number(timer.dataset.seconds || 7200);\n256    setInterval(() => {\n257      const h = String(Math.floor(s / 3600)).padStart(2, '0');\n258      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');\n259      const sec = String(s % 60).padStart(2, '0');\n260      timer.textContent = h + ':' + m + ':' + sec + ' left';\n261      if (s > 0) {\n262        s--;\n263      }\n264    }, 1000);\n265  }"
      },
      {
        "title": "JS: فلترة العروض",
        "code": "343    if (offer) {\n344      $$('[data-offer-filter]').forEach(x => x.classList.remove('on'));\n345      offer.classList.add('on');\n346      $$('[data-offer-card]').forEach(c => c.classList.toggle('hide', offer.dataset.offerFilter !== 'All' && c.dataset.offerCard !== offer.dataset.offerFilter));\n347    }"
      },
      {
        "title": "CSS: offer cards",
        "code": "1400  .offers-grid {\n1401    display: grid;\n1402    grid-template-columns: 1fr;\n1403    gap: 30px;\n1404    max-width: 920px;\n1405    margin: 0 auto;\n1406  }\n1407  \n1408  .offer-card {\n1409    display: flex;\n1410    flex-direction: column;\n1411    min-height: 620px;\n1412    padding: 34px;\n1413  }\n1414  .offer-card .offer-photo,\n1415  .offer-card .food-img.small,\n1416  .offer-photo {\n1417    width: 100%;\n1418    height: 390px;\n1419    min-height: 390px;\n1420    margin: 0 0 24px;\n1421    overflow: hidden;\n1422    border-radius: 28px;\n1423    background: rgba(255,249,236,.75);\n1424    border: 2px solid rgba(27,31,21,.08);\n1425  }\n1426  .offer-card .offer-photo img,\n1427  .offer-card .food-img.small img,\n1428  .offer-photo img {\n1429    width: 100%;\n1430    height: 100%;\n1431    display: block;\n1432    object-fit: contain;\n1433    object-position: center;\n1434  }\n1435  \n1436  .offer-card h3 {\n1437    font-size: 34px;\n1438    margin-top: 12px;\n1439  }\n1440  \n1441  .offer-card p {\n1442    max-width: 760px;\n1443    font-size: 18px;\n1444    line-height: 1.55;\n1445  }\n1446  \n1447  .offer-card .sale-line {\n1448    margin-top: auto;\n1449  }\n1450  \n1451  .offer-card .btn {\n1452    margin-top: 16px;\n1453    width: fit-content;\n1454  }"
      }
    ],
    "questions": [
      {
        "q": "العداد بيتحسب إزاي؟",
        "a": "data-seconds فيها عدد الثواني، setInterval كل ثانية يحسب ساعات ودقايق وثواني ويعرضهم."
      },
      {
        "q": "فلتر العروض بيشتغل إزاي؟",
        "a": "الزر عليه data-offer-filter والكارت عليه data-offer-card. لو القيمتين مش نفس بعض، الكارت ياخد hide."
      }
    ]
  },
  {
    "id": "food-details-page",
    "page": "food-details.html",
    "kind": "page",
    "title": "صفحة Food Details: image map + video/audio + add to cart",
    "summary": "صفحة تفاصيل أكلة مميزة. فيها image map على الصورة، قائمة ingredients، فيديو وصوت محليين، وزر إضافة للكارت.",
    "whatToSay": [
      "استخدمت usemap على الصورة وربطتها بـ map name، وجوه map فيه area لكل جزء من الصورة.",
      "الفيديو والصوت ملفات local جوه assets/media، وده يحقق شرط video/audio.",
      "زر Order This Dish بيضيف نفس المنتج للكارت بنفس نظام data-add-cart."
    ],
    "htmlHooks": [
      "usemap='#signature-bowl-map' على الصورة.",
      "map name='signature-bowl-map' و area coords للأجزاء.",
      "video.media-player controls + source mp4.",
      "audio.media-player controls + source wav.",
      "data-storage-note لإظهار proof للتخزين.",
      "data-add-cart على زر Order This Dish."
    ],
    "cssUsed": [
      ".split: يقسم الصورة والتفاصيل.",
      ".food-img و .photo-frame: إطار الصورة.",
      ".media-area و .media-layout: قسم الميديا.",
      ".media-player: يخلي الفيديو والصوت بعرض مضبوط.",
      "body.night .media-player: شكل الميديا في الدارك مود."
    ],
    "jsUsed": [
      "addItem(): لزر Order This Dish.",
      "initStorageProof(): يكتب status في data-storage-note.",
      "initTheme(): لأن data-storage-note بيتحدث مع الثيم."
    ],
    "walkthrough": [
      {
        "code": "<img usemap=\"#signature-bowl-map\">",
        "explain": "بيربط الصورة بالـ map اللي اسمها signature-bowl-map."
      },
      {
        "code": "<area coords=\"90,80,260,220\" href=\"#ingredients\" shape=\"rect\">",
        "explain": "منطقة مستطيلة داخل الصورة لما تضغط عليها تروح لقائمة المكونات."
      },
      {
        "code": "<video class=\"media-player\" controls>",
        "explain": "عنصر فيديو بتاع HTML5، controls عشان أزرار التشغيل تظهر."
      },
      {
        "code": "<audio class=\"media-player\" controls>",
        "explain": "عنصر صوت بتاع HTML5 لملف wav محلي."
      }
    ],
    "snippets": [
      {
        "title": "HTML: image map + add to cart",
        "code": "046  <section class=\"area\">\n047  <div class=\"wrap split\">\n048  <div class=\"food-img photo-frame\"><img alt=\"Warm chicken bowl with salad and grains\" loading=\"lazy\" src=\"assets/img/pexels-jdgromov-12916862.jpg\" usemap=\"#signature-bowl-map\"/>\n049  <map name=\"signature-bowl-map\">\n050  <area alt=\"Chicken protein\" coords=\"90,80,260,220\" href=\"#ingredients\" shape=\"rect\" title=\"Chicken protein\"/>\n051  <area alt=\"Fresh vegetables\" coords=\"275,55,510,230\" href=\"#ingredients\" shape=\"rect\" title=\"Fresh vegetables\"/>\n052  <area alt=\"Spicy sauce\" coords=\"165,245,420,390\" href=\"#ingredients\" shape=\"rect\" title=\"Spicy sauce\"/>\n053  </map></div>\n054  <article class=\"box\">\n055  <span class=\"label\">Warm Bowl</span>\n056  <h3>Bang Bang Chicken Bowl</h3>\n057  <p>Grilled chicken over warm rice with cabbage, carrot, crispy onion, sesame and spicy sauce.</p>\n058  <div class=\"sale-line\">\n059  <span class=\"old\">260 EGP</span>\n060  <span class=\"new\">225 EGP</span>\n061  <span class=\"label\">Deal</span>\n062  </div>\n063  <ul class=\"ing\" id=\"ingredients\">\n064  <li>Chicken</li>\n065  <li>Rice</li>\n066  <li>Cabbage</li>\n067  <li>Carrot</li>\n068  <li>Sesame</li>\n069  <li>Spicy Sauce</li>\n070  </ul>\n071  <button class=\"btn\" data-add-cart=\"\" data-name=\"Bang Bang Chicken Bowl\" data-price=\"225\" type=\"button\">Order This Dish</button>\n072  </article>"
      },
      {
        "title": "HTML: video/audio",
        "code": "095  <section class=\"area tight media-area\" aria-labelledby=\"media-title\">\n096  <div class=\"wrap split media-layout\">\n097  <article class=\"box media-card\">\n098  <span class=\"label\"><span aria-hidden=\"true\">▶</span> Media</span>\n099  <h3 id=\"media-title\">Fresh Rebel Preview</h3>\n100  <p>A short local video preview added for the project media requirement while keeping the same page style.</p>\n101  <video class=\"media-player\" controls poster=\"assets/img/pexels-jdgromov-12916862.jpg\" preload=\"metadata\">\n102  <source src=\"assets/media/fresh-rebel-preview.mp4\" type=\"video/mp4\"/>\n103  Your browser does not support the video tag.\n104  </video>\n105  </article>\n106  <article class=\"box media-card\">\n107  <span class=\"label\"><span aria-hidden=\"true\">♪</span> Audio</span>\n108  <h3>Kitchen Sound</h3>\n109  <p>A short local audio file for the HTML media requirement.</p>\n110  <audio class=\"media-player\" controls preload=\"metadata\">\n111  <source src=\"assets/media/fresh-rebel-audio.wav\" type=\"audio/wav\"/>\n112  Your browser does not support the audio tag.\n113  </audio>\n114  <p class=\"storage-proof\" data-storage-note=\"\">Storage status loads here.</p>\n115  </article>"
      },
      {
        "title": "JS: storage note",
        "code": "022  function initStorageProof() {\n023    const page = location.pathname.split('/').pop() || 'index.html';\n024    const visits = Number(sessionStorage.getItem('freshSessionVisits') || '0') + 1;\n025    sessionStorage.setItem('freshSessionVisits', String(visits));\n026    sessionStorage.setItem('freshLastPage', page);\n027    if (!getCookie('freshFirstVisit')) {\n028      setCookie('freshFirstVisit', new Date().toISOString());\n029    }\n030    $$('[data-storage-note]').forEach(note => {\n031      note.textContent = 'Storage: local theme/cart + session page visit #' + visits + ' + cookie first visit saved.';\n032    });\n033  }"
      },
      {
        "title": "CSS: media player",
        "code": "1808  .media-area {\n1809    padding-top: 0;\n1810  }\n1811  \n1812  .media-layout {\n1813    align-items: stretch;\n1814  }\n1815  \n1816  .media-card {\n1817    overflow: hidden;\n1818  }\n1819  \n1820  .media-player {\n1821    width: 100%;\n1822    max-width: 100%;\n1823    border: 3px solid var(--ink);\n1824    border-radius: 22px;\n1825    background: var(--ink);\n1826    box-shadow: 5px 5px 0 var(--ink);\n1827    margin-top: 12px;\n1828  }\n1829  \n1830  audio.media-player {\n\n1871  body.night .media-player {\n1872    border-color: rgba(255,248,232,.22);\n1873    box-shadow: 8px 8px 0 rgba(0,0,0,.45);\n1874  }\n1875  \n1876  body.night audio.media-player {"
      }
    ],
    "questions": [
      {
        "q": "image map معمول إزاي؟",
        "a": "الصورة عليها usemap، وتحتها map بنفس الاسم، وكل area تحدد جزء من الصورة عن طريق coords."
      },
      {
        "q": "الفيديو والصوت جايين منين؟",
        "a": "ملفات local في assets/media، مش محتاجين إنترنت."
      }
    ]
  },
  {
    "id": "about-page",
    "page": "about.html",
    "kind": "page",
    "title": "صفحة About: Team grid + كروت الفريق",
    "summary": "صفحة تعريف بالفريق. مفيهاش JS خاص كتير، لكنها بتوضح استخدام CSS Grid وكروت responsive.",
    "whatToSay": [
      "about صفحة static أكتر، لكن ما زال فيها الهيدر والدارك مود والكارت count لأن app.js عام لكل الصفحات.",
      "أهم CSS هنا team-grid و team-card، والـ media queries بتحول الشبكة من 4 أعمدة لعمودين ثم عمود واحد.",
      "استخدمت semantic articles لكل عضو من الفريق."
    ],
    "htmlHooks": [
      "main.team-about لتمييز صفحة الفريق.",
      "section.page-head.about-clean-head للعنوان.",
      "div.team-grid container للكروت.",
      "article.box.team-card لكل عضو.",
      "span.label للترقيم أو الوصف."
    ],
    "cssUsed": [
      ".team-grid: display grid بأربع أعمدة.",
      ".team-card: كارت لكل عضو.",
      "@media max-width 1100: عمودين.",
      "@media max-width 620: عمود واحد.",
      ".team-card h3/h4/p لتنسيق الاسم والدور والوصف."
    ],
    "jsUsed": [
      "initTheme(): دارك مود.",
      "initNav(): يحدد لينك about في الناف.",
      "updateCount(): يعرض عدد الكارت لو فيه منتجات.",
      "pageMotion(): حركة دخول بسيطة."
    ],
    "walkthrough": [
      {
        "code": ".team-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }",
        "explain": "يعرض 4 كروت في الصف على الشاشات الكبيرة."
      },
      {
        "code": "@media (max-width: 1100px) { .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }",
        "explain": "على الشاشات المتوسطة يخليها عمودين."
      },
      {
        "code": "@media (max-width: 620px) { .team-grid { grid-template-columns: 1fr; } }",
        "explain": "على الموبايل يخلي كل كارت في سطر."
      }
    ],
    "snippets": [
      {
        "title": "HTML: team cards",
        "code": "038  <main class=\"team-about\">\n039  <section class=\"page-head about-clean-head\">\n040  <div class=\"wrap\">\n041  <p class=\"kicker\">About us</p>\n042  <h1>Fresh Team</h1>\n043  <p class=\"team-subtitle\">Meet the team behind the project and their contributions.</p>\n044  </div>\n045  </section>\n046  <section class=\"area team-area\">\n047  <div class=\"wrap team-grid\">\n048  <article class=\"box team-card\">\n049  <span class=\"label\">Team Member 01</span>\n050  <h3>Ahmed Mohamed Ahmed Hassan</h3>\n051  <h4>Student ID: 20250065</h4>\n052  <p>Created the reservation page and built the login page and sign page</p>\n053  </article>\n054  <article class=\"box team-card\">\n055  <span class=\"label\">Team Member 02</span>\n056  <h3>Ashraqat Mohamed Yehia</h3>\n057  <h4>Student ID: 20250144</h4>\n058  <p>Created the offers page </p>\n059  </article>\n060  <article class=\"box team-card\">\n061  <span class=\"label\">Team Member 03</span>\n062  <h3>Shorouk Magdy Oman Abdelrahman</h3>\n063  <h4>Student ID: 20250497</h4>\n064  <p>Created the food details page</p>\n065  </article>\n066  <article class=\"box team-card\">\n067  <span class=\"label\">Team Member 04</span>\n068  <h3>Tasneem Mohamed Rashad</h3>\n069  <h4>Student ID: 20250228</h4>\n070  <p>Built the menu page.</p>\n071  </article>\n072  <article class=\"box team-card\">\n073  <span class=\"label\">Team Member 05</span>\n074  <h3> Mostafa Wael Mohamed</h3>\n075  <h4>Student ID: 20251052</h4>\n076  <p>created the Home page.</p>\n077  </article>\n078  <article class=\"box team-card\">\n079  <span class=\"label\">Team Member 06</span>\n080  <h3>Mohamed Ahmed Zawam</h3>\n081  <h4>Student ID: 20250835</h4>\n082  <p>Created the Contact Us page.</p>\n083  </article>\n084  <article class=\"box team-card\">\n085  <span class=\"label\">Team Member 07</span>\n086  <h3>Adham Hazem Sayed Sadeq</h3>\n087  <h4>Student ID: 20250109</h4>\n088  <p>created the About us page.</p>\n089  </article>\n090  <article class=\"box team-card\">\n091  <span class=\"label\">Team Member 08</span>\n092  <h3>Riham Abdelkhaleq Ali Mohamed</h3>\n093  <h4>Student ID: 20250391</h4>\n094  <p>Built the Cart page.</p>\n095  </article>\n096  <article class=\"box team-card\">\n097     <h3>every member of the team worked in his part of js and css </h3> \n098  </article>"
      },
      {
        "title": "CSS: team grid",
        "code": "1296  .team-about .about-clean-head {\n1297    padding-bottom: 36px;\n1298  }\n1299  \n1300  .about-clean-head h1 {\n1301    font-family: var(--headline);\n1302    font-size: clamp(80px, 12vw, 168px);\n1303    line-height: .82;\n1304    letter-spacing: -2px;\n1305  }\n1306  \n1307  .team-subtitle {\n1308    max-width: 820px;\n1309    margin-top: 16px;\n1310    font-size: 23px;\n1311  }\n1312  \n1313  .team-area {\n1314    padding-top: 42px;\n1315  }\n1316  \n1317  .team-grid {\n1318    display: grid;\n1319    grid-template-columns: repeat(4, minmax(0, 1fr));\n1320    gap: 30px;\n1321  }\n1322  \n1323  .team-card {\n1324    min-height: 330px;\n1325    padding: 34px;\n1326    display: flex;\n1327    flex-direction: column;\n1328  }\n1329  \n1330  .team-card h3 {\n1331    font-size: 34px;\n1332    margin: 16px 0 4px;\n1333  }\n1334  \n1335  .team-card h4 {\n1336    margin: 8px 0 16px;\n1337    font-size: 18px;\n1338    text-transform: uppercase;\n1339    letter-spacing: .08em;\n1340    color: var(--orange);\n1341  }\n1342  \n1343  .team-card p {\n1344    font-size: 17px;\n1345    line-height: 1.58;\n1346    margin-top: auto;\n1347  }\n1348  .dish,\n1349  .box,\n1350  .dish-info strong,\n1351  .price,\n1352  .new {\n1353    font-size: 24px;\n1354  }\n1355  .cart-table td,\n1356  .cart-table th {\n1357    vertical-align: middle;\n1358  }\n1359  \n1360  @media (max-width: 1100px) {\n1361  \n1362    .team-grid {\n1363      grid-template-columns: repeat(2, minmax(0, 1fr));\n1364    }\n1365  }\n1366  \n1367  @media (max-width: 620px) {\n1368  \n1369    .team-grid {\n1370      grid-template-columns: 1fr;\n1371    }\n1372  \n1373    .theme-btn {\n1374      min-width: 48px;\n1375    }\n1376  }"
      },
      {
        "title": "JS: pageMotion و initNav",
        "code": "077  function initNav() {\n078    const file = location.pathname.split('/').pop() || 'index.html';\n079    $$('.side-nav a, .sidenav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === file));\n080  }\n\n276  function pageMotion() {\n277    requestAnimationFrame(() => document.body.classList.add('page-ready'));\n278  }"
      }
    ],
    "questions": [
      {
        "q": "هل صفحة About فيها JavaScript خاص؟",
        "a": "لا، هي static، لكن تستفيد من الجافا العامة: الدارك مود، الناف، عدد الكارت، وحركة دخول الصفحة."
      },
      {
        "q": "استخدمت responsive إزاي؟",
        "a": "باستخدام media queries تغير عدد أعمدة team-grid حسب عرض الشاشة."
      }
    ]
  },
  {
    "id": "css-core",
    "page": "CSS عام",
    "kind": "css",
    "title": "CSS العام: variables, grid, flex, dark mode, responsive",
    "summary": "ده الجزء اللي تتسأل فيه غالبًا: استخدمت CSS إيه؟ هنا الإجابات المختصرة والشرح العملي.",
    "whatToSay": [
      "استخدمت CSS variables في :root عشان الألوان والخطوط تتغير بسهولة من مكان واحد.",
      "استخدمت Grid للlayouts الكبيرة زي hero/menu/team/forms، وFlex للأزرار والصفوف الصغيرة.",
      "الدارك مود معمول بسيلكتور body.night أو .night، يعني JS يضيف class والـ CSS يغير الشكل.",
      "استخدمت media queries عشان الموقع يبقى responsive على الموبايل."
    ],
    "htmlHooks": [
      "classes زي wrap, box, btn, label, split, grid مشتركة في أكتر من صفحة.",
      "body يأخذ class night عند تشغيل الدارك مود.",
      "كلاسات .show و .hide و .bad بتتغير من JS."
    ],
    "cssUsed": [
      ":root variables للألوان والخطوط.",
      "box-sizing border-box للسيطرة على المقاسات.",
      "clamp للخطوط الكبيرة responsive.",
      "object-fit للصور.",
      "transition و transform للحركة.",
      "@keyframes للticker وحركة دخول الصفحة.",
      "@media للتجاوب."
    ],
    "jsUsed": [
      "JS يغير classes فقط، والـ CSS هو اللي ينفذ الشكل.",
      "classList.add/remove/toggle هي الرابط بين JS و CSS."
    ],
    "walkthrough": [
      {
        "code": ":root { --cream: #f6ead0; --green: #204b2a; ... }",
        "explain": "متغيرات CSS، أستخدم var(--cream) بدل تكرار اللون."
      },
      {
        "code": "body.night { background:#07120d; color:#fff3d8; }",
        "explain": "أول ما body ياخد class night الشكل يتغير."
      },
      {
        "code": ".grid { grid-template-columns: repeat(3,1fr); }",
        "explain": "3 أعمدة متساوية."
      },
      {
        "code": "@media (max-width:900px) { .grid { grid-template-columns:1fr; } }",
        "explain": "على الشاشات الصغيرة تبقى عمود واحد."
      },
      {
        "code": ".dish.hide { display:none; }",
        "explain": "الفلترة بتستخدم CSS لإخفاء الكارت."
      }
    ],
    "snippets": [
      {
        "title": "CSS: variables والبداية",
        "code": "003  :root {\n004    --cream: #f6ead0;\n005    --cream-2: #fff7df;\n006    --green: #204b2a;\n007    --green-2: #3d7e3e;\n008    --orange: #e94f2e;\n009    --yellow: #f2bf2f;\n010    --ink: #11110f;\n011    --muted: #645b4a;\n012    --paper: #fff9ec;\n013    --line: rgba(17,17,15,.18);\n014    --shadow: 8px 8px 0 var(--ink);\n015    --radius: 26px;\n016    --headline: 'Anton',Impact,sans-serif;\n017    --serif: 'Fraunces',Georgia,serif;\n018    --body: 'Inter',Arial,sans-serif;\n019  }\n020  \n021  * {\n022    box-sizing: border-box;\n023  }\n024  \n025  html {\n026    scroll-behavior: smooth;\n027  }\n028  \n029  body {\n030    margin: 0;\n031    background: var(--cream);\n032    color: var(--ink);\n033    font-family: var(--body);\n034    line-height: 1.6;\n035    overflow-x: hidden;\n036  }\n037  \n038  a {\n039    color: inherit;\n040    text-decoration: none;\n041  }\n042  \n043  img {\n044    max-width: 100%;\n045    display: block;\n046  }\n047  \n048  button {\n049    font-family: inherit;\n050  }\n051  \n052  input {\n053    font-family: inherit;\n054  }\n055  \n056  textarea {\n057    font-family: inherit;\n058    min-height: 130px;\n059    resize: vertical;\n060  }\n061  \n062  select {\n063    font-family: inherit;\n064  }\n065  "
      },
      {
        "title": "CSS: dark mode",
        "code": "1625  body.night {\n1626    background: #10140d !important;\n1627    color: #fff8e8 !important;\n1628  }\n1629  \n1630  body.night .topbar {\n1631    background: rgba(16, 20, 13, .96) !important;\n1632    border-bottom-color: rgba(255, 248, 232, .16) !important;\n1633    box-shadow: 0 18px 55px rgba(0, 0, 0, .30) !important;\n1634  }\n1635  body.night .brand,\n1636  body.night .brand span,\n1637  body.night .nav a,\n1638  body.night .page-head,\n1639  body.night .hero,\n1640  body.night .area,\n1641  body.night main,\n1642  body.night h1,\n1643  body.night h2,\n1644  body.night h3,\n1645  body.night h4,\n1646  body.night td,\n1647  body.night th {\n1648    color: #fff8e8 !important;\n1649  }\n1650  body.night .sub,\n1651  body.night .lead,\n1652  body.night p,\n1653  body.night li,\n1654  body.night label,\n1655  body.night .hint,\n1656  body.night .team-subtitle,\n1657  body.night .dish-count {\n1658    color: rgba(255, 248, 232, .76) !important;\n1659  }\n1660  body.night .box,\n1661  body.night .dish,\n1662  body.night .offer-card,\n1663  body.night .team-card,\n1664  body.night .call,\n1665  body.night .promise,\n1666  body.night .table-box,\n1667  body.night .modal-card,\n1668  body.night .bar,\n1669  body.night .search,\n1670  body.night .side-nav {\n1671    background: #1b2317 !important;\n1672    color: #fff8e8 !important;\n1673    border-color: rgba(255, 248, 232, .18) !important;\n1674    box-shadow: 8px 8px 0 rgba(0, 0, 0, .45) !important;\n1675  }\n1676  body.night .food-img,\n1677  body.night .photo-frame,\n1678  body.night .dish figure,\n1679  body.night .offer-photo,\n1680  body.night .hero-img .float {\n1681    background: #141a11 !important;\n1682    border-color: rgba(255, 248, 232, .18) !important;\n1683    box-shadow: 8px 8px 0 rgba(0, 0, 0, .45) !important;\n1684  }\n1685  body.night input,\n1686  body.night textarea,\n1687  body.night select {\n1688    background: #0f140d !important;\n1689    color: #fff8e8 !important;\n1690    border-color: rgba(255, 248, 232, .24) !important;\n1691  }\n1692  body.night input::placeholder,\n1693  body.night textarea::placeholder {\n1694    color: rgba(255, 248, 232, .48) !important;\n1695  }\n1696  body.night .btn.light,\n1697  body.night .mini-btn,\n1698  body.night .filter-btn,\n1699  body.night .icon-link,\n1700  body.night .side-nav a {\n1701    background: #26301f !important;\n1702    color: #fff8e8 !important;\n1703    border-color: rgba(255, 248, 232, .24) !important;\n1704  }\n1705  body.night .btn,\n1706  body.night .filter-btn.on,\n1707  body.night .side-nav a.on,\n1708  body.night .side-nav a:hover {\n1709    background: var(--orange) !important;\n1710    color: #fff !important;\n1711    border-color: transparent !important;\n1712  }\n1713  \n1714  body.night .theme-btn {\n1715    background: var(--yellow) !important;\n1716    color: #11110f !important;\n1717    border-color: transparent !important;\n1718  }\n1719  body.night .account-link,\n1720  body.night .login-link,\n1721  body.night .signup-link {\n1722    background: var(--green) !important;\n1723    color: var(--cream-2) !important;\n1724  }\n1725  \n1726  body.night .cart-link {\n1727    background: var(--cream-2) !important;\n1728    color: #11110f !important;\n1729  }\n1730  body.night .label,\n1731  body.night .kicker {\n1732    background: var(--yellow) !important;\n1733    color: #11110f !important;\n1734    border-color: transparent !important;\n1735  }\n1736  body.night .price,"
      },
      {
        "title": "CSS: layout examples",
        "code": "075  .hero-in {\n076    display: grid;\n077    grid-template-columns: 1.08fr .92fr;\n078    gap: 46px;\n079    align-items: center;\n080  }\n081  \n082  @media (max-width:900px) {\n083  \n084    .hero-in {\n085      grid-template-columns: 1fr;\n086    }\n087  }\n\n557  .dish-list {\n558    display: grid;\n559    gap: 22px;\n560    margin-top: 22px;\n561  }\n562  \n563  .grid {\n564    grid-template-columns: repeat(3,1fr);\n565  }\n566  \n567  @media (max-width:900px) {\n568  \n569    .grid {\n570      grid-template-columns: 1fr;\n571    }\n572  }\n\n2037  .splitlayout {\n2038    display: grid;\n2039    grid-template-columns: 1fr 1fr;\n2040    gap: 28px;\n2041    align-items: center;\n2042  }\n2043  \n2044  @media (max-width:900px) {\n2045  \n2046    .splitlayout {\n2047      grid-template-columns: 1fr;\n2048    }"
      },
      {
        "title": "CSS: show/hide/bad",
        "code": "600  .dish.hide {\n601    display: none;\n602  }\n\n701  .msg.show {\n702    display: block;\n703  }\n\n2227  .fieldbox.bad input {\n2228    border-color: var(--orange);\n2229  }\n2230  \n2231  .fieldbox.bad textarea {\n2232    border-color: var(--orange);\n2233  }\n2234  \n2235  .fieldbox.bad select {\n2236    border-color: var(--orange);\n2237  }\n2238  \n2239  .fieldbox.bad .errorline {\n2240    display: block;"
      }
    ],
    "questions": [
      {
        "q": "إيه CSS variables؟",
        "a": "متغيرات بتتعرف في :root زي --orange، وبعدها أستخدمها بـ var(--orange). ده يسهل تغيير الألوان."
      },
      {
        "q": "Grid ولا Flex؟",
        "a": "Grid للlayouts الكبيرة ذات أعمدة وصفوف، Flex لترتيب عناصر صغيرة في اتجاه واحد زي الأزرار."
      },
      {
        "q": "الدارك مود CSS ولا JS؟",
        "a": "الاتنين: JS يضيف class night على body، والـ CSS عنده selectors تغير الألوان والlayout."
      }
    ]
  },
  {
    "id": "js-dictionary",
    "page": "JavaScript قاموس سريع",
    "kind": "js",
    "title": "قاموس مصطلحات JavaScript تقولها بثقة",
    "summary": "دي ورقة غش حلال للمناقشة. افتحها قبل ما تدخل واسمع المصطلح هتعرف ترد.",
    "whatToSay": [
      "querySelector بيجيب أول عنصر مطابق للselector.",
      "dataset بيقرأ data attributes من HTML.",
      "classList يضيف أو يشيل classes، ومن هنا CSS يتغير.",
      "addEventListener يربط حدث بدالة، زي click أو submit أو input.",
      "preventDefault يمنع التصرف الافتراضي زي submit اللي يعمل reload.",
      "localStorage لازم أخزن فيه string، عشان كده بستخدم JSON.stringify و JSON.parse."
    ],
    "htmlHooks": [
      "data-name → dataset.name",
      "data-price → dataset.price",
      "data-required → dataset.required",
      "data-menu-search → matches('[data-menu-search]')",
      "id selector زي #signup-password يستخدمه data-match."
    ],
    "cssUsed": [
      ".show تظهر العنصر.",
      ".hide تخفي العنصر.",
      ".bad تعرض حالة خطأ.",
      ".night تغير الثيم.",
      ".open تفتح الناف."
    ],
    "jsUsed": [
      "map: يحول عناصر لعناصر تانية.",
      "filter: يطلع العناصر المطابقة فقط.",
      "reduce: يحسب إجمالي من array.",
      "slice: يأخذ جزء من array للpagination.",
      "closest: يطلع لأقرب parent مطابق.",
      "optional chaining ?. يمنع error لو العنصر مش موجود."
    ],
    "walkthrough": [
      {
        "code": "JSON.parse(localStorage.getItem(k) || '[]')",
        "explain": "اقرأ string من localStorage وحوله لـ array/object."
      },
      {
        "code": "localStorage.setItem(k, JSON.stringify(v))",
        "explain": "حول array/object لـ string واحفظه."
      },
      {
        "code": "e.target.matches('[data-menu-search]')",
        "explain": "هل العنصر اللي حصل عليه input هو search بتاع المنيو؟"
      },
      {
        "code": "t.closest('[data-add-cart]')",
        "explain": "هل المستخدم ضغط على زر إضافة للكارت أو عنصر داخله؟"
      },
      {
        "code": "array.reduce((total, item) => total + item.qty, 0)",
        "explain": "اجمع الكميات كلها في رقم واحد."
      }
    ],
    "snippets": [
      {
        "title": "JS: أمثلة map/filter/reduce/slice",
        "code": "127  function updateCount() {\n128    const count = getCart().reduce((t, x) => t + x.qty, 0);\n129    $$('[data-cart-count]').forEach(x => {\n130      x.textContent = count;\n131      x.classList.toggle('show', count > 0);\n132    });\n\n151    const rows = items.map((x, i) => {\n152      const row = template.content.firstElementChild.cloneNode(true);\n153      $('[data-cart-item-name]', row).textContent = x.name;\n154      $('[data-cart-item-price]', row).textContent = money(x.price);\n155      $('[data-cart-item-qty]', row).textContent = x.qty;\n156      $('[data-cart-item-total]', row).textContent = money(parsePrice(x.price) * x.qty);\n157      $('[data-cart-minus]', row).dataset.cartMinus = i;\n158      $('[data-cart-plus]', row).dataset.cartPlus = i;\n159      $('[data-cart-remove]', row).dataset.cartRemove = i;\n160      return row;\n161    });\n162    body.replaceChildren(...rows);\n\n359    const cards = $$('[data-food-card]', list);\n360    const word = ($('[data-menu-search]')?.value || '').toLowerCase();\n361    const shown = cards.filter(c => (state.cat === 'All' || c.dataset.category === state.cat) && c.dataset.search.includes(word));\n362    const max = Math.max(1, Math.ceil(shown.length / 6));\n363    state.page = Math.min(state.page, max);\n364    list.className = 'dish-list grid';\n365    cards.forEach(c => c.classList.add('hide'));\n366    shown.slice((state.page - 1) * 6, state.page * 6).forEach(c => c.classList.remove('hide'));"
      },
      {
        "title": "JS: event delegation",
        "code": "280  function clickControl(e) {\n281    const t = e.target;\n282    const menu = $('.side-nav, .sidenav');\n283    const add = t.closest('[data-add-cart]');\n284    const cat = t.closest('.filter-btn[data-category]');\n285    const page = t.closest('[data-page]');\n286    const offer = t.closest('[data-offer-filter]');\n287    const link = t.closest('a');\n288    if (t.closest('[data-theme-toggle]')) {\n289      e.preventDefault();\n290      document.body.classList.toggle('night');\n291      const chosenTheme = document.body.classList.contains('night') ? 'night' : 'day';\n292      localStorage.freshTheme = chosenTheme;\n293      setCookie('freshTheme', chosenTheme);\n294      sessionStorage.setItem('freshThemeChangedOn', location.pathname.split('/').pop() || 'index.html');\n295      paintTheme();\n296      initStorageProof();\n297    }\n298    if (t.closest('[data-menu-toggle]')) {\n299      e.stopPropagation();\n300      menu?.classList.toggle('open');\n301      document.body.classList.toggle('side-on');\n302    }\n303    else if (!t.closest('.side-nav, .sidenav')) {\n304      menu?.classList.remove('open');\n305      document.body.classList.remove('side-on');\n306    }\n307    if (add) {\n308      e.preventDefault();\n309      addItem(add.dataset.name, add.dataset.price);\n310    }\n311    if (t.closest('[data-cart-plus]')) {\n312      changeItem(t.closest('[data-cart-plus]').dataset.cartPlus, 1);\n313    }\n314    if (t.closest('[data-cart-minus]')) {\n315      changeItem(t.closest('[data-cart-minus]').dataset.cartMinus, -1);\n316    }\n317    if (t.closest('[data-cart-remove]')) {\n318      removeItem(t.closest('[data-cart-remove]').dataset.cartRemove);\n319    }\n320    if (t.closest('[data-clear-cart]')) {\n321      saveCart([]);\n322      drawCart();\n323      updateCount();\n324    }\n325    if (t.closest('[data-shop-checkout]')) {\n326      receipt();\n327    }\n328    if (t.closest('[data-close-modal]')) {\n329      $('[data-modal]')?.classList.remove('show');\n330    }\n331    if (cat) {\n332      $$('.filter-btn[data-category]').forEach(x => x.classList.remove('on'));\n333      cat.classList.add('on');\n334      const results = $('[data-menu-results]');\n335      if (results) {\n336        results.dataset.cat = cat.dataset.category;\n337        updateMenu({ cat: cat.dataset.category, page: 1 });\n338      }\n339    }\n340    if (page) {\n341      updateMenu({ page: Number(page.dataset.page) });\n342    }\n343    if (offer) {\n344      $$('[data-offer-filter]').forEach(x => x.classList.remove('on'));\n345      offer.classList.add('on');\n346      $$('[data-offer-card]').forEach(c => c.classList.toggle('hide', offer.dataset.offerFilter !== 'All' && c.dataset.offerCard !== offer.dataset.offerFilter));\n347    }\n348    if (link) {\n349      pageLink(e, link);\n350    }"
      }
    ],
    "questions": [
      {
        "q": "يعني إيه dataset؟",
        "a": "أي attribute يبدأ بـ data- في HTML يظهر في JS داخل element.dataset. data-price تبقى dataset.price."
      },
      {
        "q": "ليه استخدمت optional chaining؟",
        "a": "عشان لو العنصر مش موجود في صفحة معينة، الكود ميقعش error؛ يرجع undefined ويكمل."
      },
      {
        "q": "ليه app.js واحد شغال على كل الصفحات رغم إن كل صفحة مش فيها نفس العناصر؟",
        "a": "لأن كل دالة بتبدأ بتدور على العنصر، ولو مش موجود تعمل return. كده الملف آمن على كل الصفحات."
      }
    ]
  }
];
