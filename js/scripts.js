// || Theme Toggle
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "Toggle Light Mode";
  } else {
    toggleBtn.textContent = "Toggle Dark Mode";
  }
});

// || Contact Form Validation
const submitBtn = document.getElementById("submitBtn");
submitBtn.addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const alert = document.getElementById("formAlert");

  // Reset alert
  alert.className = "alert";
  alert.textContent = "";

  if (name === "" || email === "") {
    alert.textContent = "Please fill in your name and email.";
    alert.className = "alert error";
    return;
  }

  alert.textContent = "Message sent successfully! Thank you, " + name + ".";
  alert.className = "alert success";

  // Clear fields after success
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
});