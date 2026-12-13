(() => {
  const createLoaderIfNeeded = () => {
    let loader = document.getElementById('pxLoader');
    if (loader) return loader;

    document.body.insertAdjacentHTML('afterbegin', `
      <div class="px-loader" id="pxLoader" aria-hidden="true">
        <div class="px-loader__inner">
          <p class="px-loader__title">PIXELIA</p>
          <div class="px-loader__dots" role="presentation">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <p class="px-loader__status" id="pxLoaderStatus">LOADING 0%</p>
        </div>
      </div>
    `);
    return document.getElementById('pxLoader');
  };

  const loader = createLoaderIfNeeded();
  const statusEl = document.getElementById('pxLoaderStatus');
  const dots = loader ? loader.querySelectorAll('.px-loader__dots span') : [];
  let progress = 0;
  let loaderFinished = false;
  const onLoaderDoneCallbacks = [];

  const flushLoaderCallbacks = () => {
    while (onLoaderDoneCallbacks.length > 0) {
      const fn = onLoaderDoneCallbacks.shift();
      fn();
    }
  };

  const onLoaderDone = (fn) => {
    if (loaderFinished) {
      fn();
    } else {
      onLoaderDoneCallbacks.push(fn);
    }
  };

  if (loader) {
    document.documentElement.classList.add('is-px-loading');

    const updateUI = (val) => {
      const clamped = Math.max(0, Math.min(100, Math.round(val)));
      if (statusEl) statusEl.textContent = `LOADING ${clamped}%`;
      const activeCount = Math.ceil((clamped / 100) * dots.length);
      dots.forEach((dot, idx) => dot.classList.toggle('is-filled', idx < activeCount));
    };

    const finishLoader = () => {
      if (loaderFinished) return;
      loaderFinished = true;
      updateUI(100);

      setTimeout(() => {
        loader.classList.add('is-leave');
        document.documentElement.classList.remove('is-px-loading');
        flushLoaderCallbacks();
      }, 320);
    };

    const timer = setInterval(() => {
      if (loaderFinished) {
        clearInterval(timer);
        return;
      }
      progress += progress < 60 ? 12 : 6;
      if (progress >= 90) {
        progress = 90;
        clearInterval(timer);
      }
      updateUI(progress);
    }, 90);

    if (document.readyState === 'complete') {
      setTimeout(finishLoader, 450);
    } else {
      window.addEventListener('load', () => setTimeout(finishLoader, 350));
    }
    setTimeout(finishLoader, 3000);
  } else {
    loaderFinished = true;
  }

  const STORE = {
    address: '東京都〇〇区〇〇 1-2-3 ピクセルビル 3F',
    station: '〇〇駅 東口より徒歩5分',
    tel: '03-0000-0000',
    hours: '平日 17:00–24:00 / 土日祝 13:00–24:00',
    holiday: '火曜日（祝日の場合は翌日）'
  };
  window.PIXELIA_STORE = STORE;

  const NAV = [
    { key: 'concept', href: 'concept.html', en: 'CONCEPT', jp: 'お店について' },
    { key: 'menu',    href: 'menu.html',    en: 'MENU',    jp: 'メニュー' },
    { key: 'system',  href: 'system.html',  en: 'SYSTEM',  jp: '料金・ご利用の流れ' },
    { key: 'access',  href: 'access.html',  en: 'ACCESS',  jp: '店舗情報・アクセス' }
  ];
  const page = document.body.dataset.page || 'top';
  const cur = (k) => (k === page ? ' aria-current="page"' : '');

  const logo = `
    <a class="logo" href="index.html" aria-label="RETRO LOUNGE PIXELIA トップへ">
      <span class="logo__mark" aria-hidden="true">
        <span></span><span class="o"></span><span class="o"></span><span></span>
        <span></span><span></span><span></span><span></span>
        <span></span><span class="m"></span><span class="m"></span><span></span>
        <span></span><span class="o"></span><span class="o"></span><span></span>
      </span>
      <span class="logo__text">
        <span class="logo__main">PIXELIA</span>
        <span class="logo__sub">RETRO LOUNGE</span>
      </span>
    </a>`;

  const header = document.querySelector('[data-site-header]');
  if (header) {
    header.outerHTML = `
    <header class="site-header">
      <div class="wrap">
        ${logo}
        <nav class="gnav" id="gnav" aria-label="グローバルナビゲーション">
          <ul>
            <li><a href="index.html"${cur('top')}>TOP <span class="nav-jp">トップ</span></a></li>
            ${NAV.map((n) => `<li><a href="${n.href}"${cur(n.key)}>${n.en} <span class="nav-jp">${n.jp}</span></a></li>`).join('')}
            <li class="nav-contact"><a href="contact.html"${cur('contact')}>CONTACT <span class="nav-jp">予約・お問い合わせ</span></a></li>
          </ul>
        </nav>
        <button class="menu-toggle" type="button" aria-controls="gnav" aria-expanded="false" aria-label="メニューを開く">
          <span class="bars"></span><span class="lbl">MENU</span>
        </button>
      </div>
    </header>`;
  }

  const footer = document.querySelector('[data-site-footer]');
  if (footer) {
    footer.outerHTML = `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            ${logo}
            <p class="footer-info">
              <b>RETRO LOUNGE PIXELIA</b><br>
              ${STORE.address}<br>
              ${STORE.station}<br>
              TEL <span class="mono">${STORE.tel}</span><br>
              ${STORE.hours}<br>
              定休日：${STORE.holiday}
            </p>
          </div>
          <div>
            <p class="footer-h">PAGES</p>
            <ul class="footer-nav">
              <li><a href="index.html"${cur('top')}>TOP <small>トップ</small></a></li>
              ${NAV.map((n) => `<li><a href="${n.href}"${cur(n.key)}>${n.en} <small>${n.jp}</small></a></li>`).join('')}
            </ul>
          </div>
          <div>
            <p class="footer-h">RESERVE / CONTACT</p>
            <p class="footer-lead">お席のご予約・ご質問は、フォームまたはお電話で受け付けています。</p>
            <a class="btn btn--primary btn--sm" href="contact.html">CONTACT <span class="arrow">→</span></a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© RETRO LOUNGE PIXELIA</span>
          <button class="pagetop" type="button" data-pagetop>▲ PAGE TOP</button>
        </div>
      </div>
    </footer>`;
  }

  document.querySelectorAll('[data-store]').forEach((el) => {
    const v = STORE[el.dataset.store];
    if (v) el.textContent = v;
  });

  const toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    const setOpen = (open) => {
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      toggle.querySelector('.lbl').textContent = open ? 'CLOSE' : 'MENU';
    };
    toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
    document.querySelectorAll('.gnav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) setOpen(false);
    });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const h = document.querySelector('.site-header')?.offsetHeight || 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - h - 16, behavior: 'smooth' });
    history.replaceState(null, '', '#' + id);
  });

  document.querySelectorAll('[data-pagetop]').forEach((b) => {
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });

  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add('is-in'));
  }

  document.querySelectorAll('[data-type]').forEach((el) => {
    const full = el.textContent.trim();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.textContent = '';
    el.style.minHeight = '1em';
    let i = 0;
    const tick = () => {
      el.textContent = full.slice(0, ++i);
      if (i < full.length) {
        setTimeout(tick, 45);
      } else {
        el.parentElement?.classList.add('typed');
      }
    };
    onLoaderDone(() => setTimeout(tick, 200));
  });
})();