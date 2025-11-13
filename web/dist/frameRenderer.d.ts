import { FrameData, ProcessingMode } from './types.js';
export declare class FrameRenderer {
    private canvas;
    private ctx;
    private frameLabel;
    private currentMode;
    constructor(canvas: HTMLCanvasElement, frameLabel: HTMLElement);
    private initCanvas;
    renderFrame(frameData: FrameData): Promise<void>;
    renderBase64(base64Data: string, mode?: ProcessingMode): Promise<void>;
    private loadImage;
    private drawImage;
    private updateLabel;
    private renderError;
    clear(): void;
    getCurrentMode(): ProcessingMode;
    resize(width: number, height: number): void;
}
//# sourceMappingURL=frameRenderer.d.ts.map