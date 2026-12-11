const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if (icon) {
      if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    }
  });

  document.querySelectorAll('#navMenu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    });
  });
}

// PENGEMBANGAN MANDIRI: DARK MODE + FILTER PROYEK
const darkToggle = document.getElementById("darkToggle");
if (darkToggle) {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    darkToggle.textContent = "☀️ Light";
  }
  darkToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    darkToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    const projectGrid = document.getElementById("projectGrid");
    const cards = projectGrid ? projectGrid.querySelectorAll(".research-card") : document.querySelectorAll("#projectGrid .research-card");
    cards.forEach((card) => {
      card.style.display = filter === "all" || card.dataset.cat === filter ? "block" : "none";
    });
  });
});

document.querySelectorAll(".seven-img").forEach((img) => {
  img.style.cursor = "pointer";
  img.addEventListener("click", () => {
    window.open(img.src, "_blank");
  });
});