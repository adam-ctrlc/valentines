$(document).ready(function () {
  const $noBtn = $("#noBtn");
  const $yesBtn = $("#yesBtn");
  const $askSection = $("#ask-section");
  const $successMessage = $("#success-message");
  const $confettiWrapper = $("#confetti-wrapper");

  const urlParams = new URLSearchParams(window.location.search);
  let valentineName = urlParams.get("name");

  if (valentineName) {
    const escapeHTML = (str) =>
      str.replace(
        /[&<>'"]/g,
        (tag) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "'": "&#39;",
            '"': "&quot;",
          })[tag] || tag,
      );

    valentineName = escapeHTML(valentineName);
    $("#valentine-title").html(
      `Will you be my Valentine, <span style="color: var(--primary-color)">${valentineName}</span>?`,
    );
    $("#success-text").text(`I knew you would say yes, ${valentineName}!`);
    document.title = `Valentine for ${valentineName}`;
  }

  const $createOwnBtn = $("#createOwnBtn");
  const $createModal = $("#create-modal");
  const $closeModal = $("#closeModal");
  const $copyLinkBtn = $("#copyLinkBtn");
  const $valentineNameInput = $("#valentineNameInput");

  $createOwnBtn.on("click", () => {
    $createModal.css("display", "flex");
  });

  $closeModal.on("click", () => {
    $createModal.hide();
  });

  $(window).on("click", (e) => {
    if ($(e.target).is($createModal)) {
      $createModal.hide();
    }
  });

  $copyLinkBtn.on("click", () => {
    const name = $valentineNameInput.val().trim();
    let url = window.location.origin + window.location.pathname;
    if (name) {
      url += "?name=" + encodeURIComponent(name);
    }

    navigator.clipboard
      .writeText(url)
      .then(() => {
        const originalText = $copyLinkBtn.html();
        $copyLinkBtn.html(
          `<span class="material-symbols-rounded">check</span> Copied!`,
        );
        $copyLinkBtn.css("background-color", "#2ecc71");
        setTimeout(() => {
          $copyLinkBtn.html(originalText);
          $copyLinkBtn.css("background-color", "");
        }, 2000);
      })
      .catch((err) => {
        alert("Couldn't copy to clipboard! Here is your link: " + url);
      });
  });

  let isFirstMove = true;

  function moveButton() {
    if (isFirstMove) {
      const rect = $noBtn[0].getBoundingClientRect();
      $("body").append($noBtn);

      $noBtn.css({
        position: "fixed",
        left: rect.left + "px",
        top: rect.top + "px",
        margin: "0",
      });

      setTimeout(() => {
        $noBtn.css("transition", "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)");
        performMove();
      }, 10);

      isFirstMove = false;
    } else {
      performMove();
    }
  }

  function performMove() {
    const margin = 20;
    const safeWidth = $(window).width() - $noBtn.outerWidth() - margin * 2;
    const safeHeight = $(window).height() - $noBtn.outerHeight() - margin * 2;

    const randomX = margin + Math.floor(Math.random() * safeWidth);
    const randomY = margin + Math.floor(Math.random() * safeHeight);

    $noBtn.css({
      left: randomX + "px",
      top: randomY + "px",
    });
  }

  $noBtn.on("mouseenter mouseover", moveButton);

  $noBtn.on("touchstart", function (event) {
    event.preventDefault();
    moveButton();
  });

  $yesBtn.on("click", function () {
    $askSection.hide();
    $noBtn.hide();
    $successMessage.css("display", "flex");
    createConfetti();
  });

  function createConfetti() {
    $confettiWrapper.show();
    const colors = ["#ff4d6d", "#ffb5a7", "#fcd5ce", "#c9184a", "#ff8fa3"];

    for (let i = 0; i < 100; i++) {
      const $confetti = $("<div></div>");
      const width = Math.random() * 8 + 6;
      const height = Math.random() * 12 + 8;
      const color = colors[Math.floor(Math.random() * colors.length)];

      $confetti.css({
        position: "absolute",
        width: width + "px",
        height: height + "px",
        backgroundColor: color,
        left: Math.random() * 100 + "vw",
        top: "-20px",
      });

      if (Math.random() > 0.5) {
        $confetti.css({
          borderRadius: "50%",
          height: width + "px",
        });
      }

      const duration = Math.random() * 3 + 2;
      const delay = Math.random() * 1.5;

      $confetti.css(
        "transition",
        `top ${duration}s ease-in, left ${duration}s ease-in-out, transform ${duration}s linear`,
      );

      $confettiWrapper.append($confetti);

      setTimeout(
        () => {
          $confetti.css({
            top: "100vh",
            left:
              parseFloat($confetti.css("left")) +
              (Math.random() * 10 - 5) +
              "vw",
            transform: `rotate(${Math.random() * 720}deg)`,
          });
        },
        delay * 1000 + 10,
      );
    }
  }
});
