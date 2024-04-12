G = 6.6743e-11;
//m1 = 1.98892e30;  //massa do Sol no SI
m2 = 5.9742e24;   //massa da Terra no SI
m3 = 4.86900e24;  //massa de Vênus no SI
t = 0;
h = 10000;

// Variaveis para o sistema solar
let st_v_x1 = 0, st_v_y1 = 0, st_v_z1 = 0, st_v_x2 = 0, st_v_y2 = 30e3, st_v_z2 = 0, st_v_x3 = 0, st_v_y3 = -30e3, st_v_z3 = 0;
let st_x1 = 0, st_y1 = 0, st_z1 = 0, st_x2 = 150e9, st_y2 = 0, st_z2 = 0, st_x3 = -150e9, st_y3 = 0, st_z3 = 0;
let st_k1_x1, st_k1_y1, st_k1_z1, st_k1_x2, st_k1_y2, st_k1_z2, st_k1_x3, st_k1_y3, st_k1_z3;


function gravitacaoSistemaSolar() {

    m1 = Number(document.getElementById("m1").value);

    document.getElementById("tempo").innerHTML = (t/(3600*24)).toFixed(2) + " dias";

    //k1
    st_k1_x1 = st_v_x1;
    st_k1_y1 = st_v_y1;
    st_k1_z1 = st_v_z1;
    st_k1_x2 = st_v_x2;
    st_k1_y2 = st_v_y2;
    st_k1_z2 = st_v_z2;
    st_k1_x3 = st_v_x3;
    st_k1_y3 = st_v_y3;
    st_k1_z3 = st_v_z3;


    st_k1_vx1 = - (G * m2 * (st_x2 - st_x1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_x3 - st_x1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5));
    st_k1_vy1 = - (G * m2 * (st_y2 - st_y1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_y3 - st_y1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5));
    st_k1_vz1 = - (G * m2 * (st_z2 - st_z1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_z3 - st_z1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5));
    st_k1_vx2 = - (G * m1 * (st_x2 - st_x1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_x3 - st_x2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));
    st_k1_vy2 = - (G * m1 * (st_y2 - st_y1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_y3 - st_y2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));
    st_k1_vz2 = - (G * m1 * (st_z2 - st_z1)) / (Math.pow(Math.pow(st_x2 - st_x1, 2) + Math.pow(st_y2 - st_y1, 2) + Math.pow(st_z2 - st_z1, 2), 1.5))
                - (G * m3 * (st_z3 - st_z2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));
    st_k1_vx3 = - (G * m1 * (st_x3 - st_x1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5))
                - (G * m2 * (st_x3 - st_x2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));
    st_k1_vy3 = - (G * m1 * (st_y3 - st_y1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5))
                - (G * m2 * (st_y3 - st_y2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));
    st_k1_vz3 = - (G * m1 * (st_z3 - st_z1)) / (Math.pow(Math.pow(st_x3 - st_x1, 2) + Math.pow(st_y3 - st_y1, 2) + Math.pow(st_z3 - st_z1, 2), 1.5))
                - (G * m2 * (st_z3 - st_z2)) / (Math.pow(Math.pow(st_x3 - st_x2, 2) + Math.pow(st_y3 - st_y2, 2) + Math.pow(st_z3 - st_z2, 2), 1.5));

    //k2
    st_k2_x1 = st_v_x1 + (0.5 * h * st_k1_vx1);
    st_k2_y1 = st_v_y1 + (0.5 * h * st_k1_vy1);
    st_k2_z1 = st_v_z1 + (0.5 * h * st_k1_vz1);
    st_k2_x2 = st_v_x2 + (0.5 * h * st_k1_vx2);
    st_k2_y2 = st_v_y2 + (0.5 * h * st_k1_vy2);
    st_k2_z2 = st_v_z2 + (0.5 * h * st_k1_vz2);
    st_k2_x3 = st_v_x3 + (0.5 * h * st_k1_vx3);
    st_k2_y3 = st_v_y3 + (0.5 * h * st_k1_vy3);
    st_k2_z3 = st_v_z3 + (0.5 * h * st_k1_vz3);


    st_k2_vx1 = - (G * m2 * ((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5));
    st_k2_vy1 = - (G * m2 * ((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5));
    st_k2_vz1 = - (G * m2 * ((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5));
    st_k2_vx2 = - (G * m1 * ((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));
    st_k2_vy2 = - (G * m1 * ((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));
    st_k2_vz2 = - (G * m1 * ((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k1_x2) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k1_y2) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k1_z2) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));
    st_k2_vx3 = - (G * m1 * ((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m2 * ((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));
    st_k2_vy3 = - (G * m1 * ((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m2 * ((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));
    st_k2_vz3 = - (G * m1 * ((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x1 + 0.5 * h * st_k1_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y1 + 0.5 * h * st_k1_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z1 + 0.5 * h * st_k1_z1), 2), 1.5))
                - (G * m2 * ((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k1_x3) - (st_x2 + 0.5 * h * st_k1_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k1_y3) - (st_y2 + 0.5 * h * st_k1_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k1_z3) - (st_z2 + 0.5 * h * st_k1_z2), 2), 1.5));

    //k3
    st_k3_x1 = st_v_x1 + 0.5 * h * st_k2_vx1;
    st_k3_y1 = st_v_y1 + 0.5 * h * st_k2_vy1;
    st_k3_z1 = st_v_z1 + 0.5 * h * st_k2_vz1;
    st_k3_x2 = st_v_x2 + 0.5 * h * st_k2_vx2;
    st_k3_y2 = st_v_y2 + 0.5 * h * st_k2_vy2;
    st_k3_z2 = st_v_z2 + 0.5 * h * st_k2_vz2;
    st_k3_x3 = st_v_x3 + 0.5 * h * st_k2_vx3;
    st_k3_y3 = st_v_y3 + 0.5 * h * st_k2_vy3;
    st_k3_z3 = st_v_z3 + 0.5 * h * st_k2_vz3;

    st_k3_vx1 = - (G * m2 * ((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5));
    st_k3_vy1 = - (G * m2 * ((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5));
    st_k3_vz1 = - (G * m2 * ((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5));
    st_k3_vx2 = - (G * m1 * ((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));
    st_k3_vy2 = - (G * m1 * ((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));
    st_k3_vz2 = - (G * m1 * ((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1))) / (Math.pow(Math.pow((st_x2 + 0.5 * h * st_k2_x2) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y2 + 0.5 * h * st_k2_y2) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z2 + 0.5 * h * st_k2_z2) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));
    st_k3_vx3 = - (G * m1 * ((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m2 * ((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));
    st_k3_vy3 = - (G * m1 * ((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m2 * ((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));
    st_k3_vz3 = - (G * m1 * ((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x1 + 0.5 * h * st_k2_x1), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y1 + 0.5 * h * st_k2_y1), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z1 + 0.5 * h * st_k2_z1), 2), 1.5))
                - (G * m2 * ((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2))) / (Math.pow(Math.pow((st_x3 + 0.5 * h * st_k2_x3) - (st_x2 + 0.5 * h * st_k2_x2), 2) + Math.pow((st_y3 + 0.5 * h * st_k2_y3) - (st_y2 + 0.5 * h * st_k2_y2), 2) + Math.pow((st_z3 + 0.5 * h * st_k2_z3) - (st_z2 + 0.5 * h * st_k2_z2), 2), 1.5));

    //k4
    st_k4_x1 = st_v_x1 + h * st_k3_vx1;
    st_k4_y1 = st_v_y1 + h * st_k3_vy1;
    st_k4_z1 = st_v_z1 + h * st_k3_vz1;
    st_k4_x2 = st_v_x2 + h * st_k3_vx2;
    st_k4_y2 = st_v_y2 + h * st_k3_vy2;
    st_k4_z2 = st_v_z2 + h * st_k3_vz2;
    st_k4_x3 = st_v_x3 + h * st_k3_vx3;
    st_k4_y3 = st_v_y3 + h * st_k3_vy3;
    st_k4_z3 = st_v_z3 + h * st_k3_vz3;

    st_k4_vx1 = - (G * m2 * ((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k2_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5));
    st_k4_vy1 = - (G * m2 * ((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5));
    st_k4_vz1 = - (G * m2 * ((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5));
    st_k4_vx2 = - (G * m1 * ((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2), 2), 1.5));
    st_k4_vy2 = - (G * m1 * ((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k2_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5));
    st_k4_vz2 = - (G * m1 * ((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1))) / (Math.pow(Math.pow((st_x2 + h * st_k3_x2) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y2 + h * st_k3_y2) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z2 + h * st_k3_z2) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m3 * ((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2), 2), 1.5));
    st_k4_vx3 = - (G * m1 * ((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m2 * ((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2), 2), 1.5));
    st_k4_vy3 = - (G * m1 * ((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m2 * ((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2), 2), 1.5));
    st_k4_vz3 = - (G * m1 * ((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x1 + h * st_k3_x1), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y1 + h * st_k3_y1), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z1 + h * st_k3_z1), 2), 1.5))
                - (G * m2 * ((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2))) / (Math.pow(Math.pow((st_x3 + h * st_k3_x3) - (st_x2 + h * st_k3_x2), 2) + Math.pow((st_y3 + h * st_k3_y3) - (st_y2 + h * st_k3_y2), 2) + Math.pow((st_z3 + h * st_k3_z3) - (st_z2 + h * st_k3_z2), 2), 1.5));


    //incremento

    st_x1 = st_x1 + (h / 6) * (st_k1_x1 + (2 * st_k2_x1) + (2 * st_k3_x1) + st_k4_x1);
    st_y1 = st_y1 + (h / 6) * (st_k1_y1 + (2 * st_k2_y1) + (2 * st_k3_y1) + st_k4_y1);
    st_z1 = st_z1 + (h / 6) * (st_k1_z1 + (2 * st_k2_z1) + (2 * st_k3_z1) + st_k4_z1);
    st_x2 = st_x2 + (h / 6) * (st_k1_x2 + (2 * st_k2_x2) + (2 * st_k3_x2) + st_k4_x2);
    st_y2 = st_y2 + (h / 6) * (st_k1_y2 + (2 * st_k2_y2) + (2 * st_k3_y2) + st_k4_y2);
    st_z2 = st_z2 + (h / 6) * (st_k1_z2 + (2 * st_k2_z2) + (2 * st_k3_z2) + st_k4_z2);
    st_x3 = st_x3 + (h / 6) * (st_k1_x3 + (2 * st_k2_x3) + (2 * st_k3_x3) + st_k4_x3);
    st_y3 = st_y3 + (h / 6) * (st_k1_y3 + (2 * st_k2_y3) + (2 * st_k3_y3) + st_k4_y3);
    st_z3 = st_z3 + (h / 6) * (st_k1_z3 + (2 * st_k2_z3) + (2 * st_k3_z3) + st_k4_z3);

    st_v_x1 = st_v_x1 + (h / 6) * (st_k1_vx1 + (2 * st_k2_vx1) + (2 * st_k3_vx1) + st_k4_vx1);
    st_v_y1 = st_v_y1 + (h / 6) * (st_k1_vy1 + (2 * st_k2_vy1) + (2 * st_k3_vy1) + st_k4_vy1);
    st_v_z1 = st_v_z1 + (h / 6) * (st_k1_vz1 + (2 * st_k2_vz1) + (2 * st_k3_vz1) + st_k4_vz1);
    st_v_x2 = st_v_x2 + (h / 6) * (st_k1_vx2 + (2 * st_k2_vx2) + (2 * st_k3_vx2) + st_k4_vx2);
    st_v_y2 = st_v_y2 + (h / 6) * (st_k1_vy2 + (2 * st_k2_vy2) + (2 * st_k3_vy2) + st_k4_vy2);
    st_v_z2 = st_v_z2 + (h / 6) * (st_k1_vz2 + (2 * st_k2_vz2) + (2 * st_k3_vz2) + st_k4_vz2);
    st_v_x3 = st_v_x3 + (h / 6) * (st_k1_vx3 + (2 * st_k2_vx3) + (2 * st_k3_vx3) + st_k4_vx3);
    st_v_y3 = st_v_y3 + (h / 6) * (st_k1_vy3 + (2 * st_k2_vy3) + (2 * st_k3_vy3) + st_k4_vy3);
    st_v_z3 = st_v_z3 + (h / 6) * (st_k1_vz3 + (2 * st_k2_vz3) + (2 * st_k3_vz3) + st_k4_vz3);

    t = t + h; 
}