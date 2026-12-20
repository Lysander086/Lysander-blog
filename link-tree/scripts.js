// Link groups (e.g. the YouTube channels): CSS opens them on hover; this adds
// tap and keyboard toggling and keeps aria-expanded in step.
document.querySelectorAll('.link-group').forEach(function (group) {
  var toggle = group.querySelector('.link-group-toggle');
  if (!toggle) return;

  function sync() {
    var open = group.classList.contains('open') || group.matches(':hover');
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    group.classList.toggle('open');
    sync();
  });
  group.addEventListener('mouseenter', sync);
  group.addEventListener('mouseleave', sync);
  group.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && group.classList.contains('open')) {
      group.classList.remove('open');
      toggle.focus();
      sync();
    }
  });
});
