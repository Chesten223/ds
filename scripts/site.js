(() => {
  const page = document.body.dataset.page;

  if (page === "signin") {
    const modal = document.querySelector("[data-captcha-modal]");
    const openBtn = document.querySelector("[data-open-captcha]");
    const closeBtn = document.querySelector("[data-close-captcha]");
    const refreshBtn = document.querySelector("[data-refresh-captcha]");
    const hintBtn = document.querySelector("[data-captcha-done]");
    const loginBtn = document.querySelector("[data-go-chat]");
    const phoneInput = document.querySelector("#phone");
    const codeInput = document.querySelector("#code");

    const openModal = () => modal?.classList.remove("hidden");
    const closeModal = () => modal?.classList.add("hidden");
    const pulseField = (field) => {
      const shell = field?.closest(".input-shell");
      if (!shell) return;
      shell.style.borderColor = "rgba(255, 92, 92, 0.8)";
      shell.style.boxShadow = "0 0 0 4px rgba(255, 92, 92, 0.1)";
      window.setTimeout(() => {
        shell.style.borderColor = "";
        shell.style.boxShadow = "";
      }, 900);
    };

    openBtn?.addEventListener("click", openModal);
    closeBtn?.addEventListener("click", closeModal);
    refreshBtn?.addEventListener("click", () => {
      const stage = document.querySelector(".captcha-art");
      stage?.classList.remove("spin");
      void stage?.offsetWidth;
      stage?.classList.add("spin");
    });
    hintBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    loginBtn?.addEventListener("click", () => {
      if (!phoneInput?.value.trim()) {
        pulseField(phoneInput);
        phoneInput?.focus();
        return;
      }
      if (!codeInput?.value.trim()) {
        pulseField(codeInput);
        codeInput?.focus();
        return;
      }
      window.location.href = "./chat.html";
    });
  }

  if (page === "chat") {
    const chips = [...document.querySelectorAll("[data-model]")];
    const uploadHint = document.querySelector("[data-upload-hint]");
    const uploadBtn = document.querySelector("[data-upload-btn]");
    const prompt = document.querySelector("#prompt");
    const toggles = [...document.querySelectorAll("[data-toggle]")];

    const hints = {
      default: "Only text is extracted in Instant Mode. Upload docs or images.",
      expert: "Expert Mode doesn’t support file uploads.",
      vision: "Upload docs or images. Vision mode keeps visual structure.",
    };

    const applyModel = (model) => {
      chips.forEach((chip) => chip.classList.toggle("active", chip.dataset.model === model));
      if (uploadHint) uploadHint.textContent = hints[model];
      if (uploadBtn) uploadBtn.disabled = model === "expert";
      if (prompt) {
        prompt.placeholder =
          model === "expert"
            ? "Message DeepSeek Expert…"
            : model === "vision"
              ? "Drop an image or describe what you want to inspect…"
              : "Message DeepSeek…";
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => applyModel(chip.dataset.model));
    });

    toggles.forEach((toggle) => {
      toggle.addEventListener("change", () => {
        const label = toggle.closest(".toggle");
        label?.classList.toggle("active", toggle.checked);
      });
    });

    applyModel("default");
  }
})();
