const menuButton=document.querySelector('.menu-btn');const nav=document.querySelector('#nav');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();
// Portfolio scroll reveal animations
document.addEventListener("DOMContentLoaded", function () {

  const elements = document.querySelectorAll(
    ".section, .skill-card, .project, .job, .contact-section"
  );

  elements.forEach(element => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => observer.observe(element));

});
