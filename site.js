// Shared form handling for every Boxed Legacy form (English and Spanish).
// Submissions go to Formspree, same setup as resheath.com.
// Each form's data-subject becomes the email subject so requests are easy to sort.
const FORM_ENDPOINT = 'https://formspree.io/f/mzeeaklb';
{
  const es = document.documentElement.lang === 'es';
  const msg = es
    ? { sending: 'Enviando…', fail: 'No se pudo enviar. Inténtelo de nuevo o llámenos al (678) 660-8715.', fill: 'Por favor complete este campo' }
    : { sending: 'Sending…', fail: "That didn't go through. Please try again or call us at (678) 660-8715.", fill: 'Please fill this in' };

  for (const form of document.querySelectorAll('form[data-order]')) {
    const status = form.querySelector('.thanks');
    const okText = status.textContent;
    const button = form.querySelector('button[type=submit]');
    // Hidden spam trap: people never see it, bots fill it in, Formspree drops those.
    form.insertAdjacentHTML('beforeend', '<input class="trap" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">');

    const show = (text, bad) => {
      status.textContent = text;
      status.classList.toggle('bad', !!bad);
      status.style.display = 'block';
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const missing = [...form.querySelectorAll('[required]')].find(f => !f.value.trim());
      if (missing) {
        missing.focus();
        missing.setCustomValidity(msg.fill);
        missing.reportValidity();
        missing.setCustomValidity('');
        return;
      }
      // Join repeated fields (checkbox groups) into one readable line.
      const raw = new FormData(form), data = new FormData();
      for (const key of new Set(raw.keys())) data.set(key, raw.getAll(key).join(', '));
      data.set('_subject', 'Boxed Legacy: ' + (form.dataset.subject || 'Website form') + (es ? ' (español)' : ''));
      data.set('page', location.pathname);

      button.disabled = true;
      show(msg.sending);
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
        if (!res.ok) throw new Error(res.statusText);
        form.reset();
        form.dispatchEvent(new Event('change'));
        show(okText);
      } catch {
        show(msg.fail, true);
      } finally {
        button.disabled = false;
        status.scrollIntoView({ block: 'nearest' });
      }
    });
  }
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}
