const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");

form.addEventListener("submit", (event) => {
  let valide = true;

  if (!validateForm()) {
    event.preventDefault();
  }
});

function validateForm() {
  let noError = true;
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  function isValidEmail(email) {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  if (emailValue === "") {
    setError(email, "Le courriel est requis !");
    noError = false;
  } else if (!isValidEmail(emailValue)) {
    setError(email, "Veuillez entrer une adresse courriel valide !");
    noError = false;
  } else {
    setSuccess(email);
  }

  if (passwordValue === "") {
    setError(password, "Le mot de passe est requis !");
    noError = false;
  } else {
    setSuccess(password);
  }
  return noError;
}

const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(
    ".errorEmail, .errorPassword",
  );

  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(
    ".errorEmail, .errorPassword",
  );

  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};
