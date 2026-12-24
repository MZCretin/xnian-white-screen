(() => {
  // src/lib/dom.ts
  function scoped(selector) {
    const root = document.querySelector(selector);
    if (!root) return void 0;
    return {
      root,
      el: (inner) => {
        const node = root.querySelector(inner);
        if (!node) throw new Error(`Missing ${inner} inside ${selector}`);
        return node;
      },
    };
  }

  // src/components/components/ScreenPattern.astro
  var scope = scoped("[data-pattern]");
  if (scope) {
    const { root, el } = scope;
    const dialog = el("dialog");
    const preview = el(".preview");
    const output = el("output");
    const open = el("[data-open]");
    const input = el("input, select");
    const paint = () => {
      const hex = Number(input.value)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase();
      output.value = "#" + hex.repeat(3);
      preview.style.backgroundColor = dialog.style.backgroundColor =
        output.value;
    };
    const cycle = (step) => {
      if (input instanceof HTMLSelectElement) {
        const count = input.options.length;
        input.selectedIndex = (input.selectedIndex + step + count) % count;
        paint();
      } else dialog.close();
    };
    let hold;
    let native = false;
    const cancel = () => window.clearTimeout(hold);
    input.addEventListener("input", paint);
    open.disabled = false;
    open.addEventListener("click", async () => {
      dialog.showModal();
      try {
        await root.requestFullscreen();
        if (!dialog.open && document.fullscreenElement === root)
          await document.exitFullscreen();
      } catch {}
    });
    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement === root) native = true;
      else if (native) {
        native = false;
        dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      cancel();
      if (document.fullscreenElement === root)
        void document.exitFullscreen().catch(() => {});
    });
    dialog.addEventListener("click", () => cycle(1));
    dialog.addEventListener("contextmenu", (event) => event.preventDefault());
    dialog.addEventListener("pointerdown", () => {
      cancel();
      hold = window.setTimeout(() => dialog.close(), 650);
    });
    for (const type of ["pointerup", "pointercancel"])
      dialog.addEventListener(type, cancel);
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") dialog.close();
      if (event.key === "ArrowLeft" || event.key === "ArrowRight")
        cycle(event.key === "ArrowLeft" ? -1 : 1);
    });
    paint();
  }
})();
