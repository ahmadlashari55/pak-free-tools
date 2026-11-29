// Pak Free Tools — homepage helpers (no tracking, no cookies)
document.addEventListener("DOMContentLoaded", function(){
  var year = document.getElementById("year");
  if(year) year.textContent = new Date().getFullYear();
});
