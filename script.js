// --- 1. THREE.JS 3D BACKGROUND ---
let scene, camera, renderer, stars, starGeo;

function init3D() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 1;
    camera.rotation.x = Math.PI / 2;

    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    starGeo = new THREE.BufferGeometry();
    let positions = [];
    for(let i=0; i<6000; i++) {
        positions.push(Math.random() * 600 - 300, Math.random() * 600 - 300, Math.random() * 600 - 300);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    
    let sprite = new THREE.TextureLoader().load('https://threejs.org/examples/textures/sprites/disc.png');
    let starMaterial = new THREE.PointsMaterial({ color: 0xaaaaaa, size: 0.7, map: sprite });
    stars = new THREE.Points(starGeo, starMaterial);
    scene.add(stars);

    animate();
}

// Movable Background Logic
document.addEventListener('mousemove', (e) => {
    let mouseX = e.clientX / window.innerWidth - 0.5;
    let mouseY = e.clientY / window.innerHeight - 0.5;
    stars.rotation.y = mouseX * 0.5;
    stars.rotation.x = mouseY * 0.5;
});

function animate() {
    stars.geometry.attributes.position.needsUpdate = true;
    stars.rotation.y += 0.001; // Constant slow drift
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

// --- 2. JUMBLE GAME LOGIC ---
const words = [
    { word: "PLANET", hint: "A large object orbiting a star" },
    { word: "NEBULA", hint: "A cloud of gas and dust in space" },
    { word: "GALAXY", hint: "A massive system of stars" },
    { word: "METEOR", hint: "A space rock entering atmosphere" }
];

let currentWord = "";

function initGame() {
    let randomObj = words[Math.floor(Math.random() * words.length)];
    currentWord = randomObj.word;
    let jumbled = currentWord.split('').sort(() => Math.random() - 0.5).join('');
    
    document.getElementById("scrambled-word").innerText = jumbled;
    document.getElementById("hint-text").innerText = "Hint: " + randomObj.hint;
    document.getElementById("message").innerText = "";
    document.getElementById("user-input").value = "";
}

function checkGuess() {
    let userVal = document.getElementById("user-input").value.toUpperCase();
    if (userVal === currentWord) {
        document.getElementById("message").innerText = "✔ CORRECT! You're a Space Voyager!";
        document.getElementById("message").style.color = "#00ff88";
    } else {
        document.getElementById("message").innerText = "✘ WRONG! Try again.";
        document.getElementById("message").style.color = "#ff4d4d";
    }
}

// Start everything
init3D();
initGame();
function checkGuess() {
    let userVal = document.getElementById("user-input").value.toUpperCase();
    if (userVal === currentWord) {
        // --- NEW DATA LOGIC ---
        let games = parseInt(localStorage.getItem('totalGamesPlayed') || 0) + 1;
        let score = parseInt(localStorage.getItem('lastScore') || 0) + 1;
        
        localStorage.setItem('totalGamesPlayed', games);
        localStorage.setItem('lastScore', score);
        // ----------------------

        document.getElementById("message").innerText = "✔ CORRECT!";
    }
}
// Keyboard Shortcut: Press 'H' for Home
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'h' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        window.location.href = 'index.html';
    }
});