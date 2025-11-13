import { ProcessingMode } from './types.js';
export class FrameRenderer {
    constructor(canvas, frameLabel) {
        this.currentMode = ProcessingMode.RAW;
        this.canvas = canvas;
        this.frameLabel = frameLabel;
        const context = canvas.getContext('2d');
        if (!context) {
            throw new Error('Failed to get 2D context from canvas');
        }
        this.ctx = context;
        this.initCanvas();
    }
    initCanvas() {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#00d4ff';
        this.ctx.font = '24px "Segoe UI"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('📷 Waiting for frames...', this.canvas.width / 2, this.canvas.height / 2);
    }
    async renderFrame(frameData) {
        try {
            const image = await this.loadImage(frameData.imageData);
            this.drawImage(image);
            this.updateLabel(frameData.mode);
            this.currentMode = frameData.mode;
        }
        catch (error) {
            console.error('Error rendering frame:', error);
            this.renderError('Failed to render frame');
        }
    }
    async renderBase64(base64Data, mode = ProcessingMode.RAW) {
        try {
            const image = await this.loadImage(base64Data);
            this.drawImage(image);
            this.updateLabel(mode);
            this.currentMode = mode;
        }
        catch (error) {
            console.error('Error rendering base64 image:', error);
            this.renderError('Invalid image data');
        }
    }
    loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('Failed to load image'));
            if (!src.startsWith('data:')) {
                img.src = `data:image/png;base64,${src}`;
            }
            else {
                img.src = src;
            }
        });
    }
    drawImage(image) {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        const scale = Math.min(this.canvas.width / image.width, this.canvas.height / image.height);
        const x = (this.canvas.width - image.width * scale) / 2;
        const y = (this.canvas.height - image.height * scale) / 2;
        this.ctx.drawImage(image, x, y, image.width * scale, image.height * scale);
    }
    updateLabel(mode) {
        const labels = {
            [ProcessingMode.RAW]: '📷 Raw Feed',
            [ProcessingMode.EDGE]: '🔲 Edge Detection',
            [ProcessingMode.GRAY]: '⬜ Grayscale'
        };
        this.frameLabel.textContent = labels[mode];
    }
    renderError(message) {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = '#ff4466';
        this.ctx.font = '20px "Segoe UI"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(`❌ ${message}`, this.canvas.width / 2, this.canvas.height / 2);
    }
    clear() {
        this.initCanvas();
    }
    getCurrentMode() {
        return this.currentMode;
    }
    resize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
        this.clear();
    }
}
//# sourceMappingURL=frameRenderer.js.map