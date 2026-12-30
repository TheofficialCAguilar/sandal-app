// Types and deletes only the folder in the headline. Its line has a fixed place, so nothing else moves.
const folders = ["Downloads folder", "Desktop", "Documents"];
const typed = document.getElementById("typed");
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
let folder = 0, length = folders[0].length, deleting = true, timer;

function tick() {
  length += deleting ? -1 : 1;
  typed.textContent = folders[folder].slice(0, length);
  let wait = deleting ? 35 : 75;
  if (deleting && length === 0) {
    deleting = false;
    folder = (folder + 1) % folders.length;
    wait = 250;
  } else if (!deleting && length === folders[folder].length) {
    deleting = true;
    wait = 2400;
  }
  timer = setTimeout(tick, wait);
}

// With motion turned off, the whole headline stays as it is.
function start() {
  clearTimeout(timer);
  folder = 0;
  length = folders[0].length;
  deleting = true;
  typed.textContent = folders[0];
  if (!still.matches) timer = setTimeout(tick, 2400);
}
still.addEventListener("change", start);
start();
