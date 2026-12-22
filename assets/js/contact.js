document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    feedback.textContent = "Thanks! Your message is ready. Connect this form to a backend to receive submissions.";
    feedback.classList.add("success");
    form.reset();
  });
});
