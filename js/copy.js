// ============================================================
// Copiar informações do evento e código Pix
// ============================================================

(function () {
  const INFO_TEXT = [
    "Local: Rua Dois, número 96 — Capim, Governador Valadares",
    "Data: 23 de Janeiro de 2026",
    "Horário: 16h30"
  ].join("\n");

  const PIX_TEXT =
    "00020126560014br.gov.bcb.pix0111126897286050219Presentes_Casamento5204000053039865802BR5919JOSE_GUSTAVO_COELHO6015GOVERNADOR_VALA62290525Kx7TYMYgO8CeeSjEcF78NGuUb63041CCF";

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

  function setupCopyButton(id, text) {
    const button = document.getElementById(id);
    if (!button) return;

    let feedbackTimer = null;

    button.addEventListener("click", async () => {
      try {
        await copyText(text);

        button.classList.add("copied");
        clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => {
          button.classList.remove("copied");
        }, 2000);
      } catch (error) {
        console.error("Erro ao copiar:", error);
      }
    });
  }

  setupCopyButton("copiar-info", INFO_TEXT);
  setupCopyButton("copiar-pix", PIX_TEXT);
})();
