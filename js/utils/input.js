export class InputHandler {
    constructor(canvas) {
        this.canvas = canvas;
        this.keysDown = new Set();
        this.keysPressed = new Set();

        this.mouse = {
            x: 0,
            y: 0,
            isDown: false,
            wasClicked: false,
            button: -1,
        };

        this._bindEvents();
    }

    _bindEvents() {
        window.addEventListener('keydown', (e) => {
            if (!this.keysDown.has(e.code)) {
                this.keysPressed.add(e.code);
            }
            this.keysDown.add(e.code);
        });

        window.addEventListener('keyup', (e) => {
            this.keysDown.delete(e.code);
        });

        window.addEventListener('blur', () => {
            this.keysDown.clear();
            this.keysPressed.clear();
            this.mouse.isDown = false;
            this.mouse.wasClicked = false;
        });

        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.canvas.width / rect.width;
            const scaleY = this.canvas.height / rect.height;
            this.mouse.x = (e.clientX - rect.left) * scaleX;
            this.mouse.y = (e.clientY - rect.top) * scaleY;
        });

        this.canvas.addEventListener('mousedown', (e) => {
            this.mouse.isDown = true;
            this.mouse.wasClicked = true;
            this.mouse.button = e.button;
        });

        window.addEventListener('mouseup', () => {
            this.mouse.isDown = false;
            this.mouse.button = -1;
        });
    }

    isKeyDown(code) {
        return this.keysDown.has(code);
    }

    wasKeyPressed(code) {
        return this.keysPressed.has(code);
    }

    endFrame() {
        this.keysPressed.clear();
        this.mouse.wasClicked = false;
    }
}
