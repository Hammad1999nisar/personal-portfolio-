document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Cursor-follow glow near bottom
  const root = document.documentElement;
  window.addEventListener("mousemove", (e) => {
    const x = `${e.clientX}px`;
    const y = `${Math.max(e.clientY, window.innerHeight * 0.8)}px`;
    root.style.setProperty("--cursor-x", x);
    root.style.setProperty("--cursor-y", y);
  });
});
