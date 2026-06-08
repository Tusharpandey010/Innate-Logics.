
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if(menuBtn && navLinks){
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.15});

reveals.forEach(item => observer.observe(item));

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  if(backTop){
    backTop.classList.toggle("show", window.scrollY > 500);
  }
});
if(backTop){
  backTop.addEventListener("click", () => {
    window.scrollTo({top:0, behavior:"smooth"});
  });
}
