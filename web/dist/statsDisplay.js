import { AppStatus, ConnectionStatus } from './types.js';
export class StatsDisplay {
    constructor(elements) {
        this.frameTimestamps = [];
        this.FPS_SAMPLE_SIZE = 10;
        this.elements = elements;
        this.stats = {
            fps: 0,
            resolution: '640x480',
            processingTime: 0,
            frameCount: 0,
            status: AppStatus.IDLE,
            connectionStatus: ConnectionStatus.DISCONNECTED
        };
        this.initDisplay();
    }
    initDisplay() {
        this.updateDisplay();
    }
    updateStats(stats) {
        this.stats = { ...this.stats, ...stats };
        this.updateDisplay();
    }
    recordFrame(processingTime) {
        const now = Date.now();
        this.frameTimestamps.push(now);
        if (this.frameTimestamps.length > this.FPS_SAMPLE_SIZE) {
            this.frameTimestamps.shift();
        }
        if (this.frameTimestamps.length >= 2) {
            const timeSpan = now - this.frameTimestamps[0];
            const fps = ((this.frameTimestamps.length - 1) / timeSpan) * 1000;
            this.stats.fps = Math.round(fps * 10) / 10;
        }
        this.stats.processingTime = processingTime;
        this.stats.frameCount++;
        this.updateDisplay();
    }
    updateResolution(width, height) {
        this.stats.resolution = `${width}x${height}`;
        this.updateDisplay();
    }
    updateStatus(status) {
        this.stats.status = status;
        this.updateStatusElement();
    }
    updateConnectionStatus(status) {
        this.stats.connectionStatus = status;
        this.updateConnectionElement();
    }
    reset() {
        this.frameTimestamps = [];
        this.stats = {
            fps: 0,
            resolution: this.stats.resolution,
            processingTime: 0,
            frameCount: 0,
            status: AppStatus.IDLE,
            connectionStatus: this.stats.connectionStatus
        };
        this.updateDisplay();
    }
    updateDisplay() {
        this.elements.fps.textContent = this.stats.fps.toFixed(1);
        this.elements.resolution.textContent = this.stats.resolution;
        this.elements.processingTime.textContent = `${this.stats.processingTime} ms`;
        this.elements.frameCount.textContent = this.stats.frameCount.toString();
        this.updateStatusElement();
        this.updateConnectionElement();
    }
    updateStatusElement() {
        const statusMap = {
            [AppStatus.IDLE]: { text: 'Idle', class: 'status-idle' },
            [AppStatus.ACTIVE]: { text: 'Active', class: 'status-active' },
            [AppStatus.PAUSED]: { text: 'Paused', class: 'status-idle' },
            [AppStatus.ERROR]: { text: 'Error', class: 'status-disconnected' }
        };
        const status = statusMap[this.stats.status];
        this.elements.status.textContent = status.text;
        this.elements.status.classList.remove('status-idle', 'status-active', 'status-disconnected');
        this.elements.status.classList.add(status.class);
    }
    updateConnectionElement() {
        const connectionMap = {
            [ConnectionStatus.CONNECTED]: { text: 'Connected', class: 'status-connected' },
            [ConnectionStatus.DISCONNECTED]: { text: 'Disconnected', class: 'status-disconnected' },
            [ConnectionStatus.CONNECTING]: { text: 'Connecting...', class: 'status-idle' },
            [ConnectionStatus.ERROR]: { text: 'Error', class: 'status-disconnected' }
        };
        const connection = connectionMap[this.stats.connectionStatus];
        this.elements.connection.textContent = connection.text;
        this.elements.connection.classList.remove('status-connected', 'status-disconnected', 'status-idle');
        this.elements.connection.classList.add(connection.class);
        if (this.stats.connectionStatus === ConnectionStatus.CONNECTING) {
            this.elements.connection.classList.add('pulsing');
        }
        else {
            this.elements.connection.classList.remove('pulsing');
        }
    }
    getStats() {
        return { ...this.stats };
    }
    getFPS() {
        return this.stats.fps;
    }
    getFrameCount() {
        return this.stats.frameCount;
    }
}
//# sourceMappingURL=statsDisplay.js.map