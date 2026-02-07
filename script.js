(function () {
  const playBtn = document.getElementById("playBtn");

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      window.location.href = "desktop.html";
    });
  }
})();
