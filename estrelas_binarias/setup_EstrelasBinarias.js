const optionsEstrelasBinarias = {
    targetSelector: '#sceneEstrelasBinarias',
    width: 1000, height: 450,
    backgroundColor: 0x4169E1,
}

const rendererEstrelasBinarias = new THREE.WebGL1Renderer();

rendererEstrelasBinarias.setSize(
    optionsEstrelasBinarias.width, optionsEstrelasBinarias.height
);

document.querySelector(
    optionsEstrelasBinarias.targetSelector
).appendChild(rendererEstrelasBinarias.domElement);

/*-------- Cena Principal ---------*/
const sceneEstrelasBinarias = new THREE.Scene();
sceneEstrelasBinarias.backgroundColor = new THREE.Color(
    optionsEstrelasBinarias.backgroundColor,
);

const loaderEstrelasBinarias = new THREE.TextureLoader();
loaderEstrelasBinarias.load("./images/universe-8k.jpg", function (texture){
    sceneEstrelasBinarias.background = texture;
});

/*-------- Camera Principal ---------*/
const cameraEstrelasBinarias = new THREE.PerspectiveCamera(
    50, optionsEstrelasBinarias.width / optionsEstrelasBinarias.height,
);
cameraEstrelasBinarias.position.z = 6;

/*-------- Coordenadas ---------*/
sceneEstrelasBinarias.add( new THREE.AxesHelper() );


/* const sceneEstrelasBinarias = new THREE.Scene()
sceneEstrelasBinarias.background = new THREE.Color( 0xe0e0e0 )
sceneEstrelasBinarias.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(cameraEstrelasBinarias, rendererEstrelasBinarias.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/
function resize()
{
    cameraEstrelasBinarias.aspect = window.innerWidth / window.innerHeight
    cameraEstrelasBinarias.updateProjectionMatrix()
    rendererEstrelasBinarias.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)