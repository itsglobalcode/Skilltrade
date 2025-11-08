// Login form handler
const loginForm = document.getElementById("loginForm")
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    // Here you would normally send data to a server
    console.log("Login attempt:", { email, password })

    // Simulate successful login
    alert("Login successful! (This is a demo)")
    window.location.href = "index.html"
  })
}

// Signup form handler
const signupForm = document.getElementById("signupForm")
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    const confirmPassword = document.getElementById("confirmPassword").value

    // Validate passwords match
    if (password !== confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    // Here you would normally send data to a server
    console.log("Signup attempt:", { name, email, password })

    // Simulate successful signup
    alert("Account created successfully! (This is a demo)")
    window.location.href = "login.html"
  })
}
