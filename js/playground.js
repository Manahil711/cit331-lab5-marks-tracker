// playground.js: practice functions and objects.
const out = document.querySelector("#out");

function show(label, value) {
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  out.textContent += label + ": " + text + "\n";
  console.log(label, value);
}