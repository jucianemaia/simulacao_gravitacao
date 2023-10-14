G = 6.6743e-11;   
m1 = 1.98892e30;  //massa do Sol no SI
m2 = 5.9742e24;   //massa da Terra no SI
m3 = 4.86900e24;  //massa de Vênus no SI
t = 0;
h = 1;
//h = 3600; //Deve funcionar
//h = 60;  //Testar
//h = 10000; //SimuFísica
v_x1 = 0;
v_y1 = 0;
v_z1 = 0;
v_x2 = 0; //30,2
v_y2 = 0;
v_z2 = 0;
v_x3 = 3.02e-7;
v_y3 = 3.02e-7;
v_z3 = 0;

const geometry_sol = new THREE.SphereGeometry(0.5, 25, 12);
const material_sol = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
});

const geometry_body = new THREE.SphereGeometry(0.2, 25, 12);
const material_body = new THREE.MeshBasicMaterial({
    color: 0xFFE4E1,
    wireframe: true,
});

const body1 = new THREE.Mesh( geometry_sol, material_sol );
scene.add( body1 );
body1.position.x = 0;
body1.position.y = 0;
body1.position.z = 0;

const body2 = new THREE.Mesh( geometry_body, material_body );
scene.add( body2 );
body2.position.x = 1.496;  //cada px equivale a 1x10^11
body2.position.y = 1.496;  //cada px equivale a 1x10^11
body2.position.z = 0;

const body3 = new THREE.Mesh( geometry_body, material_body);
scene.add( body3 );
body3.position.x = 1;
body3.position.y = 1;
body3.position.z = 0;

renderer.setAnimationLoop(() => {
    console: 'loop';  
    body1.position.x, body1.position.y, body1.position.z,
    body2.position.x, body2.position.y, body2.position.z,
    body3.position.x, body3.position.y, body3.position.z += gravitation_bodys(body1.position.x, body1.position.y, body1.position.z,
                                                                              body2.position.x, body2.position.y, body2.position.z,
                                                                              body3.position.x, body3.position.y, body3.position.z);

    renderer.render(scene, camera);
});