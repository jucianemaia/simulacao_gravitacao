const options = {
    targetSelector: '#scene',
    width: 1400, height: 700,
    backgroundColor: 0x4169E1,
}

const renderer = new THREE.WebGL1Renderer();

renderer.setSize(
    options.width, options.height
);

document.querySelector(
    options.targetSelector
).appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.backgroundColor = new THREE.Color(
    options.backgroundColor,
);

const loader = new THREE.TextureLoader();
loader.load("./images/universe.png", function (texture){
    scene.background = texture;
});

const camera = new THREE.PerspectiveCamera(
    50, options.width / options.height,
);

camera.position.z = 6;