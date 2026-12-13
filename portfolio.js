(() => {
  const works = window.WORKS;
  const cats = window.CATS;
  const $ = (selector) => document.querySelector(selector);
  const pad = (num) => String(num).padStart(2, '0');

  const words = [
    'WEB DESIGN',
    'UI DESIGN',
    'CODING',
    'BANNER',
    'LOGO',
    'WORDPRESS',
    'CREATE YOUR OWN WORLD',
  ];
  $('#mq').innerHTML = [...words, ...words].map((word) => `<span>${word}</span>`).join('');

  const tools = [
    ['Ps', 'Photoshop', '写真加工・バナー'],
    ['Ai', 'Illustrator', 'ロゴ・図形'],
    ['Fg', 'Figma', 'UI・ワイヤー'],
    ['Cv', 'Canva', 'SNS画像・スライド'],
    ['&lt;/&gt;', 'HTML / CSS', 'マークアップ'],
    ['WP', 'WordPress', 'テーマ制作'],
  ];
  $('#tools').innerHTML = tools
    .map(
      ([icon, name, desc]) =>
        `<div class="tool"><div class="tool-ic"><span>${icon}</span></div><div class="tool-n">${name}</div><div class="tool-d">${desc}</div></div>`
    )
    .join('');

  let currentCat = 'ALL';
  const tabsEl = $('#tabs');
  const tabList = [
    { key: 'ALL', count: works.length },
    ...cats.map((c) => ({
      key: c.key,
      count: works.filter((w) => w.cat === c.key).length,
    })),
  ];

  function renderTabs() {
    tabsEl.innerHTML = tabList
      .map(
        (t) =>
          `<button class="tab ${t.key === currentCat ? 'on' : ''}" data-k="${t.key}">${t.key}<sup>${pad(t.count)}</sup></button>`
      )
      .join('');
  }

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    currentCat = btn.dataset.k;
    renderTabs();
    renderWorks();
  });

  function renderCard(w) {
    const media = w.img
      ? `<img src="${w.img}" alt="${w.title} メインビジュアル">`
      : `<div class="ph">${w.en.toUpperCase()}<br>THUMBNAIL</div>`;

    return `<button class="card" data-id="${w.id}">
      <div class="thumb ${w.sq ? 'sq' : ''} ${w.ui ? 'ui' : ''}">
        ${media}
        <span class="chip">${w.cat}</span>
        <span class="view">VIEW DETAIL <span>→</span></span>
      </div>
      <div class="card-meta">
        <div><div class="card-t">${w.title}</div><div class="card-s">${w.type}</div></div>
        <div class="card-no">No.${pad(w.id)}</div>
      </div>
      <div class="card-tags">${w.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
    </button>`;
  }

  function renderWorks() {
    const visibleCats = currentCat === 'ALL' ? cats : cats.filter((c) => c.key === currentCat);
    $('#worksBody').innerHTML = visibleCats
      .map((c) => {
        const items = works.filter((w) => w.cat === c.key);
        return `<div class="cat-row fade-in">
          <div class="cat-h"><b>${c.key}</b><span>${c.ja}</span><i></i></div>
          <div class="wgrid ${c.key === 'MAIN' ? 'main' : ''}">${items.map(renderCard).join('')}</div>
        </div>`;
      })
      .join('');
  }

  $('#worksBody').addEventListener('click', (e) => {
    const cardEl = e.target.closest('.card');
    if (cardEl) openModal(+cardEl.dataset.id);
  });

  const modal = $('#md');
  const panel = $('#mdPanel');

  function openModal(id) {
    const index = works.findIndex((w) => w.id === id);
    const w = works[index];
    const prev = works[(index - 1 + works.length) % works.length];
    const next = works[(index + 1) % works.length];

    const modalImg = w.img
      ? `<img src="${w.img}" alt="${w.title} メインビジュアル">`
      : `<div class="ph">MAIN VISUAL / MOCKUP<br>16 : 9</div>`;

    const openBtn = w.url
      ? `<div class="md-act"><a href="${w.url}" target="_blank" rel="noopener noreferrer" class="btn">作品を開く <span class="ar">→</span></a></div>`
      : '';

    panel.innerHTML = `
      <button class="md-x" data-close>✕</button>
      <div class="md-body">
        <div class="md-top"><span class="chip">${w.cat} — No.${pad(w.id)}</span><h3>${w.title}</h3><div class="en">${w.en}</div></div>
        <div class="md-img ${w.ui ? 'ui' : ''} ${w.sq ? 'sq' : ''}">${modalImg}</div>
        ${openBtn}
        <dl class="md-info">
          <div><dt>TYPE</dt><dd>${w.type}</dd></div>
          <div><dt>TOOLS</dt><dd>${w.tools}</dd></div>
          <div><dt>PERIOD</dt><dd>${w.period}</dd></div>
          <div><dt>ROLE</dt><dd>${w.role}</dd></div>
        </dl>
        <div class="md-sec"><h4>Target<small>ターゲット</small></h4><p>${w.target}</p></div>
        <div class="md-sec"><h4>Intent<small>デザインの意図</small></h4><p>${w.intent}</p></div>
        <div class="md-sec"><h4>Process<small>思考プロセス</small></h4>
          <ol class="md-flow">${w.flow.map((step, idx) => `<li><b>STEP ${pad(idx + 1)}</b><p>${step}</p></li>`).join('')}</ol></div>
        <div class="md-nav">
          <button data-go="${prev.id}">← PREV</button>
          <button data-close>BACK TO WORKS</button>
          <button data-go="${next.id}">NEXT →</button>
        </div>
      </div>`;

    modal.classList.add('open');
    panel.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) {
      closeModal();
      return;
    }
    const goBtn = e.target.closest('[data-go]');
    if (goBtn) openModal(+goBtn.dataset.go);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  renderTabs();
  renderWorks();

  const header = $('#hd');
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.rv').forEach((el) => observer.observe(el));

  const hamBtn = $('#hamBtn');
  const navMenu = $('#navMenu');
  if (hamBtn && navMenu) {
    hamBtn.addEventListener('click', () => {
      const isOpen = hamBtn.classList.toggle('open');
      navMenu.classList.toggle('open', isOpen);
      hamBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamBtn.classList.remove('open');
        navMenu.classList.remove('open');
        hamBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => {
      loader.classList.add('is-done');
    }, 1200);
  });
})();