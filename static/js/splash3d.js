/* ============================================================
   Splash 3D Scene — AI-themed particle field + rotating torus
   ============================================================ */
import * as THREE from "three";

const canvas = document.getElementById("three-canvas");
if (!canvas) throw new Error("#three-canvas not found");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);

const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
camera.position.set(0, 0, 14);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
canvas.appendChild(renderer.domElement);

// ── Ambient light ──
const ambient = new THREE.AmbientLight(0x404060);
scene.add(ambient);

// ── Directional lights ──
const light1 = new THREE.DirectionalLight(0x6c63ff, 2);
light1.position.set(5, 5, 10);
scene.add(light1);

const light2 = new THREE.DirectionalLight(0x00d4aa, 1.2);
light2.position.set(-5, -5, 5);
scene.add(light2);

// ── Central object: Torus Knot (AI / neural vibe) ──
const knotGeo = new THREE.TorusKnotGeometry(1.8, 0.6, 180, 24);
const knotMat = new THREE.MeshPhongMaterial({
    color: 0x6c63ff,
    emissive: 0x2a1f8a,
    emissiveIntensity: 0.6,
    shininess: 60,
    wireframe: false,
});
const knot = new THREE.Mesh(knotGeo, knotMat);
knot.position.y = 0.5;
scene.add(knot);

// Wireframe overlay for extra detail
const wireKnot = new THREE.Mesh(
    knotGeo.clone(),
    new THREE.MeshBasicMaterial({ color: 0x8b85ff, wireframe: true, transparent: true, opacity: 0.25 })
);
wireKnot.position.copy(knot.position);
scene.add(wireKnot);

// ── Orbiting rings ──
function createRing(radius, color, opacity = 0.15) {
    const geo = new THREE.TorusGeometry(radius, 0.02, 32, 80);
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    return mesh;
}

const ring1 = createRing(3.2, 0x6c63ff, 0.2);
ring1.rotation.x = Math.PI / 3;
ring1.rotation.y = 0.2;

const ring2 = createRing(4.0, 0x00d4aa, 0.15);
ring2.rotation.x = -Math.PI / 4;
ring2.rotation.z = 0.3;

// ── Particle field (starfield) ──
const particleCount = 2000;
const particleGeo = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

const palette = [
    new THREE.Color(0x6c63ff),
    new THREE.Color(0x8b85ff),
    new THREE.Color(0x00d4aa),
    new THREE.Color(0xff6b6b),
    new THREE.Color(0xffe66d),
];

for (let i = 0; i < particleCount; i++) {
    const radius = 20 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
}

particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

const particleMat = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
});
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

// ── Mouse interaction (gentle parallax) ──
let mouseX = 0;
let mouseY = 0;
let targetRotX = 0;
let targetRotY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
});

// ── Resize ──
function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
}
window.addEventListener("resize", resize);

// ── Animate ──
function animate() {
    requestAnimationFrame(animate);

    targetRotX += (mouseY * 0.5 - targetRotX) * 0.02;
    targetRotY += (mouseX * 0.5 - targetRotY) * 0.02;

    knot.rotation.x += 0.005;
    knot.rotation.y += 0.008;
    wireKnot.rotation.x = knot.rotation.x;
    wireKnot.rotation.y = knot.rotation.y;

    ring1.rotation.z += 0.003;
    ring1.rotation.y += 0.002;
    ring2.rotation.z -= 0.002;
    ring2.rotation.x += 0.003;

    particles.rotation.x += 0.00015;
    particles.rotation.y += 0.0002;

    // Parallax camera
    camera.position.x += (targetRotY * 1.2 - camera.position.x) * 0.02;
    camera.position.y += (targetRotX * 0.8 - camera.position.y) * 0.02;
    camera.lookAt(0, 0.5, 0);

    renderer.render(scene, camera);
}

animate();