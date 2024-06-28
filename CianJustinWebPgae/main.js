const nav = document.querySelector("nav");
let timeoutId;

const sectionsToHideNav = ["about", "projects", "blog", "contact"];

window.addEventListener("scroll", () => {
  const currentSection = getCurrentSection();

  if (currentSection && sectionsToHideNav.includes(currentSection)) {
    if (window.scrollY > 0) {
      nav.style.top = "0";
      clearTimeout(timeoutId);
    } else {
      nav.style.top = "-100px";
      timeoutId = setTimeout(() => {
        nav.style.top = "-100px";
      }, 3000);
    }
  } else {
    nav.style.top = "0";
    clearTimeout(timeoutId);
  }
});

function getCurrentSection() {
  const sections = document.querySelectorAll("section");

  for (const section of sections) {
    const rect = section.getBoundingClientRect();

    if (rect.top <= 0 && rect.bottom > 0) {
      return section.id;
    }
  }

  return null;
}
