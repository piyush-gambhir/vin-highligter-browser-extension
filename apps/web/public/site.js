/* global document, window, navigator, clearTimeout, setTimeout */
const choices = document.querySelectorAll(".choices button");
for (const button of choices) {
  button.addEventListener("click", () => {
    for (const choice of choices) {
      choice.setAttribute("aria-pressed", String(choice === button));
      document.getElementById(choice.getAttribute("aria-controls")).hidden =
        choice !== button;
    }
  });
}
const copy = document.querySelector(".copy");
let timer;
copy.addEventListener("click", async () => {
  const code = document.querySelector(".install code");
  let success = false;
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(code.textContent);
      success = true;
    } else {
      window.getSelection().selectAllChildren(code);
      success = document.execCommand("copy");
      if (success) window.getSelection().removeAllRanges();
    }
  } catch {
    window.getSelection().selectAllChildren(code);
  }
  const status = copy.querySelector("span");
  status.textContent = success ? "Copied" : "Selected. Use Copy.";
  clearTimeout(timer);
  timer = setTimeout(() => {
    status.textContent = "Copy";
  }, 2100);
});

const listing = document.querySelector("#listing");
function highlight() {
  const matches = listing.value.match(/\b[A-HJ-NPR-Z0-9]{17}\b/g) ?? [];
  document.querySelector(".matches").replaceChildren(
    ...matches.map((value) => {
      const tag = document.createElement("strong");
      tag.textContent = value;
      return tag;
    }),
  );
  document.querySelector(".surface output").textContent =
    matches.length === 1 ? "1 match" : matches.length + " matches";
}
listing.addEventListener("input", highlight);
highlight();
