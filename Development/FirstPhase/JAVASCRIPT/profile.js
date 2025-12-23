let form = document.getElementById("myform");
let save = document.getElementById("Save");
let cancel = document.getElementById("Cancel");
let msg = document.getElementById("message");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const githubPattern = /^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_-]+\/?$/;

window.onload = () => {
  let data = JSON.parse(localStorage.getItem("formData")) || {};
  for (let key in data) {
    if (form[key]) form[key].value = data[key];
  }
};

save.onclick = (e) => {
  e.preventDefault();

  let email = form.email ? form.email.value.trim() : "";
  let password = form.password ? form.password.value.trim() : "";
  let phone = form.phone ? form.phone.value.trim() : "";
  let dob = form.dob ? form.dob.value.trim() : "";
  let github = form.github ? form.github.value.trim() : "";
  let pincode = form.pincode ? form.pincode.value.trim() : "";


  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (email.includes("..")) {
    alert("Email address cannot contain consecutive dots (..).");
    return;
  }


  if (dob === "") {
    alert("Please enter your Date of Birth.");
    return;
  }

  if (github === "") {
    alert("Please enter your GitHub profile link.");
    return;
  }

  if (!githubPattern.test(github)) {
    alert("Please enter a valid GitHub URL (e.g., https://github.com/username).");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    alert("Mobile number must be exactly 10 digits.");
    return;
  }


  if (!/^\d{6}$/.test(pincode)) {
    alert("Pincode must be exactly 6 digits.");
    return;
  }

  
  let data = {};
  [...form.elements].forEach(el => {
    if (el.name) data[el.name] = el.value.trim();
  });

  localStorage.setItem("formData", JSON.stringify(data));

  msg.textContent = "Saved successfully!";
  msg.style.display = "block";
  msg.style.color = "green";
  setTimeout(() => msg.style.display = "none", 2000);
};

cancel.onclick = () => {
  form.reset();
  localStorage.removeItem("formData");
  msg.textContent = "Data cleared!";
  msg.style.display = "block";
  msg.style.color = "red";
  setTimeout(() => msg.style.display = "none", 2000);
};
