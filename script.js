function validateRegister() {
  const user = document.getElementById("user").value;
  const email = document.getElementById("email").value;
  const pass = document.getElementById("pass").value;

  if (user.length < 3) {
    alert("Username must be at least 3 characters");
    return false;
  }
  if (!email.includes("@")) {
    alert("Enter a valid email");
    return false;
  }
  if (pass.length < 6) {
    alert("Password must be 6+ characters");
    return false;
  }

  alert("Registration Successful!");
  return true;
}

function validateLogin() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  if (user === "" || pass === "") {
    alert("All fields required");
    return false;
  }

  alert("Login Successful!");
  return true;
}
