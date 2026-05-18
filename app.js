const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg-canvas'), antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// 1. CREATE THE GRID (The Floor of the Metaverse)
const gridHelper = new THREE.GridHelper(200, 50, 0x00f3ff, 0x004444);
gridHelper.position.y = -10;
scene.add(gridHelper);

// 2. CREATE THE STAR NEBULA (Floating Particles)
const particlesGeometry = new THREE.BufferGeometry();
const count = 3000;
const positions = new Float32Array(count * 3);

for(let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 150;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.2,
    color: 0xffffff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

camera.position.z = 30;
camera.position.y = 2;

// 3. MOUSE INTERACTION STATE
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// 4. THE ANIMATION LOOP
function animate() {
    requestAnimationFrame(animate);

    // Dynamic movement based on cursor
    // The grid tilts and the camera "leans" into the movement
    targetX = mouseX * 20;
    targetY = -mouseY * 10;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // Move particles toward the user to simulate flying
    particlesMesh.rotation.y += 0.001;
    gridHelper.position.z += 0.5; // Infinite forward motion
    if (gridHelper.position.z > 4) gridHelper.position.z = 0;

    renderer.render(scene, camera);
}

animate();
function handleLogin() {
    const user = document.getElementById('username').value;
    if(user) {
        // Mock Data Tracking
        const userData = {
            name: user,
            scoreHistory: [1200, 1540, 1380, 1900, 2100],
            tileConsumption: "450 Units",
            rank: "Elite Scout",
            avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${user}` // Generates a unique cartoon tag
        };
        
        localStorage.setItem('nexusUser', JSON.stringify(userData));
        window.location.href = 'dashboard.html';
    } else {
        alert("Please enter a Player Name");
    }
}