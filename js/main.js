// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Contact form.
// GitHub Pages can't process forms, so the form posts to an outside service
// (for example Formspree). Until a real form address is set in the form's
// "action", we show a friendly note instead of sending anything.
const form = document.querySelector("#contact-form");
if (form) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.action.includes("ЗАМЕНИТЬ") || form.action.includes("%D0%97")) {
      status.textContent = "Форма пока не подключена. Пожалуйста, позвоните нам!";
      return;
    }
    status.textContent = "Отправляем…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      status.textContent = "Готово! Мы перезвоним вам в рабочее время.";
    } catch {
      status.textContent = "Не получилось отправить. Позвоните нам, так быстрее!";
    }
  });
}
