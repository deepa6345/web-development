

let login = document.getElementById("login");
login.addEventListener('click', () => {
  window.location.href = "/FED Project 1/sign.html";
});

let signup = document.getElementById("signup");
signup.addEventListener('click', () => {
  window.location.href = "/FED Project 1/login.html";
});

let sin = document.getElementById("abc");
sin.addEventListener('click', () => {
  window.location.href = "/FED Project 1/sign.html";
});




const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let index = 0;

function resetClasses() {
  slides.forEach(slide => {
    slide.classList.remove("active", "left-out", "right-out");
  });
}

function showSlide(newIndex) {
  if (newIndex === index) return;

  let oldIndex = index;
  index = newIndex;

  resetClasses();

  if (newIndex > oldIndex || (oldIndex === slides.length - 1 && newIndex === 0)) {
    slides[oldIndex].classList.add("left-out");
  } else {
    slides[oldIndex].classList.add("right-out");
  }

  
  setTimeout(() => {
    slides[newIndex].classList.add("active");
  }, 20);


  dots.forEach(d => d.classList.remove("active"));
  dots[newIndex].classList.add("active");
}

document.querySelector(".next").addEventListener("click", () => {
  showSlide((index + 1) % slides.length);
});

document.querySelector(".prev").addEventListener("click", () => {
  showSlide((index - 1 + slides.length) % slides.length);
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

