function validatedata() {
  var user = document.getElementById("user").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("pass").value;
  var confirm = document.getElementById("confirm").value;
  var result = document.getElementById("result");

  if (user == "" && email == "" && pass == "" && confirm == "") {
    result.innerHTML = "Enter info buddy";
    return false;
  } else if (user.length < 5 || user.length > 15) {
    result.innerHTML = "From 5 to 15 amigo";
    return false;
  } else if (email.indexOf("@", 3) == -1) {
    result.innerHTML = "Where is @ ?";
    return false;
  } else if (pass.length < 8) {
    result.innerHTML = "Lame password";
    return false;
  } else if (pass != confirm) {
    result.innerHTML = "Match the password buddy";
    return false;
  } else {
    return true;
  }
}

result.className = "error";

// Theme toggle functionality
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem("theme") || "light";
  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }

  // Toggle theme on button click
  themeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    // Update icon and save preference
    if (body.classList.contains("dark-mode")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  });
});
