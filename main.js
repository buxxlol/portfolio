for (const play of document.querySelectorAll(".play")) {
  const demo = play.closest("figure").querySelector("img");
  const still = demo.getAttribute("src");
  play.hidden = false;
  play.addEventListener("click", () => {
    const start = demo.getAttribute("src") === still;
    demo.src = start ? demo.dataset.gif : still;
    play.textContent = `${start ? "Stop" : "Play"} ${play.dataset.name} demo`;
  });
}

const copy = document.querySelector("#copy");
const said = document.querySelector("#said");
let timer;
// Browsers only offer the clipboard on https and localhost.
copy.hidden = !navigator.clipboard;
copy.addEventListener("click", async () => {
  let text = "Copied";
  try {
    await navigator.clipboard.writeText(document.querySelector("#handle").textContent);
  } catch {
    text = "Could not copy";
  }
  copy.textContent = said.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => {
    copy.textContent = "Copy username";
    said.textContent = "";
  }, 1500);
});
