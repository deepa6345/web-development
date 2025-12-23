const signupBtn = document.getElementById("signup");

signupBtn.addEventListener("click", function (event) {
  event.preventDefault();

  const firstNameField = document.getElementById("text");
  const lastNameField = document.getElementById("text1");
  const emailField = document.getElementById("email");
  const passwordField = document.getElementById("Password");
  const confirmPasswordField = document.getElementById("Password1");
  const termsChecked = document.getElementById("terms").checked;

  const firstName = firstNameField.value.trim();
  const lastName = lastNameField.value.trim();
  const email = emailField.value.trim();
  const password = passwordField.value;
  const confirmPassword = confirmPasswordField.value;

  let error = false;


  function checkEmpty(inputField) {
    if (!inputField.value.trim()) {
      inputField.style.border = "2px solid red";
      error = true;
    } else {
      inputField.style.border = "2px solid #4CAF50";
    }
  }


  checkEmpty(firstNameField);
  checkEmpty(lastNameField);
  checkEmpty(emailField);
  checkEmpty(passwordField);
  checkEmpty(confirmPasswordField);

  if (error) {
    alert("Please fill all fields");
    return;
  }


  if (email.includes("..")) {
    emailField.style.border = "2px solid red";
    alert("Email address cannot contain consecutive dots (..)");
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters long ");
    return;
  }


  if (!email.toLowerCase().endsWith("@gmail.com")) {
    emailField.style.border = "2px solid red";
    alert("Only @gmail.com email addresses are allowed");
    return;
  }


  const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
  const emailExists = existingUsers.some(user => user.email.toLowerCase() === email.toLowerCase());

  if (emailExists) {
    0





    emailField.style.border = "2px solid red";
    alert("This email is already registered");
    return;
  }

  if (password !== confirmPassword) {
    passwordField.style.border = "2px solid red";
    confirmPasswordField.style.border = "2px solid red";
    alert("Passwords do not match");
    return;
  }

  if (!email.toLowerCase().endsWith(".com")) {
    emailField.style.border = "2px solid red";
    alert("Only .com email addresses are allowed");
    return;
  }

  if (!termsChecked) {
    alert("Please accept the terms and conditions");
    return;
  }


  const newUser = { firstName, lastName, email, password };
  existingUsers.push(newUser);

  localStorage.setItem("users", JSON.stringify(existingUsers));
  localStorage.setItem("activeUser", JSON.stringify(newUser));

  alert("Account successfully created");

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});
