
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;


    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

  
    if (!email || !pass) {
      alert("Please fill in both fields ");
      return;
    }

 
    const matchedUser = savedUsers.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === pass
    );

    if (matchedUser) {
      alert("Login Successful ✅");
      window.location.href = "Welcome.html"; 
    } else {
      alert("Email or password is incorrect ");
    }
  });




