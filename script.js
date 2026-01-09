let search = document.getElementById("search-btn");
let searchForm = document.querySelector(".searchform");

let btnCart = document.getElementById("cart-btn");
let shoppingCart = document.querySelector(".shopping-cart");

let btnLogin = document.getElementById("login-btn");
let login = document.querySelector(".login");

let btnMenu = document.getElementById("menu-btn");
let navbar = document.querySelector(".navbar");

search.addEventListener("click", () => {
  navbar.classList.remove("active");
  searchForm.classList.toggle("active");
  shoppingCart.classList.remove("active");
  login.classList.remove("active");
});

btnCart.addEventListener("click", () => {
  navbar.classList.remove("active");
  searchForm.classList.remove("active");
  shoppingCart.classList.toggle("active");
  login.classList.remove("active");
});

btnLogin.addEventListener("click", () => {
  navbar.classList.remove("active");
  searchForm.classList.remove("active");
  shoppingCart.classList.remove("active");
  login.classList.toggle("active");
});

btnMenu.addEventListener("click", () => {
  navbar.classList.toggle("active");
  searchForm.classList.remove("active");
  shoppingCart.classList.remove("active");
  login.classList.remove("active");
});

var swiper = new Swiper(".product-slider", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInetraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".review-slider", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInetraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
