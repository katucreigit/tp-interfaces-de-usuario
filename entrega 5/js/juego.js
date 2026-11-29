document.addEventListener("DOMContentLoaded", () => {

    function iniciarCarga(barra, porcentaje, pantallaOcultar, pantallaMostrar, duracion) {
        if (!barra) return;

        let progreso = 0;

        const intervalo = setInterval(() => {
            progreso += 20;
            barra.style.width = progreso + "%";

            if (porcentaje) {
                porcentaje.textContent = progreso + "%";
            }

            if (progreso >= 100) {
                clearInterval(intervalo);

                setTimeout(() => {
                    if (pantallaOcultar) pantallaOcultar.style.display = "none";
                    if (pantallaMostrar) pantallaMostrar.style.display = "block";
                }, 500);
            }
        }, duracion);
    }

   // PANTALLA DE CARGA
    const loaderImg = document.querySelector("#loaderImg");

    if (loaderImg) {
        setInterval(() => loaderImg.classList.toggle("latido"), 400);
    }

    iniciarCarga(
        document.querySelector(".progreso"),
        document.querySelector("#porcentaje"),
        document.querySelector("#pantallaCarga"),
        document.querySelector("#pantallaFinal"),
        500
    );

    // PANTALLA DE CARGA DEL JUEGO
    iniciarCarga(
        document.querySelector(".game-progreso"),
        document.querySelector("#gamePorcentaje"),
        document.querySelector("#pantallaCargaJuego"),
        document.querySelector("#pantallaJuego"),
        1000
    );

    // MENÚ BURGER
    const botonMenu = document.querySelector(".menu"),
        menuLateral = document.querySelector("#menuLateral");

    if (botonMenu && menuLateral) {
        const iconoMenu = botonMenu.querySelector("i");

        botonMenu.addEventListener("click", () => {
            menuLateral.classList.toggle("abierto");

            if (iconoMenu) {
                iconoMenu.classList.toggle("fa-bars-staggered", menuLateral.classList.contains("abierto"));

                iconoMenu.classList.toggle("fa-bars", !menuLateral.classList.contains("abierto"));
            }
        });
    }
    // FAVORITOS
    document.querySelectorAll(".favorito").forEach(boton => {
        boton.addEventListener("click", function () {
            const icono = this.querySelector("i");

            if (icono) {
                icono.classList.toggle("fa-regular");
                icono.classList.toggle("fa-solid");
            }
        });
    });

    // CARGAR JUEGOS
    const contenedorJuegos = document.getElementById("contenedor-juegos");

    if (contenedorJuegos) {
        const juegosHardcodeados = [
            
            {
                name: "Quack Runner",
                background_image: "img/runner/portada.jpg"
            },
            {
                name: "PacMan",
                background_image: "img/pacman.jpeg"
            },
            {
                name: "Uno",
                background_image: "img/uno.jpg"
            },
            {
                name: "Dominoes Classic",
                background_image: "img/domino.jpeg"
            },
            {
                name: "Ludo King",
                background_image: "img/ludo.jpeg"
            },
            {
                name: "Spider Solitarie",
                background_image: "img/spidersolitarie.jpeg"
            },
            {
                name: "Monopoly",
                background_image: "img/monopoly.jpeg"
            },
            {
                name: "Block Puzzle",
                background_image: "img/blockpuzzle.jpeg"
            }
        ];

        async function cargarJuegos() {
            let juegos;

            try {
                const response = await fetch("https://vj.interfaces.jima.com.ar/api/v2");
                juegos = await response.json();
            } catch (error) {
                juegos = juegosHardcodeados;
            }

            juegos.slice(0, 7).forEach(juego => {
                const card = document.createElement("div");
                card.classList.add("card-juego");

                card.innerHTML = `
                    <img src="${juego.background_image}" alt="${juego.name}">
                    <div class="overlay">
                        <h3>${juego.name}</h3>
                        <button class="btn-jugar">Jugar</button>
                        <button class="fav">
                            <span>Añadir a favoritos</span>
                            <i class="fa-regular fa-heart"></i>
                        </button>
                    </div>
                `;

                contenedorJuegos.appendChild(card);

                const botonFavorito = card.querySelector(".fav");

                if (botonFavorito) {
                    botonFavorito.addEventListener("click", function () {
                        const corazon = this.querySelector("i");

                        if (corazon) {
                            corazon.classList.toggle("fa-regular");
                            corazon.classList.toggle("fa-solid");
                        }
                    });
                }
            });
        }

        cargarJuegos();
    }

    // MENÚ DE AJUSTES
    const botonAjustes = document.getElementById("boton-ajustes"),
        menuAjustes = document.querySelector(".menu-ajustes");

    if (botonAjustes && menuAjustes) {
        botonAjustes.addEventListener("click", event => {
            event.stopPropagation();
            menuAjustes.classList.toggle("abierto");
        });

        menuAjustes.addEventListener("click", event => event.stopPropagation());

        document.addEventListener("click", () => {
            menuAjustes.classList.remove("abierto");
        });
    }
    // MODALES DE COMPARTIR E INSTRUCCIONES
    function configurarModal(idModal, idAbrir, idCerrar) {
        const modal = document.getElementById(idModal);
        const botonAbrir = document.getElementById(idAbrir);
        const botonCerrar = document.getElementById(idCerrar);

        if (!modal) return;

        if (botonAbrir) {
            botonAbrir.addEventListener("click", () => {
                modal.style.display = "flex";
            });
        }

        if (botonCerrar) {
            botonCerrar.addEventListener("click", () => {
                modal.style.display = "none";
            });
        }

        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    configurarModal("modalCompartir", "abrirModalCompartir", "cerrarModal");

    configurarModal("modalInstrucciones", "abrirInstrucciones", "cerrarInstrucciones");

    // MODAL IMAGEN DEL JUEGO
    const imagenInstrucciones = document.querySelector(".video-imagen"),
        modalImagen = document.getElementById("modalImagen"),
        botonCerrarImagen = document.getElementById("cerrarModalImagen")
        

    function abrirModalImagen() {
        if (modalImagen) {
            modalImagen.style.display = "flex";
        }
    }

    function cerrarModalImagen() {
        if (modalImagen) {
            modalImagen.style.display = "none";
        }
    }

    // Abrir al tocar la imagen
    if (imagenInstrucciones) {
        imagenInstrucciones.addEventListener("click", abrirModalImagen);
    }

    // Cerrar con la cruz
    if (botonCerrarImagen) {
        botonCerrarImagen.addEventListener("click", event => {
            event.stopPropagation();
            cerrarModalImagen();
        });
    }

    // Cerrar al tocar el fondo
    if (modalImagen) {
        modalImagen.addEventListener("click", event => {
            if (event.target === modalImagen) {
                cerrarModalImagen();
            }
        });
    }

    // Cerrar con Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            cerrarModalImagen();
        }
    });

    // PANTALLA COMPLETA DEL JUEGO
    // PANTALLA COMPLETA DEL JUEGO
    const botonPantallaCompleta = document.getElementById("botonPantallaCompleta");
    const contenedorJuegoCompleto = document.getElementById("contenedorJuegoCompleto");

    if (botonPantallaCompleta && contenedorJuegoCompleto) {

        botonPantallaCompleta.addEventListener("click", () => {
            if (!document.fullscreenElement) {
                contenedorJuegoCompleto.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });

        document.addEventListener("fullscreenchange", () => {
            const icono = botonPantallaCompleta.querySelector("i");
            const estaEnPantallaCompleta = !!document.fullscreenElement;

            if (icono) {
                icono.className = estaEnPantallaCompleta ? "fa-solid fa-down-left-and-up-right-to-center" : "fa-solid fa-up-right-and-down-left-from-center";
            }

            botonPantallaCompleta.setAttribute("data-tooltip", estaEnPantallaCompleta ? "Achicar pantalla" : "Agrandar pantalla");
        });
    }

    // LIKES
    document.querySelectorAll(".likes").forEach(contenedorLikes => {
        const likes = contenedorLikes.querySelectorAll("i");

        likes.forEach(like => {
            like.addEventListener("click", function () {
                if (this.classList.contains("activo")) {
                    this.classList.remove("activo");
                } else {
                    likes.forEach(icono => icono.classList.remove("activo"));
                    this.classList.add("activo");
                }
            });
        });
    });

    // MODAL DE INGRESO
    const modalIngreso = document.getElementById("modalIngreso"),
        modalContenido = document.getElementById("modal-contenido");

    function abrirModalIngreso() {
        if (modalIngreso) {
            modalIngreso.style.display = "flex";
        }
    }

    function cerrarModalIngreso() {
        if (modalIngreso) {
            modalIngreso.style.display = "none";
        }
    }

    window.abrirModal = abrirModalIngreso;
    window.cerrarModal = cerrarModalIngreso;

    window.mostrarFormulario = function (formulario, boton) {
        document.querySelectorAll(".formulario").forEach(form => {
            form.classList.remove("activo");
        });

        document.querySelectorAll(".tab").forEach(tab => {
            tab.classList.remove("activo");
        });

        const formularioSeleccionado = document.getElementById(formulario);

        if (formularioSeleccionado) {
            formularioSeleccionado.classList.add("activo");
        }

        if (boton) {
            boton.classList.add("activo");
        }

        if (modalContenido) {
            modalContenido.classList.toggle(
                "registro-grande",
                formulario === "registro"
            );
        }
    };

    if (modalIngreso) {
        modalIngreso.addEventListener("click", event => {
            if (event.target === modalIngreso) {
                cerrarModalIngreso();
            }
        });
    }

    // LOGIN / LOGOUT
    const btnIngresar = document.getElementById("btnIngresar"),
        perfilUsuario = document.getElementById("perfilUsuario"),
        cerrarSesion = document.getElementById("cerrarSesion");

    function actualizarHeader() {
        const estaLogueado = localStorage.getItem("logueado") === "true";

        if (btnIngresar) {
            btnIngresar.style.display = estaLogueado ? "none" : "flex";
        }

        if (perfilUsuario) {
            perfilUsuario.style.display = estaLogueado ? "flex" : "none";
        }
    }

    if (btnIngresar) {
        btnIngresar.addEventListener("click", event => {
            event.preventDefault();
            abrirModalIngreso();
        });
    }

    function mostrarAnimacionExito() {
        const transicion = document.getElementById("transicionExito");

        if (!transicion) return;

        transicion.classList.add("activa");

        setTimeout(() => {
            transicion.classList.remove("activa");
        }, 1800);
    }

    const formularioLogin = document.getElementById("login");

    if (formularioLogin) {
        formularioLogin.addEventListener("submit", event => {
            event.preventDefault();

            mostrarAnimacionExito();
            localStorage.setItem("logueado", "true");
            actualizarHeader();

            setTimeout(cerrarModalIngreso, 1800);
        });
    }

    if (cerrarSesion) {
        cerrarSesion.addEventListener("click", event => {
            event.preventDefault();
            localStorage.removeItem("logueado");
            actualizarHeader();
        });
    }

    actualizarHeader();

    // REGISTRO
    const formularioRegistro = document.getElementById("registro"),
        btnCrearRegistro = document.getElementById("btnCrearRegistro"),
        password = document.getElementById("password-register"),
        repassword = document.getElementById("repassword-register"),
        errorPassword = document.getElementById("error-password");

    let giro,
        grados = 0;

    if (formularioRegistro && password && repassword && errorPassword) {
        formularioRegistro.addEventListener("submit", event => {
            event.preventDefault();

            if (password.value !== repassword.value) {
                password.classList.add("input-error");
                repassword.classList.add("input-error");
                errorPassword.textContent = "Las contraseñas no coinciden.";
                return;
            }

            password.classList.remove("input-error");
            repassword.classList.remove("input-error");
            errorPassword.textContent = "";

            btnCrearRegistro.classList.add("cargando");
            grados = 0;

            giro = setInterval(() => {
                grados += 10;
                btnCrearRegistro.style.transform = `rotate(${grados}deg)`;
            }, 30);

            setTimeout(() => {
                clearInterval(giro);

                btnCrearRegistro.classList.remove("cargando");
                btnCrearRegistro.classList.add("exito");
                btnCrearRegistro.style.transform = "rotate(0deg)";
                btnCrearRegistro.textContent = "✓";

                setTimeout(() => {
                    mostrarAnimacionExito();
                    localStorage.setItem("logueado", "true");
                    actualizarHeader();

                    setTimeout(() => {
                        btnCrearRegistro.classList.remove("exito");
                        btnCrearRegistro.textContent = "Crear cuenta";
                        btnCrearRegistro.style.transform = "rotate(0deg)";
                        cerrarModalIngreso();
                    }, 1800);
                }, 1200);
            }, 2000);
        });
    }



});
