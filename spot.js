const brailleChars = [
  "⠁","⠃","⠉","⠙","⠑","⠋","⠓","⠊",
  "⠚","⠅","⠇","⠍","⠝","⠕","⠏","⠟",
  "⠗","⠎","⠞","⠥","⠧","⠭","⠽","⠵"
];

const grid = document.getElementById("spot-grid");
const status = document.getElementById("status");

let oddCellIndex = null;

function generateGrid() {
  grid.innerHTML = "";
  const size = 100; // 10x10
  // pick random braille char
  const base = brailleChars[Math.floor(Math.random()*brailleChars.length)];
  let odd = brailleChars[Math.floor(Math.random()*brailleChars.length)];
  while(odd === base) {
    odd = brailleChars[Math.floor(Math.random()*brailleChars.length)];
  }
  oddCellIndex = Math.floor(Math.random()*size);

  for(let i=0;i<size;i++) {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.textContent = (i===oddCellIndex)? odd : base;
    div.addEventListener("click", ()=>checkCell(i));
    grid.appendChild(div);
  }
  status.textContent = "Find the odd Braille character!";
}

function checkCell(index) {
  if(index === oddCellIndex) {
    status.textContent = "✅ Correct! You found it!";
    setTimeout(generateGrid, 1500);
  } else {
    status.textContent = "❌ Wrong, try again!";
  }
}

window.onload = generateGrid;
