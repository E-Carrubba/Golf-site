// home page image gallery
let mainPic = document.getElementById("mainPic");
let thumbs = document.getElementsByClassName("thumb");
let picCaption = document.getElementById("picCaption");

for (let i = 0; i < thumbs.length; i++) {
  thumbs[i].onclick = function() {
    mainPic.src = this.src;
    mainPic.alt = this.alt;
    picCaption.textContent = this.alt;
  };
}

// swings page: click a heading to open or close that section
let swingNames = document.getElementsByClassName("swing-name");

for (let i = 0; i < swingNames.length; i++) {
  swingNames[i].onclick = function() {
    let body = this.nextElementSibling;
    if (body.classList.contains("show")) {
      body.classList.remove("show");
    } else {
      body.classList.add("show");
    }
  };
}

// scorecard page
let defaultPar = [4, 5, 4, 3, 4, 4, 5, 3, 4, 4, 4, 3, 5, 4, 4, 5, 3, 4];

function getHoleCount() {
  let select = document.getElementById("holeCount");
  if (select.value === "9") {
    return 9;
  }
  return 18;
}

function buildTable() {
  let tableBody = document.getElementById("scoreBody");
  if (!tableBody) {
    return;
  }

  let holes = getHoleCount();
  tableBody.innerHTML = "";

  for (let i = 0; i < holes; i++) {
    let row = document.createElement("tr");

    let holeCell = document.createElement("td");
    holeCell.textContent = i + 1;

    let parCell = document.createElement("td");
    let parInput = document.createElement("input");
    parInput.type = "number";
    parInput.min = "3";
    parInput.max = "6";
    parInput.value = defaultPar[i];
    parInput.id = "par" + i;
    parCell.appendChild(parInput);

    let strokeCell = document.createElement("td");
    let strokeInput = document.createElement("input");
    strokeInput.type = "number";
    strokeInput.min = "1";
    strokeInput.max = "15";
    strokeInput.id = "strokes" + i;
    strokeCell.appendChild(strokeInput);

    row.appendChild(holeCell);
    row.appendChild(parCell);
    row.appendChild(strokeCell);
    tableBody.appendChild(row);
  }
}

function calculateScore() {
  let holes = getHoleCount();
  let totalPar = 0;
  let totalStrokes = 0;
  let filled = 0;

  for (let i = 0; i < holes; i++) {
    let parVal = document.getElementById("par" + i).value;
    let strokeVal = document.getElementById("strokes" + i).value;

    if (parVal !== "") {
      totalPar = totalPar + Number(parVal);
    }

    if (strokeVal !== "") {
      totalStrokes = totalStrokes + Number(strokeVal);
      filled = filled + 1;
    }
  }

  let results = document.getElementById("results");

  if (filled === 0) {
    results.innerHTML = "<p>Enter your strokes for at least one hole first.</p>";
    return;
  }

  let diff = totalStrokes - totalPar;
  let message = "";

  if (diff === 0) {
    message = "You shot even par.";
  } else if (diff < 0) {
    message = "You finished " + Math.abs(diff) + " under par.";
  } else {
    message = "You finished " + diff + " over par.";
  }

  results.innerHTML = "<p><strong>Holes entered:</strong> " + filled + " of " + holes + "</p>" +
    "<p><strong>Total strokes:</strong> " + totalStrokes + "</p>" +
    "<p><strong>Total par:</strong> " + totalPar + "</p>" +
    "<p>" + message + "</p>";
}

function saveScore() {
  let holes = getHoleCount();
  let parList = [];
  let strokeList = [];

  for (let i = 0; i < 18; i++) {
    let parBox = document.getElementById("par" + i);
    let strokeBox = document.getElementById("strokes" + i);
    if (parBox) {
      parList.push(parBox.value);
    } else {
      parList.push(String(defaultPar[i]));
    }
    if (strokeBox) {
      strokeList.push(strokeBox.value);
    } else {
      strokeList.push("");
    }
  }

  let data = {
    holes: holes,
    par: parList,
    strokes: strokeList
  };

  localStorage.setItem("golfScore", JSON.stringify(data));
  document.getElementById("results").innerHTML = "<p>Your score was saved on this browser.</p>";
}

function loadScore() {
  let saved = localStorage.getItem("golfScore");
  if (!saved) {
    document.getElementById("results").innerHTML = "<p>No saved score was found.</p>";
    return;
  }

  let data = JSON.parse(saved);
  document.getElementById("holeCount").value = String(data.holes);
  buildTable();

  let holes = getHoleCount();
  for (let i = 0; i < holes; i++) {
    document.getElementById("par" + i).value = data.par[i];
    document.getElementById("strokes" + i).value = data.strokes[i];
  }

  calculateScore();
}

function clearScore() {
  let holes = getHoleCount();
  for (let i = 0; i < holes; i++) {
    document.getElementById("par" + i).value = defaultPar[i];
    document.getElementById("strokes" + i).value = "";
  }
  document.getElementById("results").innerHTML = "";
}

let holeSelect = document.getElementById("holeCount");
if (holeSelect) {
  buildTable();
  holeSelect.onchange = buildTable;
  document.getElementById("calcBtn").onclick = calculateScore;
  document.getElementById("saveBtn").onclick = saveScore;
  document.getElementById("loadBtn").onclick = loadScore;
  document.getElementById("clearBtn").onclick = clearScore;
}
