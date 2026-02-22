  /* Header shadow on scroll */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* Mobile menu */
  function toggleMenu() {
    document.getElementById('nav').classList.toggle('open');
  }
  document.querySelectorAll('#nav a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('nav').classList.remove('open'));
  });

  /* Scroll reveal */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(r => observer.observe(r));

  /* Form → WhatsApp */
  function handleFormSubmit(e) {
    e.preventDefault();
    const btn   = e.target;
    const nome    = document.getElementById('f-nome').value.trim()    || 'Não informado';
    const wpp     = document.getElementById('f-wpp').value.trim()     || 'Não informado';
    const email   = document.getElementById('f-email').value.trim()   || 'Não informado';
    const servico = document.getElementById('f-servico').value        || 'Não informado';

    const msg = `Olá! Vim pelo site da Work Manejo e gostaria de solicitar um orçamento gratuito. 🌳

📋 *Meus dados:*
• Nome: ${nome}
• WhatsApp: ${wpp}
• E-mail: ${email}
• Serviço desejado: ${servico}

Aguardo o contato!`;

    window.open(`https://wa.me/5511913370493?text=${encodeURIComponent(msg)}`, '_blank');

    btn.textContent = '✅ Abrindo WhatsApp...';
    btn.style.background = '#1e4d0f';
    setTimeout(() => { btn.textContent = 'Quero Meu Orçamento Grátis →'; btn.style.background = ''; }, 3500);
  }