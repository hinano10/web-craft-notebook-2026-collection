(() => {
  'use strict';

  const SHOP = {
    ja: '月影茶楼',
    en: 'GETSUEI SAROU',
    zip: '〒104-0061',
    addr: '東京都中央区銀座 6-12-8 月影ビル 2F',
    access: '東京メトロ「銀座駅」A3出口より徒歩4分 / 「東銀座駅」より徒歩3分',
    tel: '03-0000-0000',
    telHours: '受付 10:30–21:30'
  };

  const NAV = [
    { href: 'index.html', en: 'TOP', ja: 'トップ' },
    { href: 'concept.html', en: 'CONCEPT', ja: 'こだわり' },
    { href: 'menu.html', en: 'MENU', ja: 'お品書き' },
    { href: 'course.html', en: 'COURSE', ja: 'コース' },
    { href: 'access.html', en: 'ACCESS', ja: '店舗案内' }
  ];

  const page = document.body.getAttribute('data-page') || 'index';
  const isCur = (h) => h.replace('.html', '') === page;

  const logo = (tag) => (
    `<${tag} class="logo" href="index.html" aria-label="${SHOP.ja} トップへ">` +
      `<span class="logo__ja">${SHOP.ja}</span><span class="logo__sep"></span>` +
      `<span class="logo__en">${SHOP.en}</span>` +
    `</${tag}>`
  );

  const seen = sessionStorage.getItem('gs_loaded');
  const loader = document.createElement('div');
  loader.className = `loader${seen ? ' loader--quick' : ''}`;
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `<div class="loader__ja">${SHOP.ja}</div><div class="loader__line"></div><div class="loader__en">${SHOP.en}</div>`;
  document.body.prepend(loader);

  const navHtml = NAV.map((n) => (
    `<a class="gnav__a${isCur(n.href) ? ' is-current' : ''}" href="${n.href}">` +
      `<span class="en">${n.en}</span><span class="ja">${n.ja}</span>` +
    `</a>`
  )).join('');

  const hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML =
    `<div class="hd__in">${logo('a')}` +
      `<nav class="gnav" aria-label="グローバルナビゲーション">${navHtml}` +
        `<a class="gnav__rsv${page === 'reserve' ? ' is-current' : ''}" href="reserve.html"><span class="en">RESERVE</span><span>ご予約</span></a>` +
      `</nav>` +
      `<button class="burger" aria-label="メニューを開く" aria-expanded="false"><span></span><span></span></button>` +
    `</div>`;
  document.body.insertBefore(hd, loader.nextSibling);

  const drawer = document.createElement('div');
  drawer.className = 'drawer';
  drawer.innerHTML =
    `<ul class="drawer__list">${NAV.map((n) => (
      `<li><a href="${n.href}"><span class="en">${n.en}</span><span class="ja">${n.ja}</span></a></li>`
    )).join('')}</ul>` +
    `<a class="btn btn--red" href="reserve.html">Web予約はこちら<span class="btn__arrow"></span></a>` +
    `<p class="drawer__tel">お電話でのご予約<span class="en">${SHOP.tel}</span>${SHOP.telHours}</p>`;
  hd.after(drawer);

  const burger = hd.querySelector('.burger');
  const toggleDrawer = (force) => {
    const open = typeof force === 'boolean' ? force : !document.documentElement.classList.contains('is-drawer');
    document.documentElement.classList.toggle('is-drawer', open);
    document.body.classList.toggle('is-locked', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };

  burger.addEventListener('click', () => toggleDrawer());
  drawer.addEventListener('click', (e) => {
    if (e.target.closest('a')) toggleDrawer(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleDrawer(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040) toggleDrawer(false);
  });

  const onScroll = () => {
    hd.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const ft = document.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML =
    `<div class="wrap"><div class="ft__grid">` +
      `<div>${logo('a')}` +
        `<p class="ft__addr">${SHOP.zip}<br>${SHOP.addr}<br>${SHOP.access}</p>` +
        `<p class="ft__tel"><span class="en">TEL ${SHOP.tel}</span><small>${SHOP.telHours}</small></p>` +
      `</div>` +
      `<div><p class="ft__h">OPEN HOURS</p>` +
        `<dl class="ft__hours">` +
          `<dt>Lunch</dt><dd>11:30 – 15:00<small>L.O. 14:00</small></dd>` +
          `<dt>Tea</dt><dd>15:00 – 17:00<small>L.O. 16:30</small></dd>` +
          `<dt>Dinner</dt><dd>17:30 – 22:00<small>L.O. 21:00</small></dd>` +
        `</dl>` +
        `<p class="ft__closed"><span>定休日</span>毎週水曜日・第2火曜日</p>` +
      `</div>` +
      `<div><p class="ft__h">SITE MAP</p><ul class="ft__nav">${
        NAV.concat([{ href: 'reserve.html', en: 'RESERVE', ja: 'ご予約' }]).map((n) => (
          `<li><a href="${n.href}"><span class="en">${n.en}</span>${n.ja}</a></li>`
        )).join('')
      }</ul></div>` +
    `</div>` +
    `<div class="ft__bottom"><p class="ft__copy">© GETSUEI SAROU</p>` +
      `<button class="totop" type="button" aria-label="ページトップへ戻る"><i></i>PAGE TOP</button></div>` +
    `</div>`;
  document.body.appendChild(ft);
  ft.querySelector('.totop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const initFade = () => {
    const els = document.querySelectorAll('.fi');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  };

  const minWait = seen ? 450 : 2300;
  const start = Date.now();
  const finish = () => {
    setTimeout(() => {
      document.documentElement.classList.add('is-loaded');
      sessionStorage.setItem('gs_loaded', '1');
      setTimeout(() => loader.remove(), 1300);
      initFade();
    }, Math.max(0, minWait - (Date.now() - start)));
  };
  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish);
  }

  const tabs = document.querySelectorAll('.mtabs a');
  if (tabs.length) {
    const secs = Array.from(tabs, (a) => document.querySelector(a.getAttribute('href')));
    tabs.forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (!t) return;
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
      });
    });
    const spy = () => {
      const y = window.scrollY + 200;
      let idx = 0;
      secs.forEach((s, i) => {
        if (s && s.offsetTop <= y) idx = i;
      });
      tabs.forEach((a, i) => a.classList.toggle('is-active', i === idx));
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  document.querySelectorAll('.faq__q').forEach((q) => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const ans = item.querySelector('.faq__a');
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      q.setAttribute('aria-expanded', String(open));
      ans.style.height = open ? `${ans.scrollHeight}px` : '0px';
    });
  });

  const form = document.getElementById('rsvForm');
  if (form) {
    const dateIn = form.querySelector('[name=date]');
    const d = new Date();
    d.setDate(d.getDate() + 1);
    dateIn.min = d.toISOString().slice(0, 10);

    const rules = {
      date: (v) => {
        if (!v) return 'ご来店希望日を選択してください';
        if (new Date(`${v}T00:00:00`).getDay() === 3) return '水曜日は定休日です。別の日をお選びください';
        return '';
      },
      time: (v) => (v ? '' : 'ご希望の時間帯を選択してください'),
      people: (v) => (v ? '' : '人数を選択してください'),
      plan: (v) => (v ? '' : 'ご希望のコース・プランを選択してください'),
      name: (v) => (v.trim() ? '' : 'お名前を入力してください'),
      kana: (v) => {
        if (!v.trim()) return 'フリガナを入力してください';
        return /^[ァ-ヶー \s]+$/.test(v.trim()) ? '' : '全角カタカナで入力してください';
      },
      tel: (v) => {
        if (!v.trim()) return '電話番号を入力してください';
        return /^0\d{1,4}-?\d{1,4}-?\d{3,4}$/.test(v.replace(/[‐－ー]/g, '-').trim()) ? '' : '電話番号の形式をご確認ください';
      },
      email: (v) => {
        if (!v.trim()) return 'メールアドレスを入力してください';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'メールアドレスの形式をご確認ください';
      },
      agree: (_v, el) => (el.checked ? '' : 'キャンセルポリシーへの同意が必要です')
    };

    const valueOf = (name) => {
      const els = form.querySelectorAll(`[name="${name}"]`);
      if (els[0].type === 'radio') {
        const c = form.querySelector(`[name="${name}"]:checked`);
        return c ? c.value : '';
      }
      return els[0].value;
    };

    const check = (name) => {
      const el = form.querySelector(`[name="${name}"]`);
      const msg = rules[name](valueOf(name), el);
      const field = el.closest('.field');
      field.classList.toggle('is-error', Boolean(msg));
      const err = field.querySelector('.field__err');
      if (err) err.textContent = msg;
      return !msg;
    };

    Object.keys(rules).forEach((n) => {
      form.querySelectorAll(`[name="${n}"]`).forEach((el) => {
        const recheckIfError = () => {
          if (el.closest('.field').classList.contains('is-error')) check(n);
        };
        el.addEventListener('change', recheckIfError);
        el.addEventListener('blur', recheckIfError);
      });
    });

    const steps = document.querySelectorAll('.rsv-step');
    const setStep = (i) => {
      steps.forEach((s, k) => {
        s.classList.toggle('is-active', k === i);
        s.classList.toggle('is-done', k < i);
      });
      const top = document.querySelector('.rsv-main');
      if (!top) return;
      window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
    };

    const confirmBox = document.getElementById('rsvConfirm');
    const doneBox = document.getElementById('rsvDone');

    const escapeHtml = (str) => String(str).replace(/[&<>"]/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      let first = null;
      Object.keys(rules).forEach((n) => {
        if (!check(n)) {
          ok = false;
          if (!first) first = form.querySelector(`[name="${n}"]`);
        }
      });

      const summary = document.getElementById('rsvSummary');
      if (!ok) {
        summary.hidden = false;
        summary.textContent = '入力内容に不備がございます。赤字の項目をご確認ください。';
        const f = first.closest('.field');
        window.scrollTo({ top: f.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
        setTimeout(() => first.focus({ preventScroll: true }), 500);
        return;
      }

      summary.hidden = true;
      const dt = new Date(`${valueOf('date')}T00:00:00`);
      const wd = '日月火水木金土'.charAt(dt.getDay());
      const rows = [
        ['ご来店日', `${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日（${wd}）`],
        ['時間帯', valueOf('time')],
        ['人数', valueOf('people')],
        ['ご希望プラン', valueOf('plan')],
        ['お席のご希望', valueOf('seat') || '指定なし'],
        ['お名前', `${valueOf('name')}（${valueOf('kana')}）様`],
        ['電話番号', valueOf('tel')],
        ['メールアドレス', valueOf('email')],
        ['アレルギー・ご要望', valueOf('note').trim() || 'なし']
      ];

      confirmBox.querySelector('dl').innerHTML = rows.map((r) => (
        `<dt>${r[0]}</dt><dd>${escapeHtml(r[1]).replace(/\n/g, '<br>')}</dd>`
      )).join('');

      form.hidden = true;
      confirmBox.hidden = false;
      setStep(1);
    });

    document.getElementById('rsvBack').addEventListener('click', () => {
      confirmBox.hidden = true;
      form.hidden = false;
      setStep(0);
    });

    document.getElementById('rsvSend').addEventListener('click', function () {
      this.disabled = true;
      this.firstChild.textContent = '送信中…';
      setTimeout(() => {
        confirmBox.hidden = true;
        doneBox.hidden = false;
        const no = `GS-${String(Date.now()).slice(-6)}`;
        doneBox.querySelector('.rsv-done__no').textContent = no;
        setStep(2);
      }, 900);
    });
  }
})();
