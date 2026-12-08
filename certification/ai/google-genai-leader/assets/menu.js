// Closes the hub's site-menu dropdown on outside click or Escape, mirroring
// the behavior of the .cv-menu dropdown on the main rodrigomatos.tech site.
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('details.site-menu[open]').forEach(d => d.removeAttribute('open'));
});
document.addEventListener('click', e => {
  document.querySelectorAll('details.site-menu[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); });
});
