// The landing page's theme switch, its download buttons, the install line's Copy, and the hero
// window's loop. Without this the page is whole: it follows the system's theme, the loop shows its
// last frame, and the buttons lead to the download band and the install topic. The download rule is
// landing-download.js, tested on its own.
import { RELEASES_API, SYSTEMS, downloadSaid, newestRelease, offerFor, otherSystemsSaid, systemOf } from "./landing-download.js";

const RELEASES = "https://github.com/fieldvane/mktext-app/releases";
const root = document.documentElement;

// ---- The theme: the system's, until the visitor presses the switch ----------------------------------

/// Where the visitor's choice is kept. index.html's head reads the same key before the first paint.
const THEME_KEY = "mktext.site.theme";
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const themeShown = () => root.dataset.theme ?? (systemDark.matches ? "dark" : "light");
const themeSwitch = document.querySelector("[data-theme-switch]");

/// The switch says what it switches to.
function sayTheSwitch() {
  themeSwitch.setAttribute("aria-label", themeShown() === "dark" ? "Switch to the light theme" : "Switch to the dark theme");
}

themeSwitch.addEventListener("click", () => {
  const next = themeShown() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage refused (a private window): the choice holds for this visit.
  }
  sayTheSwitch();
});
systemDark.addEventListener("change", sayTheSwitch);
sayTheSwitch();

// ---- Download: the visitor's system, and its file in the newest release ------------------------------

const system = systemOf(navigator.userAgentData?.platform ?? navigator.platform, navigator.userAgent);
const buttons = document.querySelectorAll("[data-download]");
const detail = document.querySelector("[data-download-detail]");

// Said at once, from the system alone; where the buttons lead waits for the release.
for (const label of document.querySelectorAll("[data-download-label]")) label.textContent = downloadSaid(system);
for (const others of document.querySelectorAll("[data-download-others]")) others.textContent = otherSystemsSaid(system);

function say(...parts) {
  detail.replaceChildren(...parts);
  detail.hidden = false;
}

function offer({ main, others }, release) {
  if (system === "phone") {
    for (const button of buttons) button.href = RELEASES;
    say("mktext is a desktop application for Linux, macOS and Windows. Open this page on your computer to download.");
    return;
  }
  const name = SYSTEMS[system].name;
  if (main === null) {
    // No release yet, or nothing for this system in it: say so; the buttons keep leading to installing.
    say(
      release
        ? `The newest release has no installer for ${name} yet.`
        : `Installers for ${name} come with the first release.`,
    );
    return;
  }
  for (const button of buttons) button.href = main.url;
  const parts = [`${main.format.replace(/^\./, "")} · ${release.tag_name}`];
  others.forEach((one, index) => {
    const link = document.createElement("a");
    link.href = one.url;
    link.textContent = one.format;
    parts.push(index === 0 ? " · also " : " · ", link);
  });
  say(...parts);
}

const NOTHING = { main: null, others: [] };

(async () => {
  try {
    const answer = await fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!answer.ok) return offer(NOTHING, null);
    const release = newestRelease(await answer.json());
    if (release === null) return offer(NOTHING, null);
    offer(offerFor(system, release.assets), release);
  } catch {
    offer(NOTHING, null);
  }
})();

// ---- Copy the install line -------------------------------------------------------------------------

for (const button of document.querySelectorAll("[data-copy]")) {
  const source = document.getElementById(button.dataset.copy);
  const said = button.parentElement.querySelector("[data-copy-said]");
  let back;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "Copied";
      said.textContent = "Copied the install line.";
    } catch {
      // No clipboard here (an insecure page, or refused): select the line for the keyboard to copy.
      getSelection().selectAllChildren(source);
      button.textContent = "Selected";
      said.textContent = "The install line is selected. Copy it with your keyboard.";
    }
    clearTimeout(back);
    back = setTimeout(() => {
      button.textContent = "Copy";
      said.textContent = "";
    }, 2400);
  });
}

// ---- The loop: one clock, ticking only while the window is on screen ---------------------------------

/// The loop's stages, 0 to LAST, one every STAGE_EVERY milliseconds, then from the start again. The
/// stylesheet draws each from the two attributes; with neither, it draws the last.
const LAST = 5;
const STAGE_EVERY = 2200;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const loopWindow = document.querySelector("[data-loop]");
let stage = Number(root.dataset.loopStage ?? LAST);
let clock = null;
let onScreen = false;

function showStage(next) {
  stage = next;
  root.dataset.loopStage = String(next);
  root.dataset.loopAhead = Array.from({ length: LAST - next }, (_, index) => next + 1 + index).join(" ");
}

/// Less motion asked for: the last frame, and no clock.
function rest() {
  stage = LAST;
  delete root.dataset.loopStage;
  delete root.dataset.loopAhead;
}

function keepTime() {
  const ticking = onScreen && !document.hidden && !still.matches;
  if (ticking && clock === null) clock = setInterval(() => showStage(stage === LAST ? 0 : stage + 1), STAGE_EVERY);
  if (!ticking && clock !== null) {
    clearInterval(clock);
    clock = null;
  }
}

if (still.matches) rest();
still.addEventListener("change", () => {
  if (still.matches) rest();
  else showStage(0);
  keepTime();
});
new IntersectionObserver((entries) => {
  onScreen = entries.some((entry) => entry.isIntersecting);
  keepTime();
}).observe(loopWindow);
document.addEventListener("visibilitychange", keepTime);
