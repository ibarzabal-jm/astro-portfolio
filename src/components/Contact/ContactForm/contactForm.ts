import { showToast } from "@src/utils/toast";
import { clientMessages } from "@src/i18n/client";

document.addEventListener("submit", async (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement) || form.id !== "contact-form") return;
  e.preventDefault();
  const t = clientMessages();
  const formData = new FormData(form);

  const fetchUrl = "https://api.web3forms.com/submit";

  try {
    const response = await fetch(fetchUrl, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      showToast(t.sent);
      form.reset();

      const confetti = (await import("canvas-confetti")).default;

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else {
      throw new Error("Error en el envío del formulario");
    }
  } catch (error) {
    console.error("Error:", error);
    showToast(
      t.sendError,
      "error"
    );
  }
});
