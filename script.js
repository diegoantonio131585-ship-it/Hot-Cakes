/*
  CONFIGURACIÓN DEL NEGOCIO
  1. Sustituye el número de WhatsApp por el número real con código de país.
     México: 52 + número de 10 dígitos. No incluyas +, espacios ni guiones.
  2. Los nombres y precios de ejemplo están en index.html; actualízalos antes de publicar.
*/
const WHATSAPP_NUMBER = "52XXXXXXXXXX";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

function sendWhatsApp(message) {
  const isConfigured = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
  if (!isConfigured) {
    showToast("Para activar los pedidos, agrega el número real de WhatsApp en script.js.");
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.getAttribute("data-product") || "hotcakes";
    sendWhatsApp(`¡Hola! Me interesa pedir ${product}. ¿Me podrían compartir el precio y la disponibilidad?`);
  });
});

const contactButton = document.getElementById("contactWhatsapp");
if (contactButton) {
  contactButton.addEventListener("click", () => {
    sendWhatsApp("¡Hola! Vi su página y me gustaría conocer el menú y hacer un pedido.");
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
