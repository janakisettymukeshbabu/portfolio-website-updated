const html = document.documentElement;

const themeBtn = document.getElementById("theme-toggle");

const STORAGE_KEY = "theme";

const savedTheme = localStorage.getItem(STORAGE_KEY);

const prefersDark =
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const initialTheme =
  savedTheme || (prefersDark ? "dark" : "light");

html.setAttribute("data-theme", initialTheme);

themeBtn.addEventListener("click", () => {

  const currentTheme =
    html.getAttribute("data-theme");

  const nextTheme =
    currentTheme === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", nextTheme);

  localStorage.setItem(STORAGE_KEY, nextTheme);

});

const burger = document.getElementById("burger");

const mobileNav =
  document.getElementById("mobile-nav");

burger.addEventListener("click", () => {

  const isOpen =
    burger.classList.toggle("open");

  burger.setAttribute("aria-expanded", isOpen);

  if (isOpen) {

    mobileNav.removeAttribute("hidden");

    mobileNav.classList.add("open");

    document.body.style.overflow = "hidden";

  } else {

    mobileNav.setAttribute("hidden", "");

    mobileNav.classList.remove("open");

    document.body.style.overflow = "";

  }

});

mobileNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    burger.classList.remove("open");

    mobileNav.classList.remove("open");

    mobileNav.setAttribute("hidden", "");

    document.body.style.overflow = "";

  });

});