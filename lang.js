(function () {
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = saved || ((navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
  function apply(l) {
    document.documentElement.lang = l;
    document.title = document.documentElement.getAttribute('data-title-' + l) || document.title;
    var b = document.getElementById('langbtn');
    if (b) b.textContent = l === 'tr' ? 'English' : 'Türkçe';
  }
  apply(lang);
  window.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var b = document.getElementById('langbtn');
    if (b) b.addEventListener('click', function () {
      lang = lang === 'tr' ? 'en' : 'tr';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      apply(lang);
    });
  });
})();
