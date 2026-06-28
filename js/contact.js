/* ============================================================
   Contact form — Formspree integration
   Replace YOUR_FORM_ID with your Formspree form ID from formspree.io
   ============================================================ */
const FORMSPREE_ID = 'mrewknzv';

const form    = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    /* Validate required fields */
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
        field.addEventListener('input', () => field.style.borderColor = '', { once: true });
      }
    });
    if (!valid) return;

    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        if (success) success.classList.add('show');
        form.reset();
      } else {
        alert('Something went wrong. Please email us directly at maxd@ittechs.io');
      }
    } catch {
      alert('Network error. Please email us directly at maxd@ittechs.io');
    } finally {
      btn.textContent = 'Send Message →';
      btn.disabled = false;
    }
  });
}
