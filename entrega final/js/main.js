document.addEventListener("DOMContentLoaded", () => {

	// Juego BLOCKA
	const canvasBlocka = document.getElementById("canvasBlocka");

	if (canvasBlocka) {
		Promise.all([
		    cargarImagen("img/blocka/imagen1.jpg"),
		    cargarImagen("img/blocka/imagen2.jpg"),
		    cargarImagen("img/blocka/imagen3.jpg"),
		    cargarImagen("img/blocka/imagen4.jpg"),
		    cargarImagen("img/blocka/imagen5.jpg"),
		    cargarImagen("img/blocka/imagen6.jpg")
		]).then(imagenesCargadas => {
			iniciarBlocka(imagenesCargadas);
		}).catch(error => {
		    console.error("No se pudieron cargar las imágenes de BLOCKA:", error);
		});
	}
    // Juego Peg Solitaire
    const canvasJuego = document.getElementById("canvasJuego");

    if (canvasJuego) {
        Promise.all([
            cargarImagen("img/peg/ficha.jpg"),
            cargarImagen("img/peg/ficha2.jpg")
        ]).then(([spriteImg1, spriteImg2]) => {
            new pegController("canvasJuego", [spriteImg1, spriteImg2]);
        }).catch(error => {
            console.error("No se pudo cargar la imagen de la ficha:", error);
        });
    }

    // Juego Runner
    const contenedorRunner = document.getElementById("juego");

    if (contenedorRunner) {
        const modelo = new runnerModel(900, 500);
        const vista = new runnerView();
        const controlador = new runnerController(modelo, vista);

        Promise.all([
	    	cargarImagen("img/runner/fondo.png"),
			cargarImagen("img/runner/nubes.png"),
			cargarImagen("img/runner/piso.png"),
			cargarImagen("img/runner/cerca.png"),
			cargarImagen("img/runner/arbustos.png"),
            cargarImagen("img/runner/pato-volando.png"),
            cargarImagen("img/runner/pato-impulso.png"),
            cargarImagen("img/runner/pato-choque.png"),
            cargarImagen("img/runner/coin-sprite.png"),
            cargarImagen("img/runner/mosca-sprite.png"),
            cargarImagen("img/runner/tronco.png")
        ]).then(() => {
            controlador.iniciar();
        }).catch(error => {
            console.error("No se pudieron cargar las imágenes del Runner:", error);
        });
    }

});

function cargarImagen(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}
