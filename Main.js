// ====== Dynamic Year in Footer ======
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

// ====== Mobile Menu Toggle ======
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.querySelector(".main-nav");

if (navToggle && navMenu) {
  navToggle.addEventListener("change", () => {
    if (navToggle.checked) {
      navMenu.classList.add("active");
    } else {
      navMenu.classList.remove("active");
    }
  });
}

// ====== Floating Cards Animation ======
const floatingCards = document.querySelectorAll(".floating-card");

function floatElements() {
  floatingCards.forEach((card, index) => {
    const speed = 2 + index; // different speeds for variation
    card.style.transform = `translateY(${Math.sin(Date.now() / 500 * speed) * 8}px)`;
  });
  requestAnimationFrame(floatElements);
}

if (floatingCards.length > 0) {
  floatElements();
}

// ===== Custom Stylish Cursor =====
const cursor = document.getElementById("custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.pageX + "px";
  cursor.style.top = e.pageY + "px";
});

// Make cursor grow when clicking
document.addEventListener("mousedown", () => {
  cursor.style.width = "30px";
  cursor.style.height = "30px";
});

document.addEventListener("mouseup", () => {
  cursor.style.width = "18px";
  cursor.style.height = "18px";
});

// Optional: Hover effect on links & buttons
const hoverElements = document.querySelectorAll("a, button");

hoverElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.6)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  });
});
