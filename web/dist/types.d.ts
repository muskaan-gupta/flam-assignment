export declare enum ProcessingMode {
    RAW = "raw",
    EDGE = "edge",
    GRAY = "gray"
}
export declare enum ConnectionStatus {
    CONNECTED = "connected",
    DISCONNECTED = "disconnected",
    CONNECTING = "connecting",
    ERROR = "error"
}
export declare enum AppStatus {
    IDLE = "idle",
    ACTIVE = "active",
    PAUSED = "paused",
    ERROR = "error"
}
export interface FrameData {
    imageData: string;
    width: number;
    height: number;
    mode: ProcessingMode;
    timestamp: number;
    processingTime: number;
}
export interface ProcessingStats {
    fps: number;
    resolution: string;
    processingTime: number;
    frameCount: number;
    status: AppStatus;
    connectionStatus: ConnectionStatus;
}
export interface ViewerConfig {
    targetFps: number;
    wsUrl: string;
    defaultMode: ProcessingMode;
    autoStart: boolean;
    canvasWidth: number;
    canvasHeight: number;
}
export interface WebSocketMessage {
    type: 'frame' | 'stats' | 'config' | 'error';
    payload: FrameData | ProcessingStats | ViewerConfig | string;
    timestamp: number;
}
export interface DOMElements {
    frameCanvas: HTMLCanvasElement;
    frameLabel: HTMLElement;
    fps: HTMLElement;
    resolution: HTMLElement;
    processingTime: HTMLElement;
    frameCount: HTMLElement;
    status: HTMLElement;
    connection: HTMLElement;
    rawBtn: HTMLButtonElement;
    edgeBtn: HTMLButtonElement;
    grayBtn: HTMLButtonElement;
    playBtn: HTMLButtonElement;
    pauseBtn: HTMLButtonElement;
    resetBtn: HTMLButtonElement;
    wsUrl: HTMLInputElement;
    connectBtn: HTMLButtonElement;
    fpsSlider: HTMLInputElement;
    fpsValue: HTMLElement;
}
export interface DemoFrames {
    raw: string;
    edge: string;
    gray: string;
}
//# sourceMappingURL=types.d.ts.map