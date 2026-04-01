import { splits } from "./data/splits.js";

const select = document.getElementById("splitSelect");
const info = document.getElementById("splitInfo");

select.addEventListener("change", () => {
  const split = splits[select.value];

  if (!split) {
    info.classList.add("hidden");
    return;
  }

  info.innerHTML = `
    <h3>${split.name}</h3>
    <p><strong>Frequency:</strong> ${split.frequency}</p>
    <p><strong>Best for:</strong> ${split.bestFor}</p>

    <h4>Why choose it</h4>
    <ul>${split.whyChoose.map(item => `<li>${item}</li>`).join("")}</ul>

    <h4>Why not</h4>
    <ul>${split.whyNot.map(item => `<li>${item}</li>`).join("")}</ul>
  `;

  info.classList.remove("hidden");
});