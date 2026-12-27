import { initPreview } from "./preview.js";
import { getPlatform, getEmbeddedBrowser } from "./platform.js";

const siteURL = import.meta.env.VITE_URL;
const platform = getPlatform(navigator);
const browser = getEmbeddedBrowser(navigator.userAgent);
const downloads = document.querySelector(".downloads");
const otherPlatforms = document.querySelector("#other-platforms");
const links = document.querySelectorAll("[data-platform]");

// The HTML already has working links to all platforms. Only narrow the list
// when we can positively identify a device, regardless of viewport width.
if (platform) {
  const current = downloads.querySelector(`[data-platform="${platform}"]`);
  current.classList.replace("btn--secondary", "btn--primary");
  current.closest(".platform-list").prepend(current);
  current.after(otherPlatforms);
  downloads.classList.add("known");
  otherPlatforms.addEventListener("click", () => {
    const expanded = downloads.classList.toggle("expanded");
    otherPlatforms.setAttribute("aria-expanded", String(expanded));
  });
}

function openDialog(dialog) {
  if (dialog.showModal) dialog.showModal();
  else dialog.open = true;
}

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog && !event.target.closest("[data-close]")) return;
    event.preventDefault();
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const { clientX: x, clientY: y } = event;
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return;
    }
    if (dialog.close) dialog.close();
    else dialog.open = false;
  });
});

const schoolCount = document.querySelectorAll("#schools dt").length;
document.querySelector("#school-count").textContent = ` ${schoolCount} `;

const showPreview = initPreview(document.querySelector(".hero__media"), document.querySelector("#gallery"));

document.querySelectorAll("[data-open]").forEach((button) => {
  button.disabled = false;
  const dialog = document.getElementById(button.dataset.open);
  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (dialog.id === "gallery") showPreview();
    if (dialog.id === "qr-view") {
      dialog.querySelector(".qr-art").replaceChildren(document.querySelector(".qr-art svg").cloneNode(true));
      track("qr_open");
    }
    openDialog(dialog);
  });
});

const tip = document.querySelector("#browser-tip");
const direct = document.querySelector("#try-download");
links.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (browser) {
      event.preventDefault();
      document.querySelector("#browser-name").textContent = browser;
      direct.href = link.href;
      direct.dataset.target = link.dataset.platform;
      openDialog(tip);
      track("browser_tip", link.dataset.platform);
    } else {
      track("download_click", link.dataset.platform);
    }
  });
});
direct.addEventListener("click", () => track("download_click", direct.dataset.target));

const toast = document.querySelector(".toast");
let toastTimer;
async function copyAddress(text) {
  try {
    await navigator.clipboard.writeText(text);
    document.querySelector("dialog[open]")?.close?.();
    clearTimeout(toastTimer);
    toast.textContent = "下载地址已复制";
    toastTimer = setTimeout(() => { toast.textContent = ""; }, 2400);
  } catch {
    // In-app browsers and non-HTTPS previews often disallow clipboard writes.
    const manual = document.querySelector("#manual-copy");
    openDialog(manual);
    manual.querySelector("input").select();
  }
}

document.querySelectorAll(".copy-url").forEach((button) => {
  button.addEventListener("click", () => copyAddress(siteURL));
});

document.querySelector("#share-app").addEventListener("click", async () => {
  const text = import.meta.env.VITE_SHARE;
  if (navigator.share && platform) {
    try {
      await navigator.share({ title: import.meta.env.VITE_TITLE, text, url: siteURL });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  await copyAddress(`${text} ${siteURL}`);
});

// Only send analytics on the configured production site, never in a preview.
const id = import.meta.env.VITE_GCODE;
if (import.meta.env.PROD && id && location.origin === new URL(siteURL).origin) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

function track(name, target) {
  window.gtag?.("event", name, { download_platform: target });
}

document.documentElement.classList.add("js");
