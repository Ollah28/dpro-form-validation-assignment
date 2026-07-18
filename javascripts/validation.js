function emailValidation() {
  const form = document.getElementById("form");
  const email = document.getElementById("email");
  const emailConfirm = document.getElementById("email_confirm");
  const confirmationCell = emailConfirm.closest(".confirmation_cell");
  const errorMessage = document.getElementById("email-error");
  let confirmationTouched = false;

  function updateValidation() {
    const mismatch = confirmationTouched && email.value !== emailConfirm.value;
    confirmationCell.classList.toggle("is_invalid", mismatch);
    errorMessage.textContent = mismatch ? "Emails do not match" : "";
    emailConfirm.setAttribute("aria-invalid", String(mismatch));
    return !mismatch;
  }

  emailConfirm.addEventListener("input", () => {
    confirmationTouched = true;
    updateValidation();
  });

  email.addEventListener("input", () => {
    if (confirmationTouched) updateValidation();
  });

  form.addEventListener("submit", (event) => {
    confirmationTouched = true;
    if (!updateValidation()) event.preventDefault();
  });

  form.addEventListener("reset", () => {
    confirmationTouched = false;
    window.setTimeout(updateValidation, 0);
  });
}

window.addEventListener("DOMContentLoaded", emailValidation);
