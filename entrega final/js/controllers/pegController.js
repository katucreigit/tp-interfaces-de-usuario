class pegController {
    constructor(canvasId, sprites) {
		this.view = new pegView(canvasId);
		this.board = new Board();
		
		this.sprites = sprites;
		this.selectedSpriteIndex = 0;
		this.spriteImg = this.sprites[this.selectedSpriteIndex];

        this.cellSize = 0; //tamaño casilla
        this.offsetX = 0; //x del tablero
        this.offsetY = 0; //y del tablero

        this.pegs = [];
        this.currentValidMoves = [];
        this.selectedPeg = null;
        
        this.gameMode = 'classic'; // 'classic' | 'checkers'
        this.boardType = 'cross'; // 'cross' | 'diamond'
		this.selectingMode = false;
		this.selectingBoard = false;
		
        this.timeLeft = 300;
        this.gameOver = false;
        this.gameStarted = false;
		this.selectingPeg = false;
        this.endMessage = "";
        this.hints = [];

        this.calcularDimensionesTablero();
        this.setupEvents();
        this.loop(0);
    }
    //helper para consultar si el modo actual permite encadenar saltos
	allowsMultiJump() {
		return this.gameMode === 'checkers';
	}
	//vuelve a la pantalla de inicio para elegir modo y ficha nuevamente
	returnToMenu() {
		this.gameStarted = false;
		this.gameOver = false;
		this.selectingMode = true;
		this.selectingPeg = false;
		this.selectingBoard = false;
		this.selectedPeg = null;
		this.hints = [];
		this.currentValidMoves = [];
		this.endMessage = "";
		this.inicio = null;
	}
	//inicializa una partida nueva. Se utiliza tanto cuando el jugador elige una ficha como cuando reinicia el juego
    initGame() {
		this.board = new Board(this.boardType);
		
		this.pegs = [];
		this.currentValidMoves = [];
		this.selectedPeg = null;
		this.hints = [];

		this.timeLeft = 300;
		this.gameOver = false;
		this.gameStarted = true;
		this.selectingMode = false;
		this.selectingPeg = false;
		this.selectingBoard = false;
		this.endMessage = "";
		this.inicio = null;
		
		this.spriteImg = this.sprites[this.selectedSpriteIndex];
		
		this.createPegs();
	}
	//reinicia el juego llamando a initGame
    restartGame() {
	    this.initGame();
	}    
	//calcula el tamaño de las casillas y donde debe ubicarse el tablero para que quede centrado
	calcularDimensionesTablero() {
	    const anchoGrilla = 480;

	    this.cellSize = anchoGrilla / 7;

	    this.offsetX = (this.view.canvas.width - anchoGrilla) / 2;
	    this.offsetY = (this.view.canvas.height - anchoGrilla) / 2;
	}
	//recorre la matriz y crea un objeto Peg por cada posición que contiene una ficha
    createPegs() {
        this.pegs = [];
        
        for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
                if (this.board.grid[r][c] === 1) {
                    const x = this.offsetX + c * this.cellSize + this.cellSize / 2;
                    const y = this.offsetY + r * this.cellSize + this.cellSize / 2;
                    
                    const crop = { 
                        sx: 0, 
                        sy: 0, 
                        sWidth: this.spriteImg.naturalWidth, 
                        sHeight: this.spriteImg.naturalHeight 
                    };
                    
                    const peg = new Peg(r, c, x, y, this.cellSize * 0.38, this.spriteImg, crop);
                    this.pegs.push(peg);
                }
            }
        }
    }
	//configura los eventos del mouse sobre el canvas
    setupEvents() {
        const canvas = this.view.canvas;
        canvas.addEventListener('mousedown', e => this.handleMouseDown(e));
        canvas.addEventListener('mousemove', e => this.handleMouseMove(e));
        canvas.addEventListener('mouseup', e => this.handleMouseUp(e));
    }
    //transforma las coordenadas del mouse en coordenadas correspondientes al canvas
	getCanvasCoords(e) {
	    const rect = this.view.canvas.getBoundingClientRect();

	    return {
			x: (e.clientX - rect.left) * (this.view.canvas.width / rect.width),
			y: (e.clientY - rect.top) * (this.view.canvas.height / rect.height)
		};
	}
	//se ejecuta cuando el jugador presiona el botón del mouse sobre el canvas
	handleMouseDown(e) {
		const coords = this.getCanvasCoords(e);

		if (!this.gameStarted) {
			if (!this.selectingMode && !this.selectingPeg && !this.selectingBoard) {
				const btnWidth = 240;
				const btnHeight = 55;
				const btnX = (this.view.canvas.width - btnWidth) / 2;
				const btnY = 280;

				//comprueba si se toco comenzar
				if (coords.x >= btnX && coords.x <= btnX + btnWidth &&
					coords.y >= btnY && coords.y <= btnY + btnHeight) {
					this.selectingMode = true;
				}
			} else if (this.selectingMode) {
				const btnWidth = 280;
				const btnHeight = 46;
				const btnX = (this.view.canvas.width - btnWidth) / 2;
				const classicBtnY = 320;
				const checkersBtnY = 378;

				if (coords.x >= btnX && coords.x <= btnX + btnWidth &&
					coords.y >= classicBtnY && coords.y <= classicBtnY + btnHeight) {
					this.gameMode = 'classic';
					this.selectingMode = false;
					this.selectingPeg = true;
					return;
				}
				if (coords.x >= btnX && coords.x <= btnX + btnWidth &&
					coords.y >= checkersBtnY && coords.y <= checkersBtnY + btnHeight) {
					this.gameMode = 'checkers';
					this.selectingMode = false;
					this.selectingPeg = true;
					return;
				}
			} else if (this.selectingPeg) {
				const opt1X = this.view.canvas.width / 2 - 60;
				const opt2X = this.view.canvas.width / 2 + 60;
				const optY = 370;
				const radius = 35;

				//se elige ficha 1
				if (Math.hypot(coords.x - opt1X, coords.y - optY) <= radius) {
					this.selectedSpriteIndex = 0;
					this.spriteImg = this.sprites[0];
					this.selectingPeg = false;
					this.selectingBoard = true;
					return;
				}
				//se elige ficha 2
				if (Math.hypot(coords.x - opt2X, coords.y - optY) <= radius) {
					this.selectedSpriteIndex = 1;
					this.spriteImg = this.sprites[1];
					this.selectingPeg = false;
					this.selectingBoard = true;
					return;
				}
			} else if (this.selectingBoard) {
				const btnWidth = 260;
				const btnHeight = 46;
				const btnX = (this.view.canvas.width - btnWidth) / 2;
				const crossBtnY = 320;
				const diamondBtnY = 378;

				if (coords.x >= btnX && coords.x <= btnX + btnWidth && coords.y >= crossBtnY && coords.y <= crossBtnY + btnHeight) {
					this.boardType = 'cross';
					this.initGame();
					return;
				}
				if (coords.x >= btnX && coords.x <= btnX + btnWidth && coords.y >= diamondBtnY && coords.y <= diamondBtnY + btnHeight) {
					this.boardType = 'diamond';
					this.initGame();
					return;
				}
			}
			return;
		}

		// Botón para reiniciar la partida
		const botonX = this.view.canvas.width - 193;
		const botonY = 15;

		if (coords.x >= botonX && coords.x <= botonX + 185 && coords.y >= botonY && coords.y <= botonY + 48) {
			this.restartGame();
			return;
		}

		// Botón para volver al inicio
		const inicioY = 72;
		if (coords.x >= botonX && coords.x <= botonX + 185 && coords.y >= inicioY && coords.y <= inicioY + 48) {
			this.returnToMenu();
			return;
		}

		if (this.gameOver) {
			const btnWidth = 220;
			const btnHeight = 48;
			const btnX = (this.view.canvas.width - btnWidth) / 2;
			const panelHeight = 200;
			const panelY = (this.view.canvas.height - panelHeight) / 2 - 20;
			const btnY = panelY + 105;

			if (coords.x >= btnX && coords.x <= btnX + btnWidth &&
				coords.y >= btnY && coords.y <= btnY + btnHeight) {
				this.restartGame();
			}
			return;
		}

		// Buscar la ficha seleccionada
		for (let i = this.pegs.length - 1; i >= 0; i--) {
			if (this.pegs[i].isPointInside(coords.x, coords.y)) {
				this.selectedPeg = this.pegs[i];
				this.selectedPeg.isDragging = true;

				this.currentValidMoves = this.board.getValidMoves(this.selectedPeg.col, this.selectedPeg.row, [], [], this.allowsMultiJump());

				this.hints = this.currentValidMoves.map(m => {
					const pos = this.getPixelCoords(m.toRow, m.toCol);

					return {
						x: pos.x,
						y: pos.y,
						radius: this.cellSize * 0.35
					};
				});
				break;
			}
		}
	}
		
	//hace que la ficha seleccionada siga al puntero del mouse mientras la estás arrastrando por el tablero
    handleMouseMove(e) {
    	if (this.selectedPeg && this.selectedPeg.isDragging) {
    	    const coords = this.getCanvasCoords(e);

		    this.selectedPeg.x = coords.x;
		    this.selectedPeg.y = coords.y;
		}
	}
	//se ejecuta cuando soltas el botón del mouse y decide si el movimiento es válido o no
	handleMouseUp(e) {
	    if (!this.selectedPeg) return;

			const peg = this.selectedPeg;
			const coords = this.getCanvasCoords(e);
			let targetMove = null;

			//busca si el mouse fue soltado cerca de alguna posición de destino válida
			for (let i = 0; i < this.currentValidMoves.length; i++) {
				let move = this.currentValidMoves[i];
				const pos = this.getPixelCoords(move.toRow, move.toCol); 
				
				const dist = Math.hypot(coords.x - pos.x, coords.y - pos.y); 

				if (dist < this.cellSize * 0.4) {
				    targetMove = move;
				    break;
				}
			}

	    if (targetMove) {
			//reconstruye la secuencia completa de movimientos hasta llegar al destino seleccionado
			const camino = [...targetMove.prevMoves];
		    camino.push(targetMove);

		    for (const move of camino) {
		        this.executeMove(peg, move);
		    }
		    	        
	    } else {
	        peg.resetPosition();
	    }

	    peg.isDragging = false;
	    this.selectedPeg = null;
		this.hints = [];
		this.currentValidMoves = [];

		this.checkGameStatus();
	}
	
	//convierte la posición de una casilla de la matriz del tablero en coordenadas de píxeles del canvas
	getPixelCoords(row, col) {
		return {
		    x: this.offsetX + col * this.cellSize + this.cellSize / 2,
		    y: this.offsetY + row * this.cellSize + this.cellSize / 2
		};
	}
	//realiza el movimiento cuando el jugador soltó la ficha en una posición válida, actualiza el tablero y el arreglo de fichas
	executeMove(peg, move) {
        this.board.grid[peg.row][peg.col] = 0;
        this.board.grid[move.midRow][move.midCol] = 0;
        this.board.grid[move.toRow][move.toCol] = 1;

        //eliminamos del array de fichas la que fue comida
        this.pegs = this.pegs.filter(p => 
            !(p.row === move.midRow && p.col === move.midCol)
        );

        peg.row = move.toRow;
	    peg.col = move.toCol;

	    const pos = this.getPixelCoords(move.toRow, move.toCol);

	    peg.x = pos.x;
	    peg.y = pos.y;
	    peg.originalX = pos.x;
	    peg.originalY = pos.y;
    }
	//comprueba si la partida terminó
	checkGameStatus() {
	   if (this.gameOver || !this.gameStarted) return;

			const totalPegs = this.countTotalPegs();
			const ganoCompletamente = totalPegs === 1 && this.board.grid[3][3] === 1;

			let hasMoves = false;

			for (const peg of this.pegs) {
				if (this.board.getValidMoves(peg.col, peg.row, [], [], this.allowsMultiJump()).length > 0) {
				    hasMoves = true;
				    break;
				}
			}

		if (ganoCompletamente) {
		    this.endGame("¡GANASTE!");
		} else if (this.timeLeft <= 0) {
		    this.endGame("¡SE ACABÓ EL TIEMPO!");
		} else if (!hasMoves) {
		    this.endGame("¡NO HAY MÁS MOVIMIENTOS!");
		}
	}
	//se encarga de marcar el final de la partida
    endGame(message) {
		this.gameOver = true;
		this.endMessage = message;

	}
	//devuelve la cantidad de fichas que hay en el arreglo pegs
    countTotalPegs() {
        return this.pegs.length;
    }
	//cuenta cuántos movimientos posibles existen entre todas las fichas
    countAvailableMoves() {
		let totalMoves = 0;

		for (const peg of this.pegs) {
		    totalMoves += this.board.getValidMoves(peg.col, peg.row, [], [], this.allowsMultiJump()).length;
    	}

	    return totalMoves;
    }
	//actualiza el tiempo, dibuja todos los elementos en el canvas y mantiene el juego funcionando continuamente
	loop(ahora) {
		if (this.gameStarted && !this.gameOver) {
		    if (!this.inicio) {
		        this.inicio = ahora;
		    }

		    const transcurrido = (ahora - this.inicio) / 1000;
		    const tiempoLimite = 300;
		    const restantes = Math.max(0, tiempoLimite - transcurrido);

		    this.timeLeft = Math.ceil(restantes);

		    if (this.timeLeft <= 0) {
		        this.endGame("¡SE ACABÓ EL TIEMPO!");
		    }
		    
		} else if (!this.gameStarted) {
		    this.inicio = null;
		}

		this.view.clear();

		//dibujar elementos del juego
		this.view.drawBoard(this.board.grid, this.offsetX, this.offsetY, this.cellSize);
		this.view.drawPegs(this.pegs, this.selectedPeg, this.spriteImg, this.selectedSpriteIndex); 
		this.view.drawHints(this.hints, ahora);
		
		this.view.drawUI(this.timeLeft, this.gameOver, this.countTotalPegs(), this.endMessage, this.countAvailableMoves());

		// En loop(ahora), al llamar a drawStartScreen:
		if (!this.gameStarted) {
			this.view.drawStartScreen(this.sprites, this.selectingMode, this.selectingPeg, this.selectingBoard);
			requestAnimationFrame((t) => this.loop(t));
			return;
		}

		// Llamada recursiva
		requestAnimationFrame((t) => this.loop(t));
	}
}
