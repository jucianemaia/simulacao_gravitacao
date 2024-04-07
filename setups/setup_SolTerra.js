const options = {
    targetSelector: '#sceneSolTerra',
    width: 1000, height: 450,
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
loader.load("./images/universe-8k.jpg", function (texture){
    scene.background = texture;
});

const camera = new THREE.PerspectiveCamera(
    50, options.width / options.height,
);

camera.position.z = 6;

scene.add( new THREE.AxesHelper() );


/* const scene = new THREE.Scene()
scene.background = new THREE.Color( 0xe0e0e0 )
scene.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/ 
function resize()
{
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)