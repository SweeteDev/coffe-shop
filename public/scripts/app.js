//elements
const toggleThemeBtns = document.querySelectorAll(".toggle-theme");
const sumbenuOpenBtn = document.querySelector(".sumbenu-open-btn");
const subMenu = document.querySelector(".submenu");
const nav = document.querySelector(".nav");
const overlay = document.querySelector(".overlay");
const navBar = document.querySelector(".nav-bar");
const xMark = document.querySelector(".x-mark");
const cartOpenBtn = document.querySelector(".cart-icon");
const cartCloseBtn = document.querySelector(".close-btn");
const navCart = document.querySelector(".nav-cart");

const stars = document.querySelectorAll(".star");
const savedState = JSON.parse(localStorage.getItem("starsState")) || [];

//--> dark mode
toggleThemeBtns.forEach((btns) => {
  btns.addEventListener("click", () => {
    if (localStorage.theme === "dark") {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  });
});

//--> colore and open sumbenu in mobile design
sumbenuOpenBtn.addEventListener("click", (e) => {
  e.currentTarget.parentElement.classList.toggle("text-orange-300");
  subMenu.classList.toggle("open-submenu");
});

//OPEN AND CLOSE MENU IN MOBILE DESIGN
const toggleElements = (element, className) => {
  element.classList.toggle(className);
};
const handleToggle = (
  triggerElement,
  targetElement,
  overlayElement,
  className
) => {
  triggerElement.addEventListener("click", () => {
    toggleElements(targetElement, className);
    toggleElements(overlayElement, "open-overlay");
  });
};
handleToggle(navBar, nav, overlay, "right-0");
handleToggle(xMark, nav, overlay, "right-0");

handleToggle(cartOpenBtn, navCart, overlay, "left-0");
handleToggle(cartCloseBtn, navCart, overlay, "left-0");

// toggle color of stars

stars.forEach((star, index) => {
  if (savedState[index]) {
    star.classList.add("text-yellow-400");
    star.classList.remove("text-gray-400");
  } else {
    star.classList.add("text-gray-400");
    star.classList.remove("text-yellow-400");
  }

  // تنظیم ایونت کلیک برای هر ستاره
  star.addEventListener("click", () => {
    const isYellow = star.classList.contains("text-yellow-400");
    star.classList.toggle("text-yellow-400", !isYellow);
    star.classList.toggle("text-gray-400", isYellow);
    savedState[index] = !isYellow; // به‌روزرسانی وضعیت در آرایه
    localStorage.setItem("starsState", JSON.stringify(savedState)); // ذخیره در LocalStorage
  });
});
