const form = document.querySelector("form")
const email = document.getElementById("email")
const emailError = document.querySelector(".error-message")
const submitBtn = document.querySelector(".submit-btn")
const dismissBtn = document.querySelector(".dismiss-btn")
const backdropElem = document.querySelector(".success-message")


function validateEmail(email) {
  if (!email) return "Email is required!"

  const isValidEmail = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)*$/i;
  if (!isValidEmail.test(email)) {
    return "Valid email required!"
  }

  return ""
}

function handleSubmit(event) {
  event.preventDefault()
  const formData = new FormData(form)
  const email = formData.get("email")

  const emailErrorMessage = validateEmail(email)

  if (emailErrorMessage) {
    emailError.textContent = emailErrorMessage
  }

  if (emailErrorMessage === "") {
    document.querySelector("main").setAttribute("hidden", "")
    backdropElem.removeAttribute("hidden")
    document.querySelector(".submitted-email").textContent = email
  }
}

function handleDismiss(event) {
  event.preventDefault()
  document.querySelector("main").removeAttribute("hidden")
  backdropElem.setAttribute("hidden", "")
  email.value = ""
}

function handleBackdropDismiss(event) {
  const successCardElem = document.querySelector(".success-card")
  if (!successCardElem.contains(event.target)) {
    document.querySelector("main").removeAttribute("hidden")
    backdropElem.setAttribute("hidden", "")
    email.value = ""
  }
  console.log(event.target)
}

form.addEventListener("submit", handleSubmit)
dismissBtn.addEventListener("click", handleDismiss)
backdropElem.addEventListener("click", handleBackdropDismiss)