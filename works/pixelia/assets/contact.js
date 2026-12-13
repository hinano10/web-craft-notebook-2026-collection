(() => {
  const form = document.getElementById('contact-form');
  const $ = (s) => form.querySelector(s);
  const reserve = document.getElementById('reserve-fields');
  const msgFlag = document.getElementById('msg-flag');

  const time = $('#f-time');
  for (let h = 13; h <= 22; h++) {
    for (const m of ['00', '30']) {
      const v = `${h}:${m}`;
      time.insertAdjacentHTML('beforeend', `<option value="${v}">${v}</option>`);
    }
  }

  const people = $('#f-people');
  for (let n = 1; n <= 14; n++) {
    people.insertAdjacentHTML('beforeend', `<option value="${n}名">${n}名</option>`);
  }
  people.insertAdjacentHTML('beforeend', `<option value="15名以上">15名以上</option>`);

  const pad = (n) => String(n).padStart(2, '0');
  const d = new Date();
  const today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  $('#f-date').min = today;

  const type = () => form.querySelector('input[name="type"]:checked')?.value || '';
  const needsDate = () => type() !== 'その他のお問い合わせ';
  const needsMsg = () => type() !== '席のご予約';

  function syncType() {
    const on = needsDate();
    reserve.disabled = !on;
    reserve.style.display = on ? '' : 'none';
    msgFlag.textContent = needsMsg() ? '必須' : '任意';
    msgFlag.className = needsMsg() ? 'req' : 'opt';
    ['date', 'time', 'people'].forEach((k) => setInvalid(k, false));
  }
  form.querySelectorAll('input[name="type"]').forEach((r) => r.addEventListener('change', syncType));

  const rules = {
    name: () => $('#f-name').value.trim().length > 0,
    email: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#f-email').value.trim()),
    type: () => !!type(),
    date: () => !needsDate() || ($('#f-date').value && $('#f-date').value >= today),
    time: () => !needsDate() || !!time.value,
    people: () => !needsDate() || !!people.value,
    message: () => !needsMsg() || $('#f-message').value.trim().length > 0,
    agree: () => $('#f-agree').checked,
  };

  function setInvalid(k, bad) {
    const row = form.querySelector(`[data-field="${k}"]`);
    if (!row) return;
    row.classList.toggle('is-invalid', bad);
    const ctrl = row.querySelector('input,select,textarea');
    if (ctrl) ctrl.setAttribute('aria-invalid', bad);
  }

  function check(k) {
    const ok = rules[k]();
    setInvalid(k, !ok);
    return ok;
  }

  $('#f-date').addEventListener('change', () => {
    const msg = form.querySelector('[data-field="date"] [data-msg]');
    msg.textContent = $('#f-date').value && $('#f-date').value < today
      ? '本日以降の日付を選択してください。'
      : '希望日を選択してください。';
  });

  Object.keys(rules).forEach((k) => {
    const row = form.querySelector(`[data-field="${k}"]`);
    if (!row) return;
    row.querySelectorAll('input,select,textarea').forEach((el) => {
      el.addEventListener('blur', () => {
        if (el.value || row.classList.contains('is-invalid')) check(k);
      });
      el.addEventListener('input', () => {
        if (row.classList.contains('is-invalid')) check(k);
      });
      el.addEventListener('change', () => {
        if (row.classList.contains('is-invalid')) check(k);
      });
    });
  });

  const msg = $('#f-message');
  msg.addEventListener('input', () => {
    document.getElementById('msg-count').textContent = msg.value.length;
  });

  const alertBox = document.getElementById('form-alert');
  const done = document.getElementById('done');
  const title = document.getElementById('form-title');
  const btn = document.getElementById('submit-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = Object.keys(rules).map((k) => [k, check(k)]);
    const firstBad = results.find(([, ok]) => !ok);
    if (firstBad) {
      alertBox.classList.add('show');
      const el = form.querySelector(`[data-field="${firstBad[0]}"] input, [data-field="${firstBad[0]}"] select, [data-field="${firstBad[0]}"] textarea`);
      const h = document.querySelector('.site-header').offsetHeight;
      window.scrollTo({ top: form.getBoundingClientRect().top + scrollY - h - 40, behavior: 'smooth' });
      setTimeout(() => el && el.focus({ preventScroll: true }), 400);
      return;
    }
    alertBox.classList.remove('show');
    btn.disabled = true;
    btn.innerHTML = '送信中…';

    setTimeout(() => {
      const fd = new FormData(form);
      const rows = [['お名前', fd.get('name')], ['メール', fd.get('email')], ['種別', fd.get('type')]];
      if (needsDate()) {
        const [y, mo, da] = fd.get('date').split('-');
        rows.push(['希望日時', `${y}年${+mo}月${+da}日 ${fd.get('time')}`], ['人数', fd.get('people')]);
      }
      if (fd.get('message')) rows.push(['メッセージ', fd.get('message')]);
      const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      document.getElementById('done-list').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
      form.hidden = true;
      done.hidden = false;
      title.textContent = 'COMPLETE';
      document.getElementById('form-win').classList.add('win--mint');
      const h = document.querySelector('.site-header').offsetHeight;
      window.scrollTo({ top: document.getElementById('form-win').getBoundingClientRect().top + scrollY - h - 40, behavior: 'smooth' });
      done.focus({ preventScroll: true });
    }, 700);
  });

  document.getElementById('again').addEventListener('click', () => {
    form.reset();
    syncType();
    document.getElementById('msg-count').textContent = '0';
    btn.disabled = false;
    btn.innerHTML = '送信する <span class="arrow">→</span>';
    form.hidden = false;
    done.hidden = true;
    title.textContent = 'ENTRY FORM';
    document.getElementById('form-win').classList.remove('win--mint');
  });

  const q = new URLSearchParams(location.search).get('type');
  if (q === 'party') form.querySelector('input[value="貸切のご相談"]').checked = true;
  if (q === 'other') form.querySelector('input[value="その他のお問い合わせ"]').checked = true;
  syncType();
})();