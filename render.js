window.BarnFind = {
renderScale: 1,
running: false
};

(async function () {
try {
const THREE = await import(
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
);

const canvas = document.getElementById("scene");

const renderer = new THREE.WebGLRenderer({
canvas,
antialias: true
});

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa6afa6);
scene.fog = new THREE.FogExp2(0xa6afa6, 0.008);

const camera = new THREE.PerspectiveCamera(
55, innerWidth / innerHeight, 0.1, 1000
);

const ambient = new THREE.HemisphereLight(
0xe7e5d7, 0x555044, 2
);

scene.add(ambient);

const sun = new THREE.DirectionalLight(
0xffe6c1, 3
);

sun.position.set(30, 45, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -40;
sun.shadow.camera.right = 40;
sun.shadow.camera.top = 40;
sun.shadow.camera.bottom = -40;

scene.add(sun);

function material(color, roughness = 0.85) {
return new THREE.MeshStandardMaterial({
color, roughness
});
}

function box(w, h, d, x, y, z, mat) {
const mesh = new THREE.Mesh(
new THREE.BoxGeometry(w, h, d), mat
);

mesh.position.set(x, y, z);
mesh.castShadow = true;
mesh.receiveShadow = true;
scene.add(mesh);
return mesh;
}

const ground = new THREE.Mesh(
new THREE.PlaneGeometry(600, 600),
material(0x69734c)
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const concrete = material(0x77776c);
const steel = material(0x393e3b);
const wood = material(0x665342);
const roof = material(0x754b36);

box(16, 0.2, 12, 0, 0.1, 0, concrete);
box(16, 5, 0.25, 0, 2.5, -6, wood);
box(0.25, 5, 12, -8, 2.5, 0, wood);
box(0.25, 5, 12, 8, 2.5, 0, wood);

for (let x = -7.5; x <= 8; x += 2.5) {
box(0.18, 5, 0.35, x, 2.5, -5.8, steel);
}

const roofLeft = box(
9.3, 0.2, 13, -4, 6.2, 0, roof
);

roofLeft.rotation.z = 0.3;

const roofRight = box(
9.3, 0.2, 13, 4, 6.2, 0, roof
);

roofRight.rotation.z = -0.3;

box(3, 0.15, 0.9, -5, 1, -5, steel);
box(0.15, 1, 0.8, -6.3, 0.5, -5, steel);
box(0.15, 1, 0.8, -3.7, 0.5, -5, steel);

box(1.3, 2.2, 0.7, 6, 1.1, -5, steel);

const road = box(
7, 0.03, 150, 0, 0.025, 81,
material(0x827b69)
);

function tree(x, z, height) {
const trunk = new THREE.Mesh(
new THREE.CylinderGeometry(
0.15, 0.3, height * 0.65, 8
),
wood
);

trunk.position.set(x, height * 0.325, z);
trunk.castShadow = true;
scene.add(trunk);

for (let i = 0; i < 3; i++) {
const leaves = new THREE.Mesh(
new THREE.ConeGeometry(
height * (0.25 - i * 0.045),
height * 0.55, 10
),
material(0x405538)
);

leaves.position.set(
x, height * (0.5 + i * 0.18), z
);

leaves.castShadow = true;
scene.add(leaves);
}
}

for (let i = 0; i < 45; i++) {
const angle = i * 2.39996;
const radius = 24 + (i % 9) * 5;

tree(
Math.cos(angle) * radius,
Math.sin(angle) * radius,
5 + (i % 5)
);
}

function resize() {
renderer.setPixelRatio(
Math.min(devicePixelRatio, 2) *
window.BarnFind.renderScale
);

renderer.setSize(innerWidth, innerHeight);
camera.aspect = innerWidth / innerHeight;
camera.updateProjectionMatrix();
}

addEventListener("resize", resize);
resize();

Object.assign(window.BarnFind, {
THREE,
renderer,
scene,
camera,
resize,
running: true
});

const clock = new THREE.Clock();

function animate() {
requestAnimationFrame(animate);

const t = clock.getElapsedTime();
const angle = 0.65 + Math.sin(t * 0.12) * 0.2;

camera.position.set(
Math.sin(angle) * 24,
9,
Math.cos(angle) * 24
);

camera.lookAt(0, 2.2, 0);
renderer.render(scene, camera);
}

animate();

document.getElementById("status").textContent =
"FOUNDATION / 0.1.0 / WEBGL READY";

} catch (error) {
console.error(error);

document.getElementById("status").textContent =
"RENDER ERROR: " + error.message;
}
})();
