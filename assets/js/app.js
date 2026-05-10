const cardsBox = document.querySelector('#cards');
const toc = document.querySelector('#toc');
const search = document.querySelector('#search');
const resultNote = document.querySelector('#resultNote');
const countSections = document.querySelector('#countSections');
let activeFilter = 'all';
function escapeText(value) {
  return String(value || '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}
function list(items) {
  return `<ul>${(items || []).map(x => `<li>${escapeText(x)}</li>`).join('')}</ul>`;
}
function walkthrough(rows) {
  if (!rows || !rows.length) return '';
  return `<section><h4>شرح الكود سطر بسطر</h4><div class="walk"><table><thead><tr><th>الكود</th><th>معناه في العربي</th></tr></thead><tbody>${rows.map(row => `<tr><td><code>${escapeText(row.code)}</code></td><td>${escapeText(row.explain)}</td></tr>`).join('')}</tbody></table></div></section>`;
}
function snippets(items) {
  if (!items || !items.length) return '';
  return items.map((item, index) => `<section class="snippet"><div class="sniphead"><span>${escapeText(item.title)}</span><button class="copybtn" type="button" data-copy="${index}">نسخ</button></div><pre><code>${escapeText(item.code)}</code></pre></section>`).join('');
}
function questions(items) {
  if (!items || !items.length) return '';
  return `<section><h4>أسئلة متوقعة وإجابات جاهزة</h4><div class="qa">${items.map(x => `<details><summary>${escapeText(x.q)}</summary><p>${escapeText(x.a)}</p></details>`).join('')}</div></section>`;
}
function render() {
  const term = search.value.trim().toLowerCase();
  const data = GUIDE_DATA.filter(section => {
    const text = JSON.stringify(section).toLowerCase();
    const filterOk = activeFilter === 'all' || section.kind === activeFilter;
    const searchOk = !term || text.includes(term);
    return filterOk && searchOk;
  });
  cardsBox.innerHTML = data.length ? data.map(section => `<article class="card" id="${section.id}" data-kind="${section.kind}">
    <div class="cardhead">
      <span class="tag">${escapeText(section.page)}</span>
      <h3>${highlight(section.title, term)}</h3>
      <p>${highlight(section.summary, term)}</p>
      <div class="meta"><span>${escapeText(section.kind)}</span><span>${escapeText(section.id)}</span></div>
    </div>
    <div class="cardbody">
      <div class="gridtwo">
        <section class="infobox"><h4>أقول إيه في المناقشة؟</h4>${list(section.whatToSay)}</section>
        <section class="infobox"><h4>HTML hooks المهمة</h4>${list(section.htmlHooks)}</section>
        <section class="infobox"><h4>CSS المستخدم</h4>${list(section.cssUsed)}</section>
        <section class="infobox"><h4>JavaScript المستخدم</h4>${list(section.jsUsed)}</section>
      </div>
      ${walkthrough(section.walkthrough)}
      <section><h4>الكود الحقيقي من المشروع</h4>${snippets(section.snippets)}</section>
      ${questions(section.questions)}
    </div>
  </article>`).join('') : `<div class="empty">مش لاقي نتيجة. جرّب كلمة زي: reservation, checkField, cart, menu, dark mode.</div>`;
  resultNote.textContent = `ظاهر ${data.length} من ${GUIDE_DATA.length} قسم.`;
  countSections.textContent = GUIDE_DATA.length;
  toc.innerHTML = data.map(section => `<a href="#${section.id}">${escapeText(section.page)} - ${escapeText(section.title)}</a>`).join('');
}
function highlight(text, term) {
  const safe = escapeText(text);
  if (!term) return safe;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return safe.replace(new RegExp(escaped, 'gi'), match => `<mark>${match}</mark>`);
}
document.addEventListener('click', event => {
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(button => button.classList.toggle('active', button === filterButton));
    render();
  }
  if (event.target.closest('[data-theme]')) {
    document.body.classList.toggle('dark');
    localStorage.setItem('vivaGuideTheme', document.body.classList.contains('dark') ? 'dark' : 'light');
  }
  if (event.target.closest('[data-print]')) {
    window.print();
  }
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) {
    const code = copyButton.closest('.snippet').querySelector('code').textContent;
    navigator.clipboard?.writeText(code);
    copyButton.textContent = 'اتنسخ';
    setTimeout(() => copyButton.textContent = 'نسخ', 900);
  }
});
search.addEventListener('input', render);
if (localStorage.getItem('vivaGuideTheme') === 'dark') {
  document.body.classList.add('dark');
}
render();
