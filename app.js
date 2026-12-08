const menu = document.getElementById("menu");
const panel = document.getElementById("panel");

function mainMenu() {
menu.innerHTML = `
<button id="start">ENTER WORKSHOP</button>
<button id="settings">SETTINGS</button>
<button id="credits">CREDITS</button>
<p>Development build 0.1.0</p>
`;

document.getElementById("start").onclick = workshop;
document.getElementById("settings").onclick = settings;
document.getElementById("credits").onclick = credits;
}

function workshop() {
menu.innerHTML = `
<small>STARTER GARAGE</small>
<h2>YOUR WORKSHOP</h2>
<p>Balance: €2,500</p>
<p>Capacity: 2 vehicles</p>
<p>Location: Farmlands</p>
<button id="view">VIEW ENVIRONMENT</button>
<button id="back">MAIN MENU</button>
`;

document.getElementById("view").onclick = () => {
panel.style.display = "none";
};

document.getElementById("back").onclick = mainMenu;
}

function settings() {
menu.innerHTML = `
<h2>GRAPHICS</h2>
<p>Render scale: <span id="scaleValue"></span></p>
<input id="scale" type="range"
min="0.5" max="1.5" step="0.1">
<button id="fullscreen">FULLSCREEN</button>
<button id="back">BACK</button>
`;

const scale = document.getElementById("scale");
const value = document.getElementById("scaleValue");

scale.value = BarnFind.renderScale;
value.textContent = Math.round(scale.value * 100) + "%";

scale.oninput = () => {
BarnFind.renderScale = Number(scale.value);
value.textContent = Math.round(scale.value * 100) + "%";
if (BarnFind.resize) BarnFind.resize();
};

document.getElementById("fullscreen").onclick = async () => {
try {
if (document.fullscreenElement) {
await document.exitFullscreen();
} else {
await document.documentElement.requestFullscreen();
}
} catch {
alert("Fullscreen unavailable in this browser.");
}
};

document.getElementById("back").onclick = mainMenu;
}

function credits() {
menu.innerHTML = `
<h2>BARN FIND</h2>
<p>Created by LuckyCraft36</p>
<p>Development assistance: ChatGPT</p>
<p>3D engine: Three.js</p>
<p>Version 0.1.0 — Foundation</p>
<button id="back">BACK</button>
`;

document.getElementById("back").onclick = mainMenu;
}

addEventListener("keydown", event => {
if (event.key === "Escape") {
panel.style.display = "";
mainMenu();
}
});

mainMenu();
