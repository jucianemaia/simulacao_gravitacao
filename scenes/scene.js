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

    body1.position.x += newPosition[0];
    body1.position.y += newPosition[1];
    body1.position.z += newPosition[2];
    body2.position.x += newPosition[3];
    body2.position.y += newPosition[4];
    body2.position.z += newPosition[5];
    body3.position.x += newPosition[6];
    body3.position.y += newPosition[7];
    body3.position.z += newPosition[8];

    renderer.render(scene, camera);
});