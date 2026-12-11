(() => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const backTop = document.querySelector('.back-top');

  const onScroll = () => {
    const scrolled = window.scrollY > 30;
    header?.classList.toggle('scrolled', scrolled);
    backTop?.classList.toggle('visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded','false');
    document.body.classList.remove('menu-open');
  }));

  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      nav?.classList.remove('open');
      menuToggle?.classList.remove('active');
      document.body.classList.remove('menu-open');
      document.querySelector('.modal.open')?.classList.remove('open');
    }
  });

  backTop?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  const current = location.pathname.split('/').pop() || 'index.html';
  nav?.querySelectorAll('a').forEach(a => {
    const target = a.getAttribute('href')?.split('#')[0];
    if(target === current) a.classList.add('active');
  });

  const contactForm = document.querySelector('#contactForm');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const val = key => (data.get(key) || '').toString().trim();
    const type = val('type') || 'استفسار عام';
    const lines = ['الاسم: ' + val('name'), 'رقم الهاتف: ' + val('phone')];
    if(val('email')) lines.push('البريد الإلكتروني: ' + val('email'));
    lines.push('نوع الاستفسار: ' + type, '', val('message'));
    const subject = 'استفسار من موقع القمة: ' + type;
    window.location.href = 'mailto:alqimmasoap@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    document.querySelector('.form-success')?.classList.add('show');
  });
})();
