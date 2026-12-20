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

// Language switcher: English is the markup; Chinese strings live here.
// The choice is remembered in localStorage; first visit follows the browser.
(function () {
  var translations = {
    zh: {
      bio: '光明天下，一生悬命。<br>为下一个十年而构建，让奇迹发生。<br><a href="https://liryz.com" target="_blank">liryz.com</a> 创始人',
      linkedinProfile: '个人主页',
      linkedinCompany: '公司主页',
      tip: '打赏',
      streamTip: '直播打赏',
      footer: '欢迎在 YouTube、X、Twitch、Instagram、GitHub 或 LinkedIn 关注我。'
    }
  };
  var options = document.querySelectorAll('.language-option');
  if (!options.length) return;

  var textNodes = document.querySelectorAll('[data-i18n]');
  var htmlNodes = document.querySelectorAll('[data-i18n-html]');
  var english = {};
  textNodes.forEach(function (el) { english[el.dataset.i18n] = el.textContent; });
  htmlNodes.forEach(function (el) { english[el.dataset.i18nHtml] = el.innerHTML; });

  function apply(lang) {
    var dict = translations[lang] || english;
    textNodes.forEach(function (el) { el.textContent = dict[el.dataset.i18n] || english[el.dataset.i18n]; });
    htmlNodes.forEach(function (el) { el.innerHTML = dict[el.dataset.i18nHtml] || english[el.dataset.i18nHtml]; });
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    options.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('link-tree-lang'); } catch (error) { /* storage unavailable */ }
  var initial = saved || ((navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en');
  if (initial !== 'en') apply(initial);

  options.forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.dataset.lang);
      try { localStorage.setItem('link-tree-lang', button.dataset.lang); } catch (error) { /* ignore */ }
    });
  });
})();
