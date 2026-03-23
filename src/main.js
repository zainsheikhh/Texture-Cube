import * as THREE from 'three';

const scene = new THREE.Scene();


const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
const barcaTexture = loader.load('/barca.jpg'); // ← notice the leading slash

const canvas = document.createElement('canvas');
canvas.width = 512;
canvas.height = 512;

const ctx = canvas.getContext('2d');

ctx.fillStyle = 'black';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// text
ctx.fillStyle = 'white';
ctx.font = '30px Arial';
ctx.textAlign = 'center';

ctx.fillText('Zain Sheikh', 256, 220);
ctx.fillText('B23110006182', 256, 280);

const textTexture = new THREE.CanvasTexture(canvas);

const materials = [
  new THREE.MeshBasicMaterial({ map: barcaTexture }), 
  new THREE.MeshBasicMaterial({ map: barcaTexture }), 
  new THREE.MeshBasicMaterial({ map: barcaTexture }), 
  new THREE.MeshBasicMaterial({ map: barcaTexture }), 
  new THREE.MeshBasicMaterial({ map: textTexture }),  
  new THREE.MeshBasicMaterial({ map: barcaTexture })  
];

const geometry = new THREE.BoxGeometry();
const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);


camera.position.z = 5;

cube.rotation.y = Math.PI / 4;

function animate() {
  requestAnimationFrame(animate);

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();