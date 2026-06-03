const form = document.getElementById("formInscription");
const prenom = document.getElementById("prenom");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const telephone = document.getElementById("telephone");
const dateNaissance = document.getElementById("dateNaissance");
const entreprise = document.getElementById("entreprise");
const secteur = document.getElementById("secteur");
const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const conditions = document.getElementById("conditions");
const forcePassword = document.getElementById("forcePassword");
const messageSucces = document.getElementById("messageSucces");

form.addEventListener("submit", (event) => {
  let valide = true;

  if (!validateForm()) {
    event.preventDefault();
  }
});

function validateForm() {
  let noError = true;
  function isValidEmail(email) {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
  function isValidPhone(phone) {
    const re = /^\d{3}-?\d{3}-?\d{4}$/;
    return re.test(phone);
  }

  function isValidPassword(password) {
    const re = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    return re.test(password);
  }

  function isAdult(dateValue) {
    const naissance = new Date(dateValue);
    const aujourdHui = new Date();

    let age = aujourdHui.getFullYear() - naissance.getFullYear();
    const mois = aujourdHui.getMonth() - naissance.getMonth();

    if (
      mois < 0 ||
      (mois === 0 && aujourdHui.getDate() < naissance.getDate())
    ) {
      age--;
    }
    return age >= 18;
  }

  if (prenom.value.trim() === "") {
    setError(prenom, "Le prénom est requis !");
    noError = false;
  } else {
    setSuccess(prenom);
  }

  if (nom.value.trim() === "") {
    setError(nom, "Le nom est requis !");
    noError = false;
  } else {
    setSuccess(nom);
  }

  if (email.value.trim() === "") {
    setError(email, "Le courriel est requis !");
    noError = false;
  } else if (!isValidEmail(email.value)) {
    setError(email, "Veuillez entrer une adresse courriel valide.");
    noError = false;
  } else {
    setSuccess(email);
  }
  if (telephone.value.trim() !== "" && !isValidPhone(telephone.value)) {
    setError(telephone, "Le téléphone doit contenir 10 chiffres.");
    noError = false;
  } else {
    setSuccess(telephone);
  }
  if (dateNaissance.value.trim() === "") {
    setError(dateNaissance, "La date de naissance est requise !");
    noError = false;
  } else if (!isAdult(dateNaissance.value)) {
    setError(dateNaissance, "Vous devez avoir au moins 18 ans.");
    noError = false;
  } else {
    setSuccess(dateNaissance);
  }
  if (entreprise.value.trim() === "") {
    setError(entreprise, "Le nom de l'entreprise est requis !");
    noError = false;
  } else {
    setSuccess(entreprise);
  }

  if (secteur.value === "") {
    setError(secteur, "Veuillez choisir un secteur d'activité.");
    noError = false;
  } else {
    setSuccess(secteur);
  }

  if (!document.querySelector('input[name="tailleEquipe"]:checked')) {
    document.getElementById("tailleEquipeError").innerText =
      "Veuillez choisir la taille de l'équipe.";
    noError = false;
  } else {
    document.getElementById("tailleEquipeError").innerText = "";
  }
  if (username.value.trim() === "") {
    setError(username, "Le nom d'utilisateur est requis !");
    noError = false;
  } else if (
    username.value.length < 3 ||
    username.value.length > 20 ||
    username.value.includes(" ")
  ) {
    setError(
      username,
      "Le nom d'utilisateur doit avoir 3 à 20 caractères sans espaces.",
    );
    noError = false;
  } else {
    setSuccess(username);
  }

  if (password.value.trim() === "") {
    setError(password, "Le mot de passe est requis !");
    noError = false;
  } else if (!isValidPassword(password.value)) {
    setError(
      password,
      "Minimum 8 caractères, 1 majuscule, 1 chiffre et 1 caractère spécial.",
    );
    noError = false;
  } else {
    setSuccess(password);
  }

  if (confirmPassword.value.trim() === "") {
    setError(confirmPassword, "La confirmation est requise !");
    noError = false;
  } else if (confirmPassword.value !== password.value) {
    setError(confirmPassword, "Les mots de passe ne correspondent pas.");
    noError = false;
  } else {
    setSuccess(confirmPassword);
  }

  if (!document.querySelector('input[name="plan"]:checked')) {
    document.getElementById("planError").innerText =
      "Veuillez choisir un plan.";
    noError = false;
  } else {
    document.getElementById("planError").innerText = "";
  }

  if (!conditions.checked) {
    document.getElementById("conditionsError").innerText =
      "Vous devez accepter les conditions.";
    noError = false;
  } else {
    document.getElementById("conditionsError").innerText = "";
  }

  if (noError) {
    messageSucces.innerText = "Votre compte a été créé avec succès !";
  } else {
    messageSucces.innerText = "";
  }

  return noError;
}

password.addEventListener("input", () => {
  if (password.value === "") {
    forcePassword.innerText = "";
  } else if (password.value.length < 8) {
    forcePassword.innerText = "Force du mot de passe : faible";
  } else if (isValidPassword(password.value)) {
    forcePassword.innerText = "Force du mot de passe : fort";
  } else {
    forcePassword.innerText = "Force du mot de passe : moyen";
  }
});

function setError(element, message) {
  const formGroup = element.parentElement;

  const errorDisplay = formGroup.querySelector(".form__error");

  errorDisplay.innerText = message;
  formGroup.classList.add("error");
  formGroup.classList.remove("success");
}

function setSuccess(element, message) {
  const formGroup = element.parentElement;

  const errorDisplay = formGroup.querySelector(".form__error");

  errorDisplay.innerText = message;
  formGroup.classList.add("success");
  formGroup.classList.remove("error");
}
