document.querySelectorAll("[data-copy]").forEach((button) => {
  const command = button.parentElement.querySelector("code");
  const status = button.closest(".quickstart").querySelector('[role="status"]');
  let timeout;

  button.hidden = false;
  button.addEventListener("click", async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(command.textContent);
      status.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(command);
      status.textContent = "Selected. Copy with Ctrl+C or ⌘C.";
    }
    timeout = setTimeout(() => { status.textContent = ""; }, 3000);
  });
});
