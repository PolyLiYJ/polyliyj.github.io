(function () {
  var trigger = document.querySelector(".author__avatar-zoom");
  var dialog = document.querySelector(".author__avatar-dialog");
  if (!trigger || !dialog || typeof dialog.showModal !== "function") return;

  var sourceImage = trigger.querySelector("img");
  var preview = dialog.querySelector(".author__avatar-large");
  var closeButton = dialog.querySelector(".author__avatar-close");

  trigger.addEventListener("click", function () {
    preview.src = sourceImage.currentSrc || sourceImage.src;
    dialog.showModal();
    closeButton.focus();
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", function () {
    trigger.focus();
  });
})();
