// Shared form handling for gift and shop order forms.
// To receive submissions by email, create a form at formspree.io and replace
// YOUR_FORM_ID in each form's action attribute.
{
  for (const form of document.querySelectorAll('form[data-order]')) {
    const thanks = form.querySelector('.thanks');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const missing = [...form.querySelectorAll('[required]')].find(f => !f.value.trim());
      if (missing) {
        missing.focus();
        missing.setCustomValidity('Please fill this in');
        missing.reportValidity();
        missing.setCustomValidity('');
        return;
      }
      if (!form.action.includes('YOUR_FORM_ID')) {
        try { await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }); } catch (err) {}
      }
      thanks.style.display = 'block';
      form.reset();
      form.dispatchEvent(new Event('change'));
      thanks.scrollIntoView({ block: 'nearest' });
    });
  }
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}
