const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const formStatus = document.getElementById("formStatus");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const loginButton = form.querySelector(".login-button");

togglePassword.addEventListener("click", () => {
  const reveal = passwordInput.type === "password";
  passwordInput.type = reveal ? "text" : "password";
  togglePassword.textContent = reveal ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
});

function clearErrors() {
  emailError.textContent = "";
  passwordError.textContent = "";
  formStatus.textContent = "";
  formStatus.classList.remove("success");
}

[emailInput, passwordInput].forEach(input => {
  input.addEventListener("input", clearErrors);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  clearErrors();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  let valid = true;

  if (!email) {
    emailError.textContent = "Email address is required.";
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  }

  if (!password) {
    passwordError.textContent = "Password is required.";
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  if (!valid) return;

  loginButton.disabled = true;
  loginButton.querySelector("span:first-child").textContent = "Signing in...";
  window.setTimeout(() => {
    loginButton.disabled = false;
    loginButton.querySelector("span:first-child").textContent = "Login";
    formStatus.textContent = "Demo login validated successfully.";
    formStatus.classList.add("success");
  }, 800);
});

document.getElementById("forgotLink").addEventListener("click", event => {
  event.preventDefault();
  formStatus.classList.remove("success");
  formStatus.textContent = "Connect this link to your password reset flow.";
});

document.getElementById("signupLink").addEventListener("click", event => {
  event.preventDefault();
  formStatus.classList.remove("success");
  formStatus.textContent = "Connect this link to your registration page.";
});
