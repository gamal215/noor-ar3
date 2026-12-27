/* اتجاه الشاشة: طولي على الموبايل، عرضي على الكمبيوتر */
(function () {
  var r = document.documentElement;
  if (window.innerHeight > window.innerWidth * 1.05) r.setAttribute('data-stage', 'portrait');
  else r.removeAttribute('data-stage');
  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      var por = window.innerHeight > window.innerWidth * 1.05;
      var now = r.getAttribute('data-stage') === 'portrait';
      if (por !== now) location.reload();
    }, 400);
  });
})();
