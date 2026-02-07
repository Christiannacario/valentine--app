(function () {
  var notes = {
    1: "You make every day brighter. Thank you for being you. ♥",
    2: "I'm so grateful for you. You're my favorite surprise. ♥",
    3: "Here's to more memories together. I love you. ♥"
  };

  var openedNotes = {};
  var unlockedShown = false;
  var cards = document.querySelectorAll(".notes-page__card");
  var modal = document.getElementById("noteModal");
  var noteBody = document.getElementById("noteBody");
  var closeBtn = document.getElementById("closeModal");
  var unlockedOverlay = document.getElementById("unlockedOverlay");
  var whatIsItBtn = document.getElementById("whatIsItBtn");

  function openNote(num) {
    var text = notes[num] || "A little note for you. ♥";
    noteBody.textContent = text;
    modal.classList.add("is-open");
    openedNotes[num] = true;
    checkAllOpened();
  }

  function closeNote() {
    modal.classList.remove("is-open");
  }

  function checkAllOpened() {
    if (unlockedShown) return;
    if (openedNotes["1"] && openedNotes["2"] && openedNotes["3"]) {
      unlockedShown = true;
      if (unlockedOverlay) {
        setTimeout(function () {
          unlockedOverlay.classList.add("is-open");
        }, 3000);
      }
    }
  }

  cards.forEach(function (card) {
    var num = card.getAttribute("data-note");
    card.addEventListener("click", function () {
      openNote(num);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeNote);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeNote();
      }
    });
  }

  if (whatIsItBtn) {
    whatIsItBtn.addEventListener("click", function () {
      window.location.href = "proposal.html";
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeNote();
    }
  });
})();
