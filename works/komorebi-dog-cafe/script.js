(() => {
  document.documentElement.classList.add('js');

  const loader = document.getElementById('loader');
  if (loader) {
    document.documentElement.classList.add('is-loading');
    let finished = false;

    const hideLoader = () => {
      if (finished) return;
      finished = true;
      setTimeout(() => {
        loader.classList.add('is-done');
        document.documentElement.classList.remove('is-loading');
      }, 650);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
    setTimeout(hideLoader, 3000);
  }

  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const setMenu = (open) => {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    };

    toggle.addEventListener('click', () => {
      setMenu(!document.body.classList.contains('menu-open'));
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        setMenu(false);
      });
    });
  }

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach((el) => {
      io.observe(el);
    });
  } else {
    items.forEach((el) => {
      el.classList.add('is-in');
    });
  }
})();