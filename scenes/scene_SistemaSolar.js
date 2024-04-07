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

const geometryVenus = new THREE.SphereGeometry(0.2, 25, 12);
const materialVenus = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometryTerra = new THREE.SphereGeometry(0.2, 25, 12);
const materialTerra = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometryMarte = new THREE.SphereGeometry(0.2, 25, 12);
const materialMarte = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometryJupiter = new THREE.SphereGeometry(0.2, 25, 12);
const materialJupiter = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometrySaturno = new THREE.SphereGeometry(0.2, 25, 12);
const materialSaturno = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometryUrano = new THREE.SphereGeometry(0.2, 25, 12);
const materialUrano = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const geometryNetuno = new THREE.SphereGeometry(0.2, 25, 12);
const materialNetuno = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const sol = new THREE.Mesh(geometrySol, materialSol);
scene.add(sol);
sol.position.x = 0;
sol.position.y = 0;
sol.position.z = 0;

const mercurio = new THREE.Mesh(geometryMercurio, materialMercurio);
scene.add(mercurio);
mercurio.position.x = 1;
mercurio.position.y = 1;
mercurio.position.z = 0;

const venus = new THREE.Mesh(geometryMercurio, materialMercurio);
scene.add(venus);
venus.position.x = 1;
venus.position.y = 1;
venus.position.z = 0;

const terra = new THREE.Mesh(geometryTerra, materialTerra);
scene.add(terra);
terra.position.x = 1.496;  //cada px equivale a 1x10^11
terra.position.y = 1.496;  //cada px equivale a 1x10^11
terra.position.z = 0;

const marte = new THREE.Mesh(geometryMarte, materialMarte);
scene.add(marte);
marte.position.x = 1;
marte.position.y = 1;
marte.position.z = 0;

const jupiter = new THREE.Mesh(geometryJupiter, materialJupiter);
scene.add(jupiter);
jupiter.position.x = 1;
jupiter.position.y = 1;
jupiter.position.z = 0;

const saturno = new THREE.Mesh(geometrySaturno, materialSaturno);
scene.add(saturno);
saturno.position.x = 1;
saturno.position.y = 1;
saturno.position.z = 0;

const urano = new THREE.Mesh(geometryUrano, materialUrano);
scene.add(urano);
urano.position.x = 1;
urano.position.y = 1;
urano.position.z = 0;

const netuno = new THREE.Mesh(geometryNetuno, materialNetuno);
scene.add(netuno);
netuno.position.x = 1;
netuno.position.y = 1;
netuno.position.z = 0;

const materialLinha = new THREE.LineBasicMaterial({
	color: 0xffffff
});

const pointsTrajetorias = [];


const fator = 50e9;

let pausou = true;

function pausar(){
    pausou = !pausou;
}

renderer.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoSistemaSolar()

    sol.position.x = x1/fator;
    sol.position.y = y1/fator;
    sol.position.z = z1/fator;
    terra.position.x = x2/fator;
    terra.position.y = y2/fator;
    terra.position.z = z2/fator;
    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    scene.add( line )

    renderer.render(scene, camera);
    controls.update()
});