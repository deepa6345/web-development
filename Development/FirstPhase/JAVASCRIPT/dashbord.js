let abc = document.getElementById("over");
abc.addEventListener('click', () => {
  window.location.href = "Welcome.html"
});

let def = document.getElementById("pro");
def.addEventListener('click', () => {
  window.location.href = "profile.html"
});

let ghi = document.getElementById("sec");
ghi.addEventListener('click', () => {
  window.location.href = "security.html"
});

let klm = document.getElementById("no");
klm.addEventListener('click', () => {
  window.location.href = "notification.html"
});

let nop = document.getElementById("sup");
nop.addEventListener('click', () => {
  window.location.href = "support.html"
});
 const sss = document.getElementById("sign");
  sss.addEventListener("click", () => {
    window.location.href = "signup.html";
  });



document.addEventListener("DOMContentLoaded", () => {
  let active_user = JSON.parse(localStorage.getItem("active_user"));

  if (active_user) {
    if (document.getElementById("userName")) {
        document.getElementById("userName").innerText =
          active_user.firstName + " " + active_user.lastName;
    }

    if (document.getElementById("userEmail")) {
        document.getElementById("userEmail").innerText =
          active_user.email;
    }
  }
});


