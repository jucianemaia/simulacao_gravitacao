const geometryAlphaA = new THREE.SphereGeometry(0.5, 25, 12); //Sol
const materialAlphaA = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometryAlphaB = new THREE.SphereGeometry(0.5, 25, 12);
const materialAlphaB = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const alphaA = new THREE.Mesh(geometryAlphaA, materialAlphaA);
sceneAlphaCentauri.add(alphaA);
alphaA.position.x = 0;
alphaA.position.y = 0;
alphaA.position.z = 0;

const alphaB = new THREE.Mesh(geometryAlphaB, materialAlphaB);
sceneAlphaCentauri.add(alphaB);
alphaB.position.x = 1.496;  //cada px equivale a 1x10^11
alphaB.position.y = 1.496;  //cada px equivale a 1x10^11
alphaB.position.z = 0;

const materialLinha = new THREE.LineBasicMaterial({
	color: 0xffffff
});

const pointsTrajetorias = [];


const fator = 50e9;

let pausou = true;

function pausar(){
    pausou = !pausou;
}

rendererAlphaCentauri.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoAlphaCentauri()

    alphaA.position.x = x1/fator;
    alphaA.position.y = y1/fator;
    alphaA.position.z = z1/fator;
    alphaB.position.x = x2/fator;
    alphaB.position.y = y2/fator;
    alphaB.position.z = z2/fator;
    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    sceneAlphaCentauri.add( line )

    rendererAlphaCentauri.render(sceneAlphaCentauri, cameraAlphaCentauri);
    controls.update()
    
});