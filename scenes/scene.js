const geometryBody1 = new THREE.SphereGeometry(0.5, 25, 12);
const materialBody1 = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometryBody2 = new THREE.SphereGeometry(0.2, 25, 12);
const materialBody2 = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const body1 = new THREE.Mesh(geometryBody1, materialBody1);
scene.add(body1);
body1.position.x = 0;
body1.position.y = 0;
body1.position.z = 0;

const body2 = new THREE.Mesh(geometryBody2, materialBody2);
scene.add(body2);
body2.position.x = 1.496;  //cada px equivale a 1x10^11
body2.position.y = 1.496;  //cada px equivale a 1x10^11
body2.position.z = 0;

const body3 = new THREE.Mesh(geometryBody2, materialBody2);
scene.add(body3);
body3.position.x = 1;
body3.position.y = 1;
body3.position.z = 0;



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
        gravitationBodys()

    body1.position.x = x1/fator;
    body1.position.y = y1/fator;
    body1.position.z = z1/fator;
    body2.position.x = x2/fator;
    body2.position.y = y2/fator;
    body2.position.z = z2/fator;
    body3.position.x = x3/fator;
    body3.position.y = y3/fator;
    body3.position.z = z3/fator;

    pointsTrajetorias.push( new THREE.Vector3( x2/fator, y2/fator, z2/fator ) );
    const geometryLinha = new THREE.BufferGeometry().setFromPoints( pointsTrajetorias );

    const line = new THREE.Line( geometryLinha, materialLinha );
    scene.add( line )

    renderer.render(scene, camera);
    controls.update()
});