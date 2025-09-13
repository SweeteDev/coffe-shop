// elements
const navigateLinks = document.querySelectorAll(".navigate-link");
const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");
const eyeButtons = document.querySelectorAll(".eye-btn");

//login elements
const loginEmailInput = document.getElementById("login-email-input");
const loginEmailAlert = document.getElementById("login-email-alert");
const loginPasswordInput = document.getElementById("login-password-input");
const loginPasswordAlert = document.getElementById("login-password-alert");
const RegisterEmailInput = document.getElementById("register-email-input");
const RegisterEmailAlert = document.getElementById("register-email-alert");
const RegisterPasswordInput = document.getElementById(
  "register-password-input"
);
const RegisterPasswordAlert = document.getElementById(
  "register-password-alert"
);
const RegisterConfirmPasswordInput = document.getElementById(
  "register-confirm-password-input"
);
const RegisterConfirmPasswordAlert = document.getElementById(
  "register-confirm-password-alert"
);

//toggle form
navigateLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const dataLink = link.dataset.link;
    if (dataLink === "register") {
      registerForm.classList.add("active");
      loginForm.classList.remove("active");
    } else if (dataLink === "login") {
      registerForm.classList.remove("active");
      loginForm.classList.add("active");
    }
  });
});

//toggle eye btn
eyeButtons.forEach((eye) => {
  eye.addEventListener("click", () => {
    const input = eye.closest(".input-box").querySelector("input");
    const svg = eye.querySelector("use");

    if (input.type === "password") {
      input.type = "text";
      svg.setAttribute("href", "#eye-slash");
    } else {
      input.type = "password";
      svg.setAttribute("href", "#eye");
    }
  });
});

//VALIDATE LOGIN FORM
loginForm.addEventListener("submit", (e) => {
  if (!validateLoginForm()) {
    e.preventDefault();
  }
});

//validatie login email
loginEmailInput.addEventListener("input", () => {
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!loginEmailInput.value.match(emailFormat)) {
    loginEmailInput.classList.add("worng-input");
    loginEmailAlert.innerText = "ایمیل صحیح را وارد کنید";
  } else {
    loginEmailInput.classList.remove("worng-input");
    loginEmailAlert.innerText = "";
  }
});

//validate login password
loginPasswordInput.addEventListener("input", () => {
  if (loginPasswordInput.value.length < 6) {
    loginEmailInput.classList.add("worng-input");
    loginPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
  } else {
    loginEmailInput.classList.remove("wrong-input");
    loginPasswordAlert.innerText = "";
  }
});
//validate login form func

const validateLoginForm = () => {
  //email validation
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!loginEmailInput.value.match(emailFormat)) {
    loginEmailInput.classList.add("worng-input");
    loginEmailAlert.innerText = "ایمیل صحیح را وارد کنید";
    return false;
  }
  //password validation
  if (loginPasswordInput.value.length < 6) {
    loginEmailInput.classList.add("worng-input");
    loginPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
    return false;
  }
  return true; //if input was correct
};

//VALIDATE LOGIN FORM
registerForm.addEventListener("submit", (e) => {
  if (!validateRegisterForm()) {
    e.preventDefault();
  }
});

//validate register eamil
RegisterEmailInput.addEventListener("input", () => {
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!RegisterEmailInput.value.match(emailFormat)) {
    RegisterEmailInput.classList.add("wrong-input");
    RegisterEmailAlert.innerText = "ایمیل صحیح را وارد کنید";
  } else {
    RegisterEmailInput.classList.remove("wrong-input");
    RegisterEmailAlert.innerText = "";
  }
});

//validatet register password
RegisterPasswordInput.addEventListener("input", () => {
  if (RegisterPasswordInput.value.length < 6) {
    RegisterPasswordInput.classList.add("wrong-input");
    RegisterPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
  } else {
    RegisterPasswordInput.classList.remove("wrong-input");
    RegisterPasswordAlert.innerText = "";
  }
});

//validate register confirm password
RegisterConfirmPasswordInput.addEventListener("input", () => {
  if (RegisterPasswordInput.value.length < 6) {
    RegisterConfirmPasswordInput.classList.add("wrong-input");
    RegisterConfirmPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
  } else if (
    RegisterConfirmPasswordInput.value !== RegisterPasswordInput.value
  ) {
    RegisterConfirmPasswordInput.classList.add("wrong-input");
    RegisterConfirmPasswordAlert.innerText = "رمز های ورود یکسان نیست";
  } else {
    RegisterConfirmPasswordInput.classList.remove("wrong-input");
    RegisterConfirmPasswordAlert.innerText = "";
  }
});

// validate register form
const validateRegisterForm = () => {
  // email validation
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!RegisterEmailInput.value.match(emailFormat)) {
    RegisterEmailInput.classList.add("wrong-input");
    RegisterEmailAlert.innerText = "ایمیل صحیح را وارد کنید";
    return false;
  }
  //password validation
  if (RegisterPasswordInput.value.length < 6) {
    RegisterPasswordInput.classList.add("wrong-input");
    RegisterPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
    return false;
  }
  //confirm password validation
  if (RegisterPasswordInput.value.length < 6) {
    RegisterConfirmPasswordInput.classList.add("wrong-input");
    RegisterConfirmPasswordAlert.innerText = "بیشتر از 6 کاراکتر وارد کنید";
    return false;
  } else if (
    RegisterConfirmPasswordInput.value !== RegisterPasswordInput.value
  ) {
    RegisterConfirmPasswordInput.classList.add("wrong-input");
    RegisterConfirmPasswordAlert.innerText = "رمز های ورود یکسان نیست";
    return false;
  }
  return true;
};
