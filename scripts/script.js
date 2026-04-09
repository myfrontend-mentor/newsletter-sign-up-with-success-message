const form = document.querySelector("form")
const email = document.getElementById("email")
const emailError = document.querySelector(".error-message")
const submitBtn = document.querySelector(".submit-btn")
const dismissBtn = document.querySelector(".dismiss-btn")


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
    document.querySelector(".success-message").removeAttribute("hidden")
    document.querySelector(".submitted-email").textContent = email
  }
}

function handleDismiss(event) {
  event.preventDefault()
  document.querySelector("main").removeAttribute("hidden")
  document.querySelector(".success-message").setAttribute("hidden", "")
  email.value = ""
}

form.addEventListener("submit", handleSubmit)
dismissBtn.addEventListener("click", handleDismiss)