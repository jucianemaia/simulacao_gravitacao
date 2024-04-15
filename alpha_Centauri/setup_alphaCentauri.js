const optionsAlphaCentauri = {
    targetSelector: '#sceneAlphaCentauri',
    width: 1000, height: 450,
    backgroundColor: 0x4169E1,
}

const rendererAlphaCentauri = new THREE.WebGL1Renderer();

rendererAlphaCentauri.setSize(
    optionsAlphaCentauri.width, optionsAlphaCentauri.height
);

document.querySelector(
    optionsAlphaCentauri.targetSelector
).appendChild(rendererAlphaCentauri.domElement);

/*-------- Cena Principal ---------*/
const sceneAlphaCentauri = new THREE.Scene();
sceneAlphaCentauri.backgroundColor = new THREE.Color(
    optionsAlphaCentauri.backgroundColor,
);

const loaderAlphaCentauri = new THREE.TextureLoader();
loaderAlphaCentauri.load("./images/universe-8k.jpg", function (texture){
    sceneAlphaCentauri.background = texture;
});

/*-------- Camera Principal ---------*/
const cameraAlphaCentauri = new THREE.PerspectiveCamera(
    50, optionsAlphaCentauri.width / optionsAlphaCentauri.height,
);
cameraAlphaCentauri.position.z = 6;

/*-------- Coordenadas ---------*/
sceneAlphaCentauri.add( new THREE.AxesHelper() );


/* const sceneAlphaCentauri = new THREE.Scene()
sceneAlphaCentauri.background = new THREE.Color( 0xe0e0e0 )
sceneAlphaCentauri.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(cameraAlphaCentauri, rendererAlphaCentauri.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/
function resize()
{
    cameraAlphaCentauri.aspect = window.innerWidth / window.innerHeight
    cameraAlphaCentauri.updateProjectionMatrix()
    rendererAlphaCentauri.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)