(function () {
  const folders = document.querySelectorAll(".folder");
  const closeBtn = document.querySelector(".window__btn--close");

  folders.forEach(function (folder) {
    folder.addEventListener("click", function (e) {
      e.preventDefault();
      var name = folder.getAttribute("data-folder") || "folder";
      if (name === "1") {
        window.location.href = "surprise1.html";
        return;
      }
      if (name === "2") {
        window.location.href = "surprise2.html";
        return;
      }
      if (name === "3") {
        window.location.href = "surprise3.html";
        return;
      }
      if (name === "4") {
        window.location.href = "surprise4.html";
        return;
      }
      alert("Surprise " + name + " — Add your link or content here.");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      // Go back to landing
      window.location.href = "index.html";
    });
  }
})();
