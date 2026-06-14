const animatedElements = document.querySelectorAll(
  ".section-heading, .destination-card, .property, .luxury-card, .gallery-item, .concierge-content, .concierge-form"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

animatedElements.forEach((element) => {
  element.classList.add("hidden");
  observer.observe(element);
});
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
window.addEventListener("load", () => {

    const preloader =
        document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add(
            "hidden-loader"
        );
    }, 1200);

});
const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;
});

const hoverElements = document.querySelectorAll("a, button, .destination-card, .luxury-card, .gallery-item");

hoverElements.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursor.classList.add("active");
  });

  element.addEventListener("mouseleave", () => {
    cursor.classList.remove("active");
  });
});
const conciergeForm = document.querySelector(".concierge-form");

if (conciergeForm) {
  conciergeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    conciergeForm.innerHTML = `
      <div class="form-success">
        <h3>Request Received</h3>
        <p>
          Thank you. Our private concierge will contact you shortly
          to craft your luxury travel experience.
        </p>
      </div>
    `;
  });
}const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        backToTop.classList.add("show-top");
    } else {
        backToTop.classList.remove("show-top");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      nav.classList.remove("active");
    });
  });
}