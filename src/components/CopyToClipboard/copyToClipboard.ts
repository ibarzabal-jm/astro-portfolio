import { showToast } from "../../utils/toast";
import { clientMessages } from "../../i18n/client";

function setupCopyToClipboard() {
  const copyButtons = document.querySelectorAll(".copy-button");

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const textToCopy = button.getAttribute("data-value");

      if (textToCopy) {
        try {
          await navigator.clipboard.writeText(textToCopy);

          copyButtons.forEach((btn) => btn.classList.remove("copied"));

          button.classList.add("copied");

          showToast(clientMessages().copied, "success");

          setTimeout(() => {
            button.classList.remove("copied");
          }, 3000);
        } catch (err) {
          console.error("Failed to copy text: ", err);
          showToast(clientMessages().copyError, "error");
        }
      }
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupCopyToClipboard);
} else {
  setupCopyToClipboard();
}

document.addEventListener("astro:after-swap", setupCopyToClipboard);
