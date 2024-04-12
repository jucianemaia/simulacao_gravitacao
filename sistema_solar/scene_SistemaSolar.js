const geometrySol = new THREE.SphereGeometry(0.5, 25, 12);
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
sceneSistemaSolar.add(sol);
sol.position.x = 0;
sol.position.y = 0;
sol.position.z = 0;

const mercurio = new THREE.Mesh(geometryMercurio, materialMercurio);
sceneSistemaSolar.add(mercurio);
mercurio.position.x = 0.579; //57.909.227 km do sol
mercurio.position.y = 0.579;
mercurio.position.z = 0;

const venus = new THREE.Mesh(geometryMercurio, materialMercurio);
sceneSistemaSolar.add(venus);
venus.position.x = 1.082; //108.209.475 km do sol
venus.position.y = 1.082;
venus.position.z = 0;

const terra = new THREE.Mesh(geometryTerra, materialTerra);
sceneSistemaSolar.add(terra);
terra.position.x = 1.496;  //cada px equivale a 1x10^11 - 149.600.000 km do sol
terra.position.y = 1.496;  //cada px equivale a 1x10^11
terra.position.z = 0;

const marte = new THREE.Mesh(geometryMarte, materialMarte);
sceneSistemaSolar.add(marte);
marte.position.x = 2.279; //227.940.000 km do sol
marte.position.y = 2.279;
marte.position.z = 0;

const jupiter = new THREE.Mesh(geometryJupiter, materialJupiter);
sceneSistemaSolar.add(jupiter);
jupiter.position.x = 7.783; //778.340.821 km do sol
jupiter.position.y = 7.783;
jupiter.position.z = 0;

const saturno = new THREE.Mesh(geometrySaturno, materialSaturno);
sceneSistemaSolar.add(saturno);
saturno.position.x = 14.266; //1.426.666.422 km do sol
saturno.position.y = 14.266;
saturno.position.z = 0;

const urano = new THREE.Mesh(geometryUrano, materialUrano);
sceneSistemaSolar.add(urano);
urano.position.x = 28.706; //2.870.658.186 km do sol
urano.position.y = 28.706;
urano.position.z = 0;

const netuno = new THREE.Mesh(geometryNetuno, materialNetuno);
sceneSistemaSolar.add(netuno);
netuno.position.x = 44.983; //4.498.396.441 km
netuno.position.y = 44.983;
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

rendererSistemaSolar.setAnimationLoop(() => {
    console: 'loop';

    if (!pausou)
    gravitacaoSistemaSolar()

    /*sol.position.x = ss_sol_x/fator;
    sol.position.y = ss_sol_y/fator;
    sol.position.z = ss_sol_z/fator;
    mercurio.position.x = ss_mercurio_x/fator;
    mercurio.position.y = ss_mercurio_y/fator;
    mercurio.position.z = ss_mercurio_z/fator;
    venus.position.x = ss_venus_x/fator;
    venus.position.y = ss_venus_y/fator;
    venus.position.z = ss_venus_z/fator;
    terra.position.x = ss_terra_x/fator;
    terra.position.y = ss_terra_y/fator;
    terra.position.z = ss_terra_z/fator;
    marte.position.x = ss_marte_x/fator;
    marte.position.y = ss_marte_y/fator;
    marte.position.z = ss_marte_z/fator;
    jupiter.position.x = ss_jupiter_x/fator;
    jupiter.position.y = ss_jupiter_y/fator;
    jupiter.position.z = ss_jupiter_z/fator;
    saturno.position.x = ss_saturno_x/fator;
    saturno.position.y = ss_saturno_y/fator;
    saturno.position.z = ss_saturno_z/fator;
    urano.position.x = ss_urano_x/fator;
    urano.position.y = ss_urano_y/fator;
    urano.position.z = ss_urano_z/fator;
    netuno.position.x = ss_netuno_x/fator;
    netuno.position.y = ss_netuno_y/fator;
    netuno.position.z = ss_netuno_z/fator;*/

    sol.position.x = 0;
    sol.position.y = 0;
    sol.position.z = 0;
    mercurio.position.x = 0;
    mercurio.position.y = 0;
    mercurio.position.z = 0;
    venus.position.x = 0;
    venus.position.y = 0;
    venus.position.z = 0;
    terra.position.x = 0;
    terra.position.y = 0;
    terra.position.z = 0;
    marte.position.x = 0;
    marte.position.y = 0;
    marte.position.z = 0;
    jupiter.position.x = 0;
    jupiter.position.y = 0;
    jupiter.position.z = 0;
    saturno.position.x = 0;
    saturno.position.y = 0;
    saturno.position.z = 0;
    urano.position.x = 0;
    urano.position.y = 0;
    urano.position.z = 0;
    netuno.position.x = 0;
    netuno.position.y = 0;
    netuno.position.z = 0;

    
    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const lineSistemaSolar = new THREE.Line( geometryLinha, materialLinha );
    sceneSistemaSolar.add( lineSistemaSolar )

    rendererSistemaSolar.render(sceneSistemaSolar, cameraSistemaSolar);
    controls.update()
});