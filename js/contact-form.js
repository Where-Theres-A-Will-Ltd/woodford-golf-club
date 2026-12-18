/* Contact form: sends enquiries to the club office through Web3Forms
   (https://web3forms.com) and shows the form's own success or error message. */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var block = form.closest(".w-form");
  var done = block && block.querySelector(".w-form-done");
  var fail = block && block.querySelector(".w-form-fail");
  var button = form.querySelector('[type="submit"]');

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (fail) fail.style.display = "none";
    var label = button.value;
    button.value = button.getAttribute("data-wait") || "Sending...";
    button.disabled = true;

    fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data.success) throw new Error(data.message || "Send failed");
        form.style.display = "none";
        if (done) done.style.display = "block";
      })
      .catch(function () {
        if (fail) fail.style.display = "block";
      })
      .then(function () {
        button.value = label;
        button.disabled = false;
      });
  });
})();
