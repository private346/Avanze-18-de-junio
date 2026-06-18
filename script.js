
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x20242c);
const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camara.position.set(0, 5, 18);
camara.lookAt(0, 5, -40);
const renderizador = new THREE.WebGLRenderer({
    antialias: true
});

renderizador.setSize(
    window.innerWidth,
    window.innerHeight
);

document.body.appendChild(
    renderizador.domElement
);
let textoActual = "";
const mensaje =
"BIENVENIDO AL MUSEO VIRTUAL DE HISTORIA DE LOS VIDEOJUEGOS";
let indiceTexto = 0;
const ambiente =
new THREE.AmbientLight(
    0xffffff,
    1.5
);
escena.add(ambiente);

const luzCentral =
new THREE.PointLight(
    0x00d4ff,
    3,
    150
);

luzCentral.position.set(
    0,
    8,
    -30
);

escena.add(luzCentral);


const pisoMaterial =
new THREE.MeshPhongMaterial({
    color: 0x222222
});

const paredMaterial =
new THREE.MeshPhongMaterial({
    color: 0x505050
});

const techoMaterial =
new THREE.MeshPhongMaterial({
    color: 0x353535
});

const piso =
new THREE.Mesh(
    new THREE.BoxGeometry(
        40,
        1,
        120
    ),
    pisoMaterial
);

piso.position.y = 0;

escena.add(piso);

const techo =
new THREE.Mesh(
    new THREE.BoxGeometry(
        40,
        1,
        120
    ),
    techoMaterial
);

techo.position.y = 10;

escena.add(techo);

function pared(x) {

    const muro =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            1,
            10,
            120
        ),
        paredMaterial
    );

    muro.position.set(
        x,
        5,
        0
    );

    escena.add(muro);

}

pared(-20);
pared(20);

const fondo =
new THREE.Mesh(
    new THREE.BoxGeometry(
        40,
        10,
        1
    ),
    paredMaterial
);

fondo.position.set(
    0,
    5,
    -60
);

escena.add(fondo);

function lineaLED(x) {

    const led =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.3,
            0.05,
            120
        ),
        new THREE.MeshBasicMaterial({
            color: 0x00d4ff
        })
    );

    led.position.set(
        x,
        0.55,
        0
    );

    escena.add(led);

}

lineaLED(-5);
lineaLED(5);

// RECEPCION

const recepcion =
new THREE.Mesh(
    new THREE.BoxGeometry(
        12,
        3,
        3
    ),
   new THREE.MeshPhongMaterial({
    color:0x990000,
    shininess:250,
    specular:0xff3333
})
);

recepcion.position.set(
    0,
    1.5,
    12
);

escena.add(recepcion);

// MONITOR

const monitor =
new THREE.Mesh(
    new THREE.BoxGeometry(
        3,
        2,
        0.2
    ),
    new THREE.MeshPhongMaterial({
        color:0x111111
    })
);

monitor.position.set(
    4,
    4.5,
    12
);

escena.add(monitor);

// BASE MONITOR

const soporte =
new THREE.Mesh(
    new THREE.BoxGeometry(
        4,
        1,
        0.2
    ),
    new THREE.MeshPhongMaterial({
        color:0x555555
    })
);

soporte.position.set(
    4,
    3,
    12
);

escena.add(soporte);
const canvasPantalla =
document.createElement("canvas");

canvasPantalla.width = 1024;
canvasPantalla.height = 512;

const ctxPantalla =
canvasPantalla.getContext("2d");

const texturaPantalla =
new THREE.CanvasTexture(
    canvasPantalla
);

const pantalla =
new THREE.Mesh(
    new THREE.PlaneGeometry(
        2.6,
        1.5
    ),
    new THREE.MeshBasicMaterial({
        map:texturaPantalla
    })
);

pantalla.position.set(
    4,
    4.5,
    12.11
);

escena.add(pantalla);
function actualizarPantalla(){

    ctxPantalla.fillStyle = "#001100";
    ctxPantalla.fillRect(
        0,
        0,
        1024,
        512
    );

    ctxPantalla.fillStyle = "#00ff00";
    ctxPantalla.font = "50px Arial";

    const linea1 =
    textoActual.substring(0,20);

    const linea2 =
    textoActual.substring(20,40);

    const linea3 =
    textoActual.substring(40);

    ctxPantalla.fillText(
        linea1,
        40,
        120
    );

    ctxPantalla.fillText(
        linea2,
        40,
        220
    );

    ctxPantalla.fillText(
        linea3,
        40,
        320
    );

    texturaPantalla.needsUpdate = true;

}
setInterval(()=>{

    if(
        indiceTexto <
        mensaje.length
    ){

        textoActual +=
        mensaje[indiceTexto];

        indiceTexto++;

        actualizarPantalla();

    }

},100);

// alfombra

const alfombra =
new THREE.Mesh(
    new THREE.BoxGeometry(
        6,
        0.1,
        90
    ),
    new THREE.MeshPhongMaterial({
        color:0x111111
    })
);

alfombra.position.set(
    0,
    0.6,
    -15
);

escena.add(alfombra);

function crearFoco(x,z){

    const foco =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            10,
            0.15,
            1.5
        ),
        new THREE.MeshPhongMaterial({
            color:0xffffff,
            emissive:0xffffff,
            emissiveIntensity:1
        })
    );

    foco.position.set(
        x,
        9.4,
        z
    );

    escena.add(foco);

}

crearFoco(-8,0);
crearFoco(8,0);

crearFoco(-8,-25);
crearFoco(8,-25);

function crearPuerta(x, z, nombre, lado) {

    const grupo =
    new THREE.Group();

    const marco =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            4,
            7,
            0.4
        ),
        new THREE.MeshPhongMaterial({
            color: 0x333333
        })
    );

    grupo.add(marco);

    const puerta =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            2,
            6.5,
            0.2
        ),
        new THREE.MeshPhongMaterial({
            color: 0x111111
        })
    );

    if (lado === "izquierda") {

        puerta.position.set(
            -0.9,
            -0.2,
            0.15
        );

        puerta.rotation.y =
        -Math.PI / 4;

    }
    else {

        puerta.position.set(
            0.9,
            -0.2,
            0.15
        );

        puerta.rotation.y =
        Math.PI / 4;

    }

    grupo.add(puerta);

    const brillo =
    new THREE.PointLight(
        0x00d4ff,
        1,
        10
    );

    brillo.position.set(
        0,
        0,
        -2
    );

    grupo.add(brillo);

    const led =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            5,
            0.2,
            0.2
        ),
        new THREE.MeshBasicMaterial({
            color: 0xbb00ff
        })
    );

    led.position.set(
        0,
        4.5,
        0.3
    );

    grupo.add(led);


    const canvas =
    document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 128;

    const ctx =
    canvas.getContext("2d");

    ctx.fillStyle = "#000";
    ctx.fillRect(
        0,
        0,
        512,
        128
    );

    ctx.fillStyle = "#00d4ff";
    ctx.font = "55px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        nombre,
        256,
        80
    );

    const textura =
    new THREE.CanvasTexture(
        canvas
    );

    const cartel =
    new THREE.Mesh(
        new THREE.PlaneGeometry(
            6,
            1.5
        ),
        new THREE.MeshBasicMaterial({
            map: textura,
            transparent: true
        })
    );

    cartel.position.set(
        0,
        5.5,
        0.4
    );

    grupo.add(cartel);

    grupo.position.set(
        x,
        3.5,
        z
    );

    escena.add(grupo);

}

crearPuerta(
    -19.4,
    -10,
    "ARCADE",
    "izquierda"
);

crearPuerta(
    -19.4,
    -30,
    "8 BITS",
    "derecha"
);


crearPuerta(
    19.4,
    -10,
    "3D",
    "izquierda"
);

crearPuerta(
    19.4,
    -30,
    "ONLINE",
    "derecha"
);


crearPuerta(
    0,
    -59.4,
    "FUTURO",
    "izquierda"
);

// television
function televisor(x,y,z){

const tv =
new THREE.Mesh(
    new THREE.BoxGeometry(
        4,
        2.5,
        0.2
    ),
    new THREE.MeshPhongMaterial({
        color:0x00d4ff,
        emissive:0x00d4ff,
        emissiveIntensity:0.4
    })
);

tv.position.set(
    x,
    y,
    z
);

escena.add(tv);

}
televisor(-18,5,-10);
televisor(-18,5,-30);

televisor(18,5,-10);
televisor(18,5,-30);

televisor(0,5,-58); 

function animar() {

    requestAnimationFrame(
        animar
    );

    renderizador.render(
        escena,
        camara
    );

}



animar();

window.addEventListener(
    "resize",
    () => {

        camara.aspect =
        window.innerWidth /
        window.innerHeight;

        camara.updateProjectionMatrix();

        renderizador.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);