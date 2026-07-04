// ============================================================
// Deyan Infratech — shared site behaviour
// ============================================================

// ---- Footer (title-block) injected on every page to avoid duplication ----
const FOOTER_HTML = `
  <div class="container footer-top">
    <div class="footer-brand">
      <h4>Deyan Infratech</h4>
      <p>Innovation and Engineering firm providing end-to-end Building Consultancy, Construction and Management services across India.</p>
      <div class="social-row">
        <a href="https://in.linkedin.com/company/deyaninfratech" aria-label="LinkedIn">in</a>
        <a href="https://www.facebook.com/DeyanInfratech" aria-label="Facebook">f</a>
        <a href="https://www.instagram.com/deyan_infratech/" aria-label="Instagram">ig</a>
        <a href="https://www.youtube.com/@DeyanDiscoveries" aria-label="YouTube">yt</a>
      </div>
    </div>
    <div>
      <h4>Office — West Bengal</h4>
      <p>Deshapran Sarani, Contai Bazar Main Rd, Bramhatala, Contai, East Midnapore, West Bengal, 721401</p>
    </div>
    <div>
      <h4>Office — Odisha</h4>
      <p>Near RDM Public School, Kalaharanga Road, Patia, Bhubaneswar, Odisha, 751024</p>
    </div>
    <div>
      <h4>Contact</h4>
      <a href="mailto:contact@deyan.in">contact@deyan.in</a>
      <a href="tel:+917047409190">+91 70474 09190</a>
    </div>
  </div>
  <div class="container title-block">
    <span>The journey of your dream home starts here with us.</span>
    <div class="tb-box">
      <div><span>Client</span>Deyan Infratech</div>
      <div><span>Sheet</span>Studio Redesign</div>
      <div><span>Rev.</span>01</div>
    </div>
  </div>
`;

document.addEventListener('DOMContentLoaded', () => {
  const footerMount = document.getElementById('footer-include');
  if (footerMount) footerMount.innerHTML = FOOTER_HTML;

  // ---- mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // ---- enquiry modal ----
  const overlay = document.getElementById('modalOverlay');
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      overlay?.classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => overlay?.classList.remove('open'));
  });
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay?.classList.remove('open');
  });

  // ---- enquiry form (front-end only — wire to a real endpoint before launch) ----
  const form = document.getElementById('enquiryForm');
  const msg = document.getElementById('formMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // TODO: replace with a real submission (fetch to your backend / form service)
    msg?.classList.add('show');
    form.reset();
    setTimeout(() => overlay?.classList.remove('open'), 1600);
  });

  // ---- scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
});
