// Shared header & footer injection + UX enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Header
  const header = document.getElementById('site-header');
  if (header) header.innerHTML = `
    <header class="nav" id="top">
      <div class="container wrap">
        <a class="logo" href="index.html"><img class="logo-img" src="assets/logo.png" alt="IRON CAR logo" /><b>IRON CAR</b></a>
        <button class="menu-btn" aria-controls="site-nav" aria-expanded="false" aria-label="Toggle navigation">☰</button>
        <nav class="navlinks" id="site-nav">
          <a href="cars.html">Cars</a>
          <a href="book.html">Book</a>
          <a href="about.html">About</a>
          <a href="faq.html">FAQ</a>
          <a href="reviews.html">Reviews</a>
          <a href="contact.html" class="btn primary">Contact</a>
        </nav>
      </div>
    </header>`;

  // Footer
  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = `
    <footer>
      <div class="container cols">
        <div>
          <div class="logo"><img class="logo-img" src="assets/logo.png" alt="IRON CAR logo" /><b>IRON CAR</b></div>
          <p>Premium car rentals. No hidden fees. 24/7 assistance.</p>
        </div>
        <div><h4>Company</h4><a href="about.html">About</a><br/><a href="reviews.html">Reviews</a><br/><a href="contact.html">Contact</a></div>
        <div><h4>Legal</h4><a href="privacy-website.html">Privacy (Website)</a><br/><a href="privacy-app.html">Privacy (App)</a><br/><a href="terms.html">Terms & Conditions</a></div>
        <div><h4>Contact</h4><div>WhatsApp: <a target="_blank" href="https://wa.me/212600000000">+212 6 00 00 00 00</a></div><div>Call: <a href="tel:+212600000000">+212 6 00 00 00 00</a></div><div>Email: <a href="mailto:hello@ironcar.ma">hello@ironcar.ma</a></div><div>Hours: 24/7</div></div>
      </div>
      <div class="container" style="padding:12px 0; color:#9CA3AF; font-size:.9rem; display:flex; justify-content:space-between;">
        <span>&copy; ${new Date().getFullYear()} IRON CAR</span><span>VAT/ICE: —</span>
      </div>
    </footer>`;

  // Home featured list
  const featured = document.getElementById('featured');
  function renderFeatured(){
    if (!featured || !window.CARS || !window.CARS.length) return;
    if (featured.dataset.rendered==='1') return;
    window.CARS.slice(0,6).forEach(c=>{
      const a=document.createElement('a'); a.href=`car.html?id=${encodeURIComponent(c.id)}`; a.className='card glass';
      a.innerHTML=`<div class='thumb'>
          <img class='thumb-img' src='${c.thumbnail}' alt='${c.brand} ${c.name}' onerror="this.onerror=null;this.src='assets/logo.png'" />
        </div>
        <div class='card-body'><div class='row'>
          <h3>${c.brand} ${c.name}</h3><span class='price'>$${c.pricePerDay}/day</span></div>
          <p class='muted'>${c.year} &bull; ${c.transmission} &bull; ${c.fuel}</p>
        </div>`
      featured.appendChild(a)
    })
    featured.dataset.rendered='1';
  }
  renderFeatured();
  document.addEventListener('cars:ready', renderFeatured);

  // Enhance nav interactions
  const nav = document.querySelector('header.nav');
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.getElementById('site-nav');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
      document.body.classList.remove('nav-open');
      menuBtn.setAttribute('aria-expanded','false');
    }));
    document.addEventListener('keydown', (e)=>{
      if (e.key==='Escape') { document.body.classList.remove('nav-open'); menuBtn.setAttribute('aria-expanded','false'); }
    })
  }
  // Active link highlight
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a=>{
    const href = a.getAttribute('href');
    if (href && href.endsWith(current)) a.classList.add('active');
  });
  // Header shadow on scroll
  const onScroll=()=>{ if (!nav) return; nav.classList.toggle('scrolled', window.scrollY>10); };
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  // Menu icon text ensure
  if (menuBtn) menuBtn.textContent = document.body.classList.contains('nav-open') ? '✕' : '☰';
  if (menuBtn) menuBtn.addEventListener('click', ()=>{ menuBtn.textContent = document.body.classList.contains('nav-open') ? '✕' : '☰'; });

  // Menu icon text ensure (ASCII override)
  if (menuBtn) menuBtn.textContent = document.body.classList.contains('nav-open') ? 'Close' : 'Menu';
  if (menuBtn) menuBtn.addEventListener('click', ()=>{ menuBtn.textContent = document.body.classList.contains('nav-open') ? 'Close' : 'Menu'; });
  // Intersection-based scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    })
  }, {rootMargin:'0px 0px -10% 0px', threshold:0.1});
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el=> io.observe(el));

  // Enhance featured grid if present
  function enhanceFeaturedVisuals(){
    if (!featured) return;
    featured.classList.add('reveal','reveal-stagger');
    Array.from(featured.children || []).forEach((el,i)=>{
      el.classList.add('reveal');
      try{ el.style.setProperty('--i', String(i)); }catch(e){}
      io.observe(el);
    });
    io.observe(featured);
  }
  enhanceFeaturedVisuals();
  document.addEventListener('cars:ready', enhanceFeaturedVisuals);

  // Page fade-in
  document.documentElement.classList.add('enhanced');
  requestAnimationFrame(()=> document.documentElement.classList.add('ready'));
});
