const geometrySol = new THREE.SphereGeometry(0.5, 25, 12); //Sol
const materialSol = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometryMercurio = new THREE.SphereGeometry(0.2, 25, 12);
const materialMercurio = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const sol = new THREE.Mesh(geometrySol, materialSol);
sceneSolMercurio.add(sol);
sol.position.x = 0;
sol.position.y = 0;
sol.position.z = 0;

const mercurio = new THREE.Mesh(geometryMercurio, materialMercurio);
sceneSolMercurio.add(mercurio);
mercurio.position.x = 0.579;  //cada px equivale a 1x10^11   149.600.000 km Terra
mercurio.position.y = 0.579;  //cada px equivale a 1x10^11    57.909.227 km Mercurio
mercurio.position.z = 0;

const materialLinha = new THREE.LineBasicMaterial({
	color: 0xffffff
});

const pointsTrajetorias = [];


const fator = 50e9;

let pausou = true;

function pausar(){
    pausou = !pausou;
}

rendererSolMercurio.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoSolMercurio()

    sol.position.x = x1/fator;
    sol.position.y = y1/fator;
    sol.position.z = z1/fator;
    mercurio.position.x = x2/fator;
    mercurio.position.y = y2/fator;
    mercurio.position.z = z2/fator;
    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    sceneSolMercurio.add( line )

    rendererSolMercurio.render(sceneSolMercurio, cameraSolMercurio);
    controls.update()
    
});