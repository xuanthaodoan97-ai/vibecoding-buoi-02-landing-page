const form = document.querySelector("#consultation-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  message.textContent = "Cảm ơn bạn! Đây là form minh họa.";
  form.reset();
});
