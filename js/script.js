/* =====================================================
   ALIEN STAGE // SECRET PROJECT
   SISTEMA PRINCIPAL
===================================================== */


/* =====================================================
   CAMBIAR DE PANTALLA
===================================================== */

function cambiarPantalla(id) {

    const pantallas =
        document.querySelectorAll(".pantalla");


    pantallas.forEach(function(pantalla) {

        pantalla.classList.remove("activa");

    });


    const nuevaPantalla =
        document.getElementById(id);


    if (nuevaPantalla) {

        nuevaPantalla.classList.add("activa");

    }

}


/* =====================================================
   BOTÓN ACCEDER
===================================================== */

function acceder() {

    cambiarPantalla("formulario");

}


/* =====================================================
   INICIAR ANÁLISIS
===================================================== */

function analizar() {

    const nombre =
        document.getElementById("nombre").value;


    const cumple =
        document.getElementById("cumple").value;


    /*
     * Comprobamos que haya nombre
     */

    if (nombre.trim() === "") {

        alert(
            "Debes introducir el nombre del sujeto."
        );

        return;

    }


    /*
     * Comprobamos la fecha
     */

    if (cumple === "") {

        alert(
            "Debes introducir la fecha del evento."
        );

        return;

    }


    /*
     * Guardamos la fecha
     */

    localStorage.setItem(
        "cumpleIvan",
        cumple
    );


    /*
     * Guardamos el nombre
     */

    localStorage.setItem(
        "nombreSujeto",
        nombre
    );


    /*
     * Pasamos a análisis
     */

    cambiarPantalla("analisis");


    ejecutarAnalisis();

}


/* =====================================================
   ANIMACIÓN DEL SCANNER
===================================================== */

function ejecutarAnalisis() {

    let progreso = 0;


    const porcentaje =
        document.getElementById("porcentaje");


    const texto =
        document.getElementById("textoAnalisis");


    const mensaje =
        document.getElementById("mensajeAnalisis");


    const intervalo =
        setInterval(function() {

            progreso += 2;


            porcentaje.textContent =
                "SCANNING: "
                + progreso
                + "%";


            /*
             * Diferentes mensajes
             */

            if (progreso < 20) {

                texto.textContent =
                    "INITIALIZING...";

                mensaje.textContent =
                    "Searching database...";

            }


            else if (progreso < 40) {

                texto.textContent =
                    "SCANNING SUBJECT...";

                mensaje.textContent =
                    "Analyzing biological signal...";

            }


            else if (progreso < 60) {

                texto.textContent =
                    "SIGNAL DETECTED";

                mensaje.textContent =
                    "Matching classified data...";

            }


            else if (progreso < 80) {

                texto.textContent =
                    "RESTRICTED DATA FOUND";

                mensaje.textContent =
                    "Decrypting information...";

            }


            else {

                texto.textContent =
                    "IVAN PROTOCOL DETECTED";

                mensaje.textContent =
                    "Preparing visual reconstruction...";

            }


            /*
             * Cuando llega al 100%
             */

            if (progreso >= 100) {

                clearInterval(intervalo);


                setTimeout(function() {

                    cambiarPantalla(
                        "contador"
                    );


                    iniciarIvan();


                    iniciarCuentaRegresiva();

                }, 1200);

            }


        }, 70);

}


/* =====================================================
   INICIAR RECONSTRUCCIÓN DE IVAN
===================================================== */

function iniciarIvan() {

    const canvas =
        document.getElementById(
            "ivanCanvas"
        );


    const porcentaje =
        document.getElementById(
            "ivanPorcentaje"
        );


    const mensaje =
        document.getElementById(
            "ivanMensaje"
        );


    if (!canvas) {

        console.error(
            "No se encontró ivanCanvas."
        );

        return;

    }


    /*
     * Dibujamos el pixel art
     */

    dibujarIvanPixelArt(
        canvas,
        6
    );


    /*
     * Inicialmente ocultamos el canvas
     */

    canvas.style.opacity = "0";


    let progreso = 0;


    /*
     * Reconstrucción progresiva
     */

    const intervalo =
        setInterval(function() {

            progreso += 2;


            porcentaje.textContent =
                "VISUAL DATA: "
                + progreso
                + "%";


            /*
             * Aparece poco a poco
             */

            canvas.style.opacity =
                Math.min(
                    progreso / 20,
                    1
                );


            /*
             * Recortamos la parte
             * todavía no reconstruida
             */

            canvas.style.clipPath =
                "inset("
                + (100 - progreso)
                + "% 0 0 0)";


            /*
             * Mensajes
             */

            if (progreso === 20) {

                mensaje.textContent =
                    "LOCATING VISUAL SIGNAL...";

            }


            if (progreso === 40) {

                mensaje.textContent =
                    "RECONSTRUCTING SUBJECT...";

            }


            if (progreso === 60) {

                mensaje.textContent =
                    "FACIAL DATA RECOVERED...";

            }


            if (progreso === 80) {

                mensaje.textContent =
                    "IVAN SIGNAL STABLE...";

            }


            /*
             * Glitch aleatorio
             */

            if (
                Math.random() > 0.70
            ) {

                hacerGlitch();

            }


            /*
             * TERMINAMOS
             */

            if (progreso >= 100) {

                clearInterval(
                    intervalo
                );


                canvas.style.clipPath =
                    "inset(0 0 0 0)";


                canvas.style.opacity =
                    "1";


                porcentaje.textContent =
                    "VISUAL DATA: 100%";


                mensaje.textContent =
                    "VISUAL RECONSTRUCTION COMPLETE.";


                hacerGlitch();

            }

        }, 80);

}


/* =====================================================
   EFECTO GLITCH
===================================================== */

function hacerGlitch() {

    const canvas =
        document.getElementById("ivanCanvas");


    /* GLITCH DE IVAN */

    if (canvas) {

        canvas.classList.remove(
            "ivan-glitch"
        );

        void canvas.offsetWidth;

        canvas.classList.add(
            "ivan-glitch"
        );

    }


    /* GLITCH DE TODA LA PANTALLA */

    document.body.classList.remove(
        "glitch-active"
    );

    void document.body.offsetWidth;

    document.body.classList.add(
        "glitch-active"
    );


    /* Duración del glitch */

    setTimeout(function() {

        document.body.classList.remove(
            "glitch-active"
        );

    }, 180);

}


/* =====================================================
   CUENTA REGRESIVA
===================================================== */

function iniciarCuentaRegresiva() {

    const fechaGuardada =
        localStorage.getItem(
            "cumpleIvan"
        );


    if (!fechaGuardada) {

        return;

    }


    /*
     * Convertimos la fecha
     */

    const partes =
        fechaGuardada.split("-");


    const año =
        parseInt(partes[0]);


    const mes =
        parseInt(partes[1]) - 1;


    const dia =
        parseInt(partes[2]);


    /*
     * Creamos la fecha del cumpleaños
     */

    let fechaCumple =
        new Date(
            año,
            mes,
            dia,
            0,
            0,
            0
        );


    /*
     * Si esa fecha ya pasó,
     * usamos el próximo año.
     */

    const ahora =
        new Date();


    if (
        fechaCumple <= ahora
    ) {

        fechaCumple.setFullYear(
            ahora.getFullYear() + 1
        );

    }


    /*
     * Actualizamos inmediatamente
     */

    actualizarContador(
        fechaCumple
    );


    /*
     * Actualizamos cada segundo
     */

    setInterval(function() {

        actualizarContador(
            fechaCumple
        );

    }, 1000);

}


/* =====================================================
   ACTUALIZAR CONTADOR
===================================================== */

function actualizarContador(
    fechaObjetivo
) {

    const ahora =
        new Date();


    let diferencia =
        fechaObjetivo.getTime()
        -
        ahora.getTime();


    /*
     * Si llegó el momento
     */

    if (diferencia <= 0) {

        diferencia = 0;

    }


    /*
     * Convertimos milisegundos
     */

    const segundo =
        1000;


    const minuto =
        segundo * 60;


    const hora =
        minuto * 60;


    const dia =
        hora * 24;


    const semana =
        dia * 7;


    /*
     * Semanas
     */

    const semanas =
        Math.floor(
            diferencia / semana
        );


    /*
     * Días restantes
     */

    const dias =
        Math.floor(
            (diferencia % semana)
            / dia
        );


    /*
     * Horas
     */

    const horas =
        Math.floor(
            (diferencia % dia)
            / hora
        );


    /*
     * Minutos
     */

    const minutos =
        Math.floor(
            (diferencia % hora)
            / minuto
        );


    /*
     * Segundos
     */

    const segundos =
        Math.floor(
            (diferencia % minuto)
            / segundo
        );


    /*
     * Mostramos los datos
     */

    document.getElementById(
        "semanas"
    ).textContent =
        dosDigitos(semanas);


    document.getElementById(
        "dias"
    ).textContent =
        dosDigitos(dias);


    document.getElementById(
        "horas"
    ).textContent =
        dosDigitos(horas);


    document.getElementById(
        "minutos"
    ).textContent =
        dosDigitos(minutos);


    document.getElementById(
        "segundos"
    ).textContent =
        dosDigitos(segundos);

}


/* =====================================================
   FORMATO 01, 02, 03...
===================================================== */

function dosDigitos(numero) {

    return String(numero).padStart(
        2,
        "0"
    );

}
console.log("SCRIPT JS CARGADO");
