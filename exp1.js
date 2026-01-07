document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const message = document.getElementById("message");

  // Basic validation
  if (password !== confirmPassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not match!";
    return;
  }

  if (password.length < 6) {
    message.style.color = "red";
    message.textContent = "Password must be at least 6 characters!";
    return;
  }

  // Success
  message.style.color = "green";
  message.textContent = `Welcome, ${name}! Registration successful.`;

  // Optionally save to localStorage
  const userData = { name, email, password };
  localStorage.setItem("userData", JSON.stringify(userData));

  // Reset form
  document.getElementById("registrationForm").reset();
});
