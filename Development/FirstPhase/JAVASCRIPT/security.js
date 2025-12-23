
const form1 = document.getElementById("myForm1");
const clearBtn = document.getElementById("clear1");
const updateBtn = document.getElementById("update1");
const msg1 = document.getElementById("Message1");


clearBtn.addEventListener('click', () => {
  form1.reset();
  msg1.style.display = "none";
});


updateBtn.addEventListener('click', () => {
  const currentPassword = form1.currentPassword.value.trim();
  const password = form1.password.value.trim();
  const confirmPassword = form1.confirmPassword.value.trim();

 
  if (!currentPassword || !password || !confirmPassword) {
    msg1.textContent = "Please fill all fields";
    msg1.style.color = "red";
  } else if (password !== confirmPassword) {
    msg1.textContent = "Passwords do not match";
    msg1.style.color = "red";
  } else if (password.length < 8) {
    msg1.textContent = "Password must be at least 6 characters";
    msg1.style.color = "red";
  } else {
    msg1.textContent = "Password updated successfully!";
    msg1.style.color = "green";
    form1.reset();
  }
  savedData.password = newPassword;
localStorage.setItem("formData", JSON.stringify(savedData));



  msg1.style.display = "block";


  setTimeout(() => {
    msg1.style.display = "none";
  }, 2000);
});
