(function () {
  var askView = document.getElementById("askView");
  var successView = document.getElementById("successView");
  var yesBtn = document.getElementById("yesBtn");
  var noBtn = document.getElementById("noBtn");

  if (yesBtn) {
    yesBtn.addEventListener("click", function () {
      if (askView) askView.classList.add("is-hidden");
      if (successView) successView.classList.add("is-open");
    });
  }

  if (noBtn) {
    noBtn.addEventListener("mouseenter", function () {
      var btn = noBtn;
      var rect = btn.getBoundingClientRect();
      var maxX = window.innerWidth - rect.width - 40;
      var maxY = window.innerHeight - rect.height - 40;
      var newX = Math.random() * maxX + 20;
      var newY = Math.random() * maxY + 20;

      btn.style.position = "fixed";
      btn.style.left = newX + "px";
      btn.style.top = newY + "px";
      btn.style.transform = "translate(0, 0)";
    });

    noBtn.addEventListener("click", function () {
      var btn = noBtn;
      var maxX = window.innerWidth - 120;
      var maxY = window.innerHeight - 80;
      var newX = Math.random() * maxX + 20;
      var newY = Math.random() * maxY + 20;

      btn.style.position = "fixed";
      btn.style.left = newX + "px";
      btn.style.top = newY + "px";
      btn.style.transform = "translate(0, 0)";
    });
  }
})();
