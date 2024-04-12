const optionsSistemaSolar = {
    targetSelector: '#sceneSistemaSolar',
    width: 1000, height: 450,
    backgroundColor: 0x4169E1,
}

const rendererSistemaSolar = new THREE.WebGL1Renderer();

rendererSistemaSolar.setSize(
    optionsSistemaSolar.width, optionsSistemaSolar.height
);

document.querySelector(
    optionsSistemaSolar.targetSelector
).appendChild(rendererSistemaSolar.domElement);

const sceneSistemaSolar = new THREE.Scene();
sceneSistemaSolar.backgroundColor = new THREE.Color(
    optionsSistemaSolar.backgroundColor,
);

const loaderSistemaSolar = new THREE.TextureLoader();
loaderSistemaSolar.load("./images/universe-8k.jpg", function (texture){
    sceneSistemaSolar.background = texture;
});

const cameraSistemaSolar = new THREE.PerspectiveCamera(
    50, optionsSistemaSolar.width / optionsSistemaSolar.height,
);

cameraSistemaSolar.position.z = 6;

sceneSistemaSolar.add( new THREE.AxesHelper() );


/* const sceneSistemaSolar = new THREE.Scene()
sceneSistemaSolar.background = new THREE.Color( 0xe0e0e0 )
sceneSistemaSolar.fog = new THREE.Fog( 0xe0e0e0, 20, 20 ) */


/*------ Controls -------*/
const controls = new THREE.OrbitControls(cameraSistemaSolar, rendererSistemaSolar.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.1


/*-------- Resize ---------*/ 
function resize()
{
    cameraSistemaSolar.aspect = window.innerWidth / window.innerHeight
    cameraSistemaSolar.updateProjectionMatrix()
    rendererSistemaSolar.setSize( window.innerWidth, window.innerHeight )
}
window.addEventListener('resize', resize)