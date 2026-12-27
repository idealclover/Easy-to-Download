// Keep vertical page scrolling and pinch zoom available over the screenshots.
function onSwipe(surface, step) {
  let start;
  let swiped = false;
  surface.addEventListener("dragstart", (event) => event.preventDefault());
  surface.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) {
      start = null;
      return;
    }
    swiped = false;
    start = event;
    event.target.setPointerCapture(event.pointerId);
  });
  surface.addEventListener("pointercancel", () => { start = null; });
  surface.addEventListener("pointerup", (event) => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 34 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    swiped = true;
    step(dx < 0 ? 1 : -1);
  });
  surface.addEventListener("click", (event) => {
    // A drag can end with a click on the same phone. A keyboard click has detail 0.
    if (swiped && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
    swiped = false;
  }, true);
}

function bindChoices(container, surface, buttons, choose) {
  const move = (delta, focus = false) => {
    const index = buttons.findIndex(button => button.getAttribute("aria-pressed") === "true");
    const next = buttons[(index + delta + buttons.length) % buttons.length];
    if (focus) next.focus({ preventScroll: true });
    choose(next);
  };
  buttons.forEach(button => button.addEventListener("click", () => choose(button)));
  container.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1, buttons.includes(event.target));
  });
  onSwipe(surface, move);
  return move;
}

function markSelection(buttons, selected) {
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button === selected)));
}

// Slide only the image inside the bezel. Keep the current image until the next one is decoded.
function swapScreen(slot, picture, direction) {
  const previous = slot.lastElementChild;
  if (previous === picture) return;
  if (!slot.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    slot.replaceChildren(picture);
    return;
  }

  slot.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  slot.replaceChildren(previous, picture);
  const timing = { duration: 240, easing: "cubic-bezier(.22,.72,.18,1)" };
  const slide = (node, from, to) => node.animate(
    [{ transform: `translateX(${from}%)` }, { transform: `translateX(${to}%)` }],
    timing,
  );
  slide(previous, 0, direction * -100);
  const incoming = slide(picture, direction * 100, 0);
  incoming.onfinish = () => {
    if (slot.lastElementChild === picture) previous.remove();
  };
}

export function initPreview(media, gallery) {
  const scene = media.querySelector(".device-scene");
  const phone = scene.querySelector(".phone");
  const slot = phone.querySelector(".pages");
  const pager = media.querySelector(".preview-options");
  const fullSize = gallery.querySelector("#gallery-image");
  const screens = [...gallery.querySelectorAll("[data-screen]")];
  const url = name => `/images/preview/${name}.webp`;
  const indexOf = name => screens.findIndex(button => button.dataset.screen === name);

  // Use the same ordered list for the phone, pager, and full-size viewer.
  const dots = screens.map((button, index) => {
    const dot = document.createElement("button");
    dot.title = button.title;
    dot.setAttribute("aria-label", `${button.title}，第 ${index + 1} 张，共 ${screens.length} 张`);
    dot.setAttribute("aria-controls", scene.id);
    return dot;
  });
  pager.querySelector(".preview-dots").append(...dots);
  markSelection(dots, dots[indexOf(phone.dataset.shot)]);
  pager.hidden = false;

  const initial = slot.querySelector("picture");
  const cache = new Map([[phone.dataset.shot, initial]]);
  let request = 0;
  async function showScreen(dot) {
    const id = ++request;
    const index = dots.indexOf(dot);
    const { title, dataset: { screen } } = screens[index];
    const current = indexOf(phone.dataset.shot);
    markSelection(dots, dot);
    scene.setAttribute("aria-busy", "true");
    try {
      if (!cache.has(screen)) {
        const image = new Image(880, 1904);
        image.alt = title;
        image.src = url(screen);
        if (image.decode) await image.decode();
        cache.set(screen, image);
      }
      if (id !== request) return;
      const distance = index - current;
      const direction = Math.abs(distance) === screens.length - 1 ? -distance : distance;
      swapScreen(slot, cache.get(screen), Math.sign(direction));
      phone.dataset.shot = screen;
      phone.setAttribute("aria-label", "放大查看" + title);
      scene.querySelector(".envelope").hidden = screen !== "diary";
    } catch {
      if (id !== request) return;
      markSelection(dots, dots[current]);
      const status = document.querySelector(".toast");
      status.textContent = "截图加载失败，请重试";
      setTimeout(() => { status.textContent = ""; }, 2400);
    } finally {
      if (id === request) scene.removeAttribute("aria-busy");
    }
  }

  function enlarge(button) {
    markSelection(screens, button);
    fullSize.alt = `${import.meta.env.VITE_TITLE} · ${button.title}`;
    fullSize.src = url(button.dataset.screen);
  }

  const step = bindChoices(media, phone, dots, showScreen);
  pager.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => step(Number(button.dataset.step)));
  });
  bindChoices(gallery, fullSize, screens, enlarge);
  gallery.addEventListener("close", () => {
    const index = screens.findIndex(button => button.getAttribute("aria-pressed") === "true");
    showScreen(dots[index]);
  });
  return (screen = phone.dataset.shot) => enlarge(screens[indexOf(screen)]);
}
