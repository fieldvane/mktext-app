// The conveniences of the documentation pages, the reference and the guides (docs/writing-docs.md).
// Without this a page is whole: every topic is on it, the list on the left is open, every heading
// has its id. No library; the search's rules are docs-search.js, tested on their own.
import { rank } from "./docs-search.js";

(() => {
  "use strict";

  const article = document.querySelector(".docs-layout article");
  const groups = document.getElementById("docs-groups");
  const onPage = document.getElementById("on-page");
  if (!article || !groups || !onPage) return;

  const topics = [...article.querySelectorAll("section.topic")];
  const linkFor = new Map([...groups.querySelectorAll("a[href^='#']")].map((link) => [link.hash.slice(1), link]));
  const titleOf = (heading) => heading.firstChild?.textContent?.trim() ?? "";

  // ---- Where you are: the topic, and the part of it, whose heading last passed a third of the way
  // down the window. -----------------------------------------------------------------------------
  const where = document.getElementById("on-page-where");
  let shown = null;

  /// Draws "On this page" for a topic: its parts, which are its h4 headings.
  const showPartsOf = (topic) => {
    if (topic === shown) return;
    shown = topic;
    onPage.replaceChildren();
    const parts = [...topic.querySelectorAll("h4[id]")];
    if (parts.length === 0) return;
    const heading = document.createElement("h2");
    heading.textContent = titleOf(topic.querySelector("h3"));
    const list = document.createElement("ol");
    for (const part of parts) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${part.id}`;
      link.textContent = titleOf(part);
      item.append(link);
      list.append(item);
    }
    // No link to edit the page: the site's source is in a private repository a visitor cannot open.
    onPage.append(heading, list);
  };

  const mark = () => {
    const line = window.innerHeight / 3;
    let topic = topics[0];
    for (const candidate of topics) if (candidate.getBoundingClientRect().top <= line) topic = candidate;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) topic = topics[topics.length - 1];
    for (const link of linkFor.values()) link.classList.remove("here");
    linkFor.get(topic.id)?.classList.add("here");
    showPartsOf(topic);
    let part = null;
    for (const candidate of topic.querySelectorAll("h4[id]")) if (candidate.getBoundingClientRect().top <= line) part = candidate;
    for (const link of onPage.querySelectorAll("ol a")) link.classList.toggle("here", part !== null && link.hash === `#${part.id}`);
    if (where) where.textContent = titleOf(topic.querySelector("h3"));
  };
  let pending = false;
  window.addEventListener(
    "scroll",
    () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        mark();
      });
    },
    { passive: true },
  );
  mark();

  // ---- Search: the topics holding every word, best first, each quoting where the words are. -----
  const search = document.getElementById("docs-search");
  const count = document.getElementById("docs-search-count");
  const results = document.getElementById("docs-results");
  // A topic's words as a reader meets them: each block — a paragraph, a step's title, a cell — its
  // own sentence, and the headings' "#" links left out. Read as one string the blocks ran together
  // ("Rule on itApprove"), and a quote stitched two of them into nonsense.
  const BLOCKS = "p, li, dt, dd, td, th, h4, h5, figcaption, pre, .steps strong";
  const textOf = (topic) => {
    const said = [];
    let block = null;
    const walker = document.createTreeWalker(topic, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent || parent.closest(".anchor") || parent.closest("h3")) continue;
      const within = parent.closest(BLOCKS);
      if (within !== block && said.length > 0) said.push(/[.!?:…]\s*$/.test(said[said.length - 1]) ? " " : ". ");
      block = within;
      said.push(node.textContent);
    }
    return said.join("").replace(/\s+/g, " ").trim();
  };
  const searchable = topics.map((topic) => ({
    id: topic.id,
    title: titleOf(topic.querySelector("h3")),
    lede: topic.querySelector(".lede")?.textContent ?? "",
    text: textOf(topic),
  }));
  let chosen = 0;
  const choose = (index) => {
    const rows = [...results.querySelectorAll("a")];
    if (rows.length === 0) return;
    chosen = (index + rows.length) % rows.length;
    rows.forEach((row, at) => row.setAttribute("aria-selected", String(at === chosen)));
    rows[chosen].scrollIntoView({ block: "nearest" });
  };
  const find = () => {
    const found = rank(searchable, search.value);
    const searching = search.value.trim() !== "";
    for (const group of groups.querySelectorAll(".group")) group.hidden = searching;
    results.hidden = !searching;
    results.replaceChildren();
    for (const hit of found) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${hit.id}`;
      link.setAttribute("role", "option");
      const title = document.createElement("strong");
      title.textContent = hit.title;
      const quote = document.createElement("span");
      for (const piece of hit.quote) {
        if (piece.marked) {
          const mark = document.createElement("mark");
          mark.textContent = piece.text;
          quote.append(mark);
        } else {
          quote.append(piece.text);
        }
      }
      link.append(title, quote);
      item.append(link);
      results.append(item);
    }
    count.textContent = !searching ? "" : found.length === 0 ? "No topic says that" : `${found.length} topic${found.length === 1 ? "" : "s"} · ↑↓ ⏎`;
    choose(0);
  };
  const clear = () => {
    search.value = "";
    find();
  };
  if (search && count && results) {
    search.addEventListener("input", find);
    search.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        choose(chosen + (event.key === "ArrowDown" ? 1 : -1));
      } else if (event.key === "Enter") {
        event.preventDefault();
        results.querySelectorAll("a")[chosen]?.click();
      } else if (event.key === "Escape") {
        clear();
      }
    });
    // Going to a result puts the list back, so the reader sees where they are in it.
    results.addEventListener("click", (event) => {
      if (!(event.target instanceof Element) || !event.target.closest("a")) return;
      closeLists();
      setTimeout(clear, 0);
    });
    // "/" anywhere puts the keyboard in the search, as most documentation sites do.
    document.addEventListener("keydown", (event) => {
      if (event.key !== "/" || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      event.preventDefault();
      search.focus();
    });
  }

  // ---- On a phone the two lists fold behind bars. -----------------------------------------------
  const bars = [...document.querySelectorAll(".docs-bar [aria-controls]")];
  function closeLists() {
    for (const button of bars) {
      button.setAttribute("aria-expanded", "false");
      document.getElementById(button.getAttribute("aria-controls"))?.classList.remove("open");
    }
  }
  for (const button of bars) {
    const list = document.getElementById(button.getAttribute("aria-controls"));
    if (!list) continue;
    button.addEventListener("click", () => {
      const open = !list.classList.contains("open");
      closeLists();
      list.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
    });
    // Choosing a place closes the list, so the page is what is seen next.
    list.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeLists();
    });
  }

  // ---- Code copies with one press. --------------------------------------------------------------
  for (const pre of article.querySelectorAll("pre")) {
    const box = document.createElement("div");
    box.className = "code";
    pre.replaceWith(box);
    box.append(pre);
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent ?? "");
        copy.textContent = "Copied";
      } catch {
        copy.textContent = "Select and copy";
      }
      setTimeout(() => (copy.textContent = "Copy"), 1600);
    });
    box.append(copy);
  }
})();
