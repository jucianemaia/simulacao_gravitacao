const geometryEstrela1 = new THREE.SphereGeometry(0.5, 25, 12); //Sol
const materialEstrela1 = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometryEstrela2 = new THREE.SphereGeometry(0.5, 25, 12);
const materialEstrela2 = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const estrela1 = new THREE.Mesh(geometryEstrela1, materialEstrela1);
sceneEstrelasBinarias.add(estrela1);
estrela1.position.x = 0;
estrela1.position.y = 0;
estrela1.position.z = 0;

const estrela2 = new THREE.Mesh(geometryEstrela2, materialEstrela2);
sceneEstrelasBinarias.add(estrela2);
estrela2.position.x = 1.496;  //cada px equivale a 1x10^11
estrela2.position.y = 1.496;  //cada px equivale a 1x10^11
estrela2.position.z = 0;

const materialLinha = new THREE.LineBasicMaterial({
	color: 0xffffff
});

const pointsTrajetorias = [];


const fator = 50e9;

let pausou = true;

function pausar(){
    pausou = !pausou;
}

rendererEstrelasBinarias.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoSolTerra()

    estrela1.position.x = x1/fator;
    estrela1.position.y = y1/fator;
    estrela1.position.z = z1/fator;
    estrela2.position.x = x2/fator;
    estrela2.position.y = y2/fator;
    estrela2.position.z = z2/fator;
    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    sceneEstrelasBinarias.add( line )

    rendererEstrelasBinarias.render(sceneEstrelasBinarias, cameraEstrelasBinarias);
    controls.update()
    
});