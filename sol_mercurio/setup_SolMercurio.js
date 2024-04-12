const optionsSolMercurio = {
    targetSelector: '#sceneSolMercurio',
    width: 1000, height: 450,
    backgroundColor: 0x4169E1,
}

const rendererSolMercurio = new THREE.WebGL1Renderer();

rendererSolMercurio.setSize(
    optionsSolMercurio.width, optionsSolMercurio.height
);

document.querySelector(
    optionsSolMercurio.targetSelector
).appendChild(rendererSolMercurio.domElement);

/*-------- Cena Principal ---------*/
const sceneSolMercurio = new THREE.Scene();
sceneSolMercurio.backgroundColor = new THREE.Color(
    optionsSolMercurio.backgroundColor,
);

const loaderSolTerra = new THREE.TextureLoader();
loaderSolTerra.load("./images/universe-8k.jpg", function (texture){
    sceneSolMercurio.background = texture;
});

/*-------- Camera Principal ---------*/
const cameraSolMercurio = new THREE.PerspectiveCamera(
    50, optionsSolMercurio.width / optionsSolMercurio.height,
);
cameraSolMercurio.position.z = 6;

/*-------- Coordenadas ---------*/
sceneSolMercurio.add( new THREE.AxesHelper() );


/* const sceneSolMercurio = new THREE.Scene()
sceneSolMercurio.background = new THREE.Color( 0xe0e0e0 )
sceneSolMercurio.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(cameraSolMercurio, rendererSolMercurio.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/
function resize()
{
    cameraSolMercurio.aspect = window.innerWidth / window.innerHeight
    cameraSolMercurio.updateProjectionMatrix()
    rendererSolMercurio.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)