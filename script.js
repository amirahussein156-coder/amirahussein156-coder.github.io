// Keeps the footer year current. Nothing else on this page needs JavaScript.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
