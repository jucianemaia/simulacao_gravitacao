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

let newPosition = [];

const fator = 50e9

renderer.setAnimationLoop(() => {
    console: 'loop';
    /*
        newPosition.push(gravitationBodys(body1.position.x, body1.position.y, body1.position.z,
                                          body2.position.x, body2.position.y, body2.position.z,
                                          body3.position.x, body3.position.y, body3.position.z));
    */
    newPosition.push(0, 0, 0,
        0.0005, 0.0005, 0.0005,
        0.0005, 0.0005, 0.0005);

    gravitationBodys()



    body1.position.x = x1/fator
    body1.position.y = y1/fator
    body1.position.z = z1/fator
    body2.position.x = x2/fator
    body2.position.y = y2/fator
    body2.position.z = z2/fator
    body3.position.x = x3/fator
    body3.position.y = y3/fator
    body3.position.z = z3/fator

    renderer.render(scene, camera);
});