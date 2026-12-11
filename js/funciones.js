
/* ==========================================
   1. VISOR DE FOTOGRAFÍAS
========================================== */

const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagen-grande");
const botonCerrar = document.getElementById("cerrar");

document.querySelectorAll(".galeria img").forEach(foto => {

    foto.addEventListener("click", () => {

        imagenGrande.src = foto.src;
        imagenGrande.alt = foto.alt;

        visor.classList.add("abierto");

    });

});

function cerrarVisor() {

    visor.classList.remove("abierto");
    imagenGrande.src = "";

}

botonCerrar.addEventListener("click", cerrarVisor);

visor.addEventListener("click", evento => {

    if (evento.target === visor) {
        cerrarVisor();
    }

});

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {
        cerrarVisor();
    }

});


/* ==========================================
   2. CONFIGURACIÓN DEL JARDÍN
========================================== */

const canvas = document.getElementById("floresCanvas");

const ctx = canvas.getContext("2d");

const botonFlores = document.getElementById("reiniciarFlores");

const fraseFinal = document.getElementById("fraseFinal");

const mensajeFlores = document.getElementById("mensajeFlores");

let ancho = 0;
let alto = 0;
let escala = 1;

let inicio = performance.now();

let animacion = null;


/* AJUSTAR CANVAS A LA PANTALLA */

function ajustarCanvas() {

    const rect = canvas.getBoundingClientRect();

    escala = Math.min(window.devicePixelRatio || 1, 2);

    ancho = rect.width;
    alto = rect.height;

    canvas.width = Math.round(ancho * escala);
    canvas.height = Math.round(alto * escala);

    ctx.setTransform(escala, 0, 0, escala, 0, 0);

}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);


/* ==========================================
   3. PALETA DE COLORES
========================================== */

const paleta = [

    {
        luz: "#ffe0ed",
        medio: "#f58ab7",
        sombra: "#b83c77",
        centro: "#f8d46f"
    },

    {
        luz: "#fff0f6",
        medio: "#eeb0d0",
        sombra: "#bd628e",
        centro: "#f8d77b"
    },

    {
        luz: "#f1d7ff",
        medio: "#b88ae1",
        sombra: "#70439c",
        centro: "#f8df91"
    },

    {
        luz: "#ffe9f1",
        medio: "#f5a2c5",
        sombra: "#ca638f",
        centro: "#f9d36e"
    },

    {
        luz: "#ffd4e8",
        medio: "#ed75ad",
        sombra: "#a83e79",
        centro: "#ffe18c"
    }

];


/* ==========================================
   4. POSICIONES DE LAS FLORES
========================================== */

const flores = [

    {
        x: .17,
        y: .37,
        tam: .85,
        color: 0,
        giro: -.25,
        retraso: .5,
        petalos: 11
    },

    {
        x: .32,
        y: .25,
        tam: 1.05,
        color: 1,
        giro: .15,
        retraso: 1.2,
        petalos: 12
    },

    {
        x: .50,
        y: .32,
        tam: 1.15,
        color: 2,
        giro: -.1,
        retraso: 1.9,
        petalos: 13
    },

    {
        x: .68,
        y: .24,
        tam: 1.05,
        color: 3,
        giro: .2,
        retraso: 2.6,
        petalos: 12
    },

    {
        x: .83,
        y: .38,
        tam: .85,
        color: 4,
        giro: -.15,
        retraso: 3.3,
        petalos: 11
    }

];


/* ==========================================
   5. PARTÍCULAS LUMINOSAS
========================================== */

const luces = Array.from({ length: 65 }, () => ({

    x: Math.random(),
    y: Math.random(),

    radio: Math.random() * 1.8 + .5,

    fase: Math.random() * Math.PI * 2,

    velocidad: Math.random() * .8 + .3

}));


function dibujarLuces(tiempo) {

    luces.forEach(luz => {

        const brillo =
            .2 + Math.abs(
                Math.sin(tiempo * luz.velocidad + luz.fase)
            ) * .8;

        const movimiento =
            Math.sin(tiempo * .35 + luz.fase) * 8;

        ctx.globalAlpha = brillo;

        ctx.fillStyle = "#ffe9f5";

        ctx.shadowColor = "#ffb4df";
        ctx.shadowBlur = 12;

        ctx.beginPath();

        ctx.arc(
            luz.x * ancho + movimiento,
            luz.y * alto,
            luz.radio,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}


/* ==========================================
   6. DIBUJAR UN PÉTALO REALISTA
========================================== */

function dibujarPetalo(radio, colores, escalaFlor) {

    ctx.save();

    const degradado = ctx.createLinearGradient(
        -radio,
        -radio,
        radio,
        radio * 1.5
    );

    degradado.addColorStop(0, colores.luz);
    degradado.addColorStop(.48, colores.medio);
    degradado.addColorStop(1, colores.sombra);

    ctx.fillStyle = degradado;

    ctx.shadowColor = colores.sombra;
    ctx.shadowBlur = 4 * escalaFlor;

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        -radio * .85,
        -radio * .5,

        -radio * .95,
        -radio * 1.65,

        0,
        -radio * 1.9
    );

    ctx.bezierCurveTo(
        radio * .95,
        -radio * 1.65,

        radio * .85,
        -radio * .5,

        0,
        0
    );

    ctx.closePath();
    ctx.fill();


    // NERVADURA CENTRAL DEL PÉTALO

    ctx.shadowBlur = 0;

    ctx.strokeStyle = "rgba(255,255,255,.35)";
    ctx.lineWidth = .65;

    ctx.beginPath();

    ctx.moveTo(0, -2);

    ctx.quadraticCurveTo(
        1,
        -radio * .9,
        0,
        -radio * 1.65
    );

    ctx.stroke();

    ctx.restore();

}


/* ==========================================
   7. DIBUJAR FLOR COMPLETA
========================================== */

function dibujarFlor(flor, progreso, tiempo) {

    if (progreso <= 0) return;

    const escalaFlor =
        flor.tam * Math.min(ancho / 500, 1.2);

    const colores = paleta[flor.color];

    const x = flor.x * ancho;
    const y = flor.y * alto;

    const apertura = Math.min(1, progreso);

    const movimiento =
        Math.sin(tiempo * .9 + flor.x * 9) * .025;

    ctx.save();

    ctx.translate(x, y);

    ctx.rotate(flor.giro + movimiento);

    ctx.scale(
        escalaFlor * apertura,
        escalaFlor * apertura
    );


    // PRIMERA CAPA DE PÉTALOS

    for (let i = 0; i < flor.petalos; i++) {

        const angulo =
            (Math.PI * 2 / flor.petalos) * i;

        ctx.save();

        ctx.rotate(angulo);

        dibujarPetalo(
            11,
            colores,
            escalaFlor
        );

        ctx.restore();

    }


    // SEGUNDA CAPA DE PÉTALOS

    for (let i = 0; i < 9; i++) {

        const angulo =
            (Math.PI * 2 / 9) * i + .2;

        ctx.save();

        ctx.rotate(angulo);

        ctx.translate(0, -5);

        dibujarPetalo(
            7.5,
            colores,
            escalaFlor
        );

        ctx.restore();

    }


    // CENTRO CON DEGRADADO

    const centro = ctx.createRadialGradient(
        0, 0, 1,
        0, 0, 7
    );

    centro.addColorStop(0, "#fff9cb");
    centro.addColorStop(.45, colores.centro);
    centro.addColorStop(1, "#a96b38");

    ctx.fillStyle = centro;

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        6,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // PEQUEÑOS DETALLES DEL CENTRO

    for (let i = 0; i < 14; i++) {

        const angulo = i * Math.PI / 7;

        ctx.fillStyle = "#fff3b0";

        ctx.beginPath();

        ctx.arc(
            Math.cos(angulo) * 4,
            Math.sin(angulo) * 4,
            .9,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    ctx.restore();

}


/* ==========================================
   8. DIBUJAR HOJAS
========================================== */

function dibujarHoja(x, y, direccion, progreso, escalaFlor) {

    ctx.save();

    ctx.translate(x, y);

    ctx.rotate(direccion * .65);

    ctx.scale(progreso, progreso);

    const gradiente = ctx.createLinearGradient(
        0, 0,
        35 * escalaFlor,
        -25 * escalaFlor
    );

    gradiente.addColorStop(0, "#245a37");
    gradiente.addColorStop(.5, "#69b76e");
    gradiente.addColorStop(1, "#b4dc91");

    ctx.fillStyle = gradiente;

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        12, -30,
        42, -27,
        35, -4
    );

    ctx.bezierCurveTo(
        25, 8,
        10, 7,
        0, 0
    );

    ctx.fill();


    // NERVADURA DE LA HOJA

    ctx.strokeStyle = "rgba(230,255,215,.65)";
    ctx.lineWidth = .9;

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.quadraticCurveTo(
        20, -12,
        35, -4
    );

    ctx.stroke();

    ctx.restore();

}


/* ==========================================
   9. DIBUJAR TALLOS
========================================== */

function dibujarTallo(flor, progreso, tiempo) {

    if (progreso <= 0) return;

    const escalaFlor =
        Math.min(ancho / 500, 1.2);

    const x = flor.x * ancho;
    const y = flor.y * alto;

    const baseX = ancho / 2;
    const baseY = alto * .82;

    const finalX =
        baseX + (x - baseX) * progreso;

    const finalY =
        baseY + (y - baseY) * progreso;

    const curva =
        Math.sin(tiempo + flor.x * 8) * 4;

    const gradiente = ctx.createLinearGradient(
        baseX,
        baseY,
        finalX,
        finalY
    );

    gradiente.addColorStop(0, "#285b38");
    gradiente.addColorStop(.5, "#78bd73");
    gradiente.addColorStop(1, "#b2d58a");

    ctx.save();

    ctx.strokeStyle = gradiente;

    ctx.lineWidth = 3.5 * escalaFlor;

    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(baseX, baseY);

    ctx.bezierCurveTo(
        baseX + curva,
        baseY - 70 * escalaFlor,
        finalX - curva,
        finalY + 80 * escalaFlor,
        finalX,
        finalY
    );

    ctx.stroke();


    // HOJAS A DIFERENTES ALTURAS

    if (progreso > .45) {

        dibujarHoja(
            baseX + (finalX - baseX) * .4,
            baseY - 55 * escalaFlor,
            -1,
            progreso,
            escalaFlor
        );

    }

    if (progreso > .65) {

        dibujarHoja(
            baseX + (finalX - baseX) * .65,
            baseY - 95 * escalaFlor,
            1,
            progreso,
            escalaFlor
        );

    }

    ctx.restore();

}


/* ==========================================
   10. BASE DEL RAMO
========================================== */

function dibujarBaseRamo() {

    const x = ancho / 2;
    const y = alto * .82;

    const gradiente = ctx.createLinearGradient(
        x - 35, y,
        x + 35, y + 65
    );

    gradiente.addColorStop(0, "#f7a7cc");
    gradiente.addColorStop(.5, "#d85d91");
    gradiente.addColorStop(1, "#8d3565");

    ctx.save();

    ctx.fillStyle = gradiente;

    ctx.beginPath();

    ctx.moveTo(x - 35, y + 3);

    ctx.quadraticCurveTo(
        x,
        y + 15,
        x + 35,
        y + 3
    );

    ctx.lineTo(x + 22, y + 65);

    ctx.quadraticCurveTo(
        x,
        y + 78,
        x - 22,
        y + 65
    );

    ctx.closePath();

    ctx.fill();

    // LAZO

    ctx.strokeStyle = "#f8c2dc";
    ctx.lineWidth = 4;

    ctx.beginPath();

    ctx.moveTo(x, y + 14);

    ctx.bezierCurveTo(
        x - 30, y - 5,
        x - 42, y + 25,
        x - 4, y + 35
    );

    ctx.moveTo(x, y + 14);

    ctx.bezierCurveTo(
        x + 30, y - 5,
        x + 42, y + 25,
        x + 4, y + 35
    );

    ctx.stroke();

    ctx.restore();

}


/* ==========================================
   11. ANIMACIÓN PRINCIPAL
========================================== */

function animar(tiempo) {

    const segundos = (tiempo - inicio) / 1000;

    ctx.clearRect(0, 0, ancho, alto);


    // FONDO LUMINOSO

    dibujarLuces(segundos);


    // TALLOS PRIMERO PARA QUE QUEDEN DETRÁS

    flores.forEach(flor => {

        const progreso = Math.min(
            1,
            Math.max(
                0,
                (segundos - flor.retraso) / 3
            )
        );

        dibujarTallo(
            flor,
            progreso,
            segundos
        );

    });


    // BASE DEL RAMO

    if (segundos > 2) {
        dibujarBaseRamo();
    }


    // FLORES DESPUÉS DE LOS TALLOS

    flores.forEach(flor => {

        const progreso = Math.min(
            1,
            Math.max(
                0,
                (segundos - flor.retraso - 1.5) / 3
            )
        );

        dibujarFlor(
            flor,
            progreso,
            segundos
        );

    });


    // MOSTRAR FRASE CUANDO TERMINE EL RAMO

    if (segundos > 8) {

        fraseFinal.classList.add("visible");

        mensajeFlores.style.opacity = "0";

    }

    animacion = requestAnimationFrame(animar);

}


/* ==========================================
   12. REINICIAR ANIMACIÓN
========================================== */

botonFlores.addEventListener("click", () => {

    inicio = performance.now();

    fraseFinal.classList.remove("visible");

    mensajeFlores.style.opacity = "1";

});


/* INICIAR JARDÍN */

requestAnimationFrame(animar);
