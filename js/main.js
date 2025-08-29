"use strict";
window.addEventListener("load", function () {
  const mobileMenuBtn = document.querySelector(".mobile_menu-btn");
  const menu = document.querySelector(".menu");

  mobileMenuBtn.addEventListener("click", function () {
    if (this.classList.contains("active")) {
      this.classList.remove("active");
      menu.classList.remove("menu_active");
    } else {
      this.classList.add("active");
      menu.classList.add("menu_active");
    }
  });

  try {
    new Swiper(".testimonials-slider", {
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  } catch {}
});
