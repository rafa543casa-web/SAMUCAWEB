const titles = {
  dashboard: "Painel do Psicólogo",
  patients: "Pacientes",
  daily: "Registro Diário",
  activities: "Atividades Terapêuticas",
  questionnaires: "Questionários",
  reports: "Relatórios",
  assistant: "Assistente IA de Apoio",
  privacy: "Segurança e Privacidade"
};

const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const pageTitle = document.querySelector("#page-title");
const themeToggle = document.querySelector("#theme-toggle");

function showView(id) {
  views.forEach((view) => view.classList.toggle("active", view.id === id));
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === id));
  pageTitle.textContent = titles[id] || titles.dashboard;
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

document.querySelectorAll("[data-view-target]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.viewTarget));
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
