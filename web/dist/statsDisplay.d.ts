import { ProcessingStats, AppStatus, ConnectionStatus } from './types.js';
export declare class StatsDisplay {
    private elements;
    private stats;
    private frameTimestamps;
    private readonly FPS_SAMPLE_SIZE;
    constructor(elements: {
        fps: HTMLElement;
        resolution: HTMLElement;
        processingTime: HTMLElement;
        frameCount: HTMLElement;
        status: HTMLElement;
        connection: HTMLElement;
    });
    private initDisplay;
    updateStats(stats: Partial<ProcessingStats>): void;
    recordFrame(processingTime: number): void;
    updateResolution(width: number, height: number): void;
    updateStatus(status: AppStatus): void;
    updateConnectionStatus(status: ConnectionStatus): void;
    reset(): void;
    private updateDisplay;
    private updateStatusElement;
    private updateConnectionElement;
    getStats(): ProcessingStats;
    getFPS(): number;
    getFrameCount(): number;
}
//# sourceMappingURL=statsDisplay.d.ts.map