const optionsSolTerra = {
    targetSelector: '#sceneSolTerra',
    width: 1000, height: 450,
    backgroundColor: 0x4169E1,
}

const rendererSolTerra = new THREE.WebGL1Renderer();

rendererSolTerra.setSize(
    optionsSolTerra.width, optionsSolTerra.height
);

document.querySelector(
    optionsSolTerra.targetSelector
).appendChild(rendererSolTerra.domElement);

/*-------- Cena Principal ---------*/
const sceneSolTerra = new THREE.Scene();
sceneSolTerra.backgroundColor = new THREE.Color(
    optionsSolTerra.backgroundColor,
);

const loaderSolTerra = new THREE.TextureLoader();
loaderSolTerra.load("./images/universe-8k.jpg", function (texture){
    sceneSolTerra.background = texture;
});

/*-------- Camera Principal ---------*/
const cameraSolTerra = new THREE.PerspectiveCamera(
    50, optionsSolTerra.width / optionsSolTerra.height,
);
cameraSolTerra.position.z = 6;

/*-------- Coordenadas ---------*/
sceneSolTerra.add( new THREE.AxesHelper() );


/* const sceneSolTerra = new THREE.Scene()
sceneSolTerra.background = new THREE.Color( 0xe0e0e0 )
sceneSolTerra.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(cameraSolTerra, rendererSolTerra.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/
function resize()
{
    cameraSolTerra.aspect = window.innerWidth / window.innerHeight
    cameraSolTerra.updateProjectionMatrix()
    rendererSolTerra.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)