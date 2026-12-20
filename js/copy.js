// ============================================================
// Copiar informações do evento
// ============================================================

(function () {
  const button = document.getElementById("copiar-info");
  if (!button) return;

  const INFO_TEXT = [
    "Local: Rua Dois, número 96 -- Capim, Governador Valadares",
    "Data: 23 de Janeiro de 2026",
    "Horário: 16h30"
  ].join("\n");

  let feedbackTimer = null;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // Fallback para contextos sem Clipboard API
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  button.addEventListener("click", async () => {
    try {
      await copyText(INFO_TEXT);

      button.classList.add("copied");
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        button.classList.remove("copied");
      }, 2000);
    } catch (error) {
      console.error("Erro ao copiar informações:", error);
    }
  });
})();
