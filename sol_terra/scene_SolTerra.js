const geometrySol = new THREE.SphereGeometry(0.5, 25, 12); //Sol
const materialSol = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometryTerra = new THREE.SphereGeometry(0.2, 25, 12);
const materialTerra = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const sol = new THREE.Mesh(geometrySol, materialSol);
sceneSolTerra.add(sol);
sol.position.x = 0;
sol.position.y = 0;
sol.position.z = 0;

const terra = new THREE.Mesh(geometryTerra, materialTerra);
sceneSolTerra.add(terra);
terra.position.x = 1.496;  //cada px equivale a 1x10^11
terra.position.y = 1.496;  //cada px equivale a 1x10^11
terra.position.z = 0;

const materialLinha = new THREE.LineBasicMaterial({
	color: 0xffffff
});

const pointsTrajetorias = [];


const fator = 50e9;

let pausou = true;

function pausar(){
    pausou = !pausou;
}

rendererSolTerra.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoSolTerra()

    sol.position.x = x1/fator;
    sol.position.y = y1/fator;
    sol.position.z = z1/fator;
    terra.position.x = x2/fator;
    terra.position.y = y2/fator;
    terra.position.z = z2/fator;
    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    sceneSolTerra.add( line )

    rendererSolTerra.render(sceneSolTerra, cameraSolTerra);
    controls.update()
    
});