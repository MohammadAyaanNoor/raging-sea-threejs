import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';
import testVertexShader from './Shaders/water/vertex.vert'
import testFragmentShader from './Shaders/water/fragment.frag'

//debug
const gui = new GUI();
const debugObject = {}
debugObject.depthColor = '#ff4000'
debugObject.surfaceColor = '#151c37'


const canvas = document.querySelector('.webgl');

const scene = new THREE.Scene();

//geometry
const waterGeometry = new THREE.PlaneGeometry(2, 2, 512,512);
waterGeometry.deleteAttribute('normal')
waterGeometry.deleteAttribute('uv')

//material
const waterMaterial = new THREE.ShaderMaterial({
  vertexShader:testVertexShader,
  fragmentShader:testFragmentShader,
  side:THREE.DoubleSide,
  uniforms:{
    uTime : {value : 0},
    uBigWavesElevation : {value:0.2},
    uBigWavesFrequency : {value: new THREE.Vector2(4,1.5)},
    uBigWavesSpeed : {value:0.75},

    uSmallWavesElevation : {value:0.15},
    uSmallWavesFrequency: {value:3.0},
    uSmallWavesSpeed : {value:0.2},
    uSmallWavesIterations : {value:4.0},

    uDepthColor : {value : new THREE.Color(debugObject.depthColor)},
    uSurfaceColor : {value : new THREE.Color(debugObject.surfaceColor)},
    uColorOffset : {value : 0.925},
    uColorMultiplier : {value:1}

  }
})
gui.add(waterMaterial.uniforms.uBigWavesElevation,'value',0,1,0.001).name('uBigWavesElevation');
gui.add(waterMaterial.uniforms.uBigWavesFrequency.value,'x',0,10,0.001).name('uBigWavesFrequencyX');
gui.add(waterMaterial.uniforms.uBigWavesFrequency.value,'y',0,10,0.001).name('uBigWavesFrequencyY');
gui.add(waterMaterial.uniforms.uBigWavesSpeed,'value',0,4,0.001).name('uBigWavesSpeed');
gui.addColor(debugObject,'depthColor').name('depthColor').onChange(()=>{
  waterMaterial.uniforms.uDepthColor.value.set(debugObject.depthColor)
})
gui.addColor(debugObject,'surfaceColor').name('surfaceColor').onChange(()=>{
  waterMaterial.uniforms.uSurfaceColor.value.set(debugObject.surfaceColor)
})
gui.add(waterMaterial.uniforms.uColorOffset,'value',0,1,0.001).name('uColorOffset');
gui.add(waterMaterial.uniforms.uColorMultiplier,'value',0,10,0.001).name('uColorMultiplier');

gui.add(waterMaterial.uniforms.uSmallWavesElevation,'value',0,1,0.001).name('uSmallWavesElevation');
gui.add(waterMaterial.uniforms.uSmallWavesFrequency,'value',0,30,0.001).name('uSmallWavesFrequency');
gui.add(waterMaterial.uniforms.uSmallWavesSpeed,'value',0,4,0.001).name('uSmallWavesSpeed');
gui.add(waterMaterial.uniforms.uSmallWavesIterations,'value',0,10,1).name('uSmallWavesIterations');

const mesh = new THREE.Mesh(waterGeometry, waterMaterial);
mesh.rotation.x = -Math.PI * 0.5; // Rotate the plane to be horizontal
scene.add(mesh);

const sizes ={
  width: window.innerWidth,
  height: window.innerHeight
}

window.addEventListener('resize',()=>{
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
})

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 1;
camera.position.y = 1;
camera.position.x = 1;
camera.lookAt(mesh.position);
scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const clock = new THREE.Clock();

function tick(){
  const elapsedTime = clock.getElapsedTime();
  waterMaterial.uniforms.uTime.value = elapsedTime;
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
}
tick();