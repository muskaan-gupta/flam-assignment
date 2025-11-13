import { FrameRenderer } from './frameRenderer.js';
import { StatsDisplay } from './statsDisplay.js';
import { WebSocketClient } from './websocketClient.js';
import { ProcessingMode, AppStatus, ConnectionStatus } from './types.js';
import { getDemoFrame } from './demoData.js';
class OpenCVViewer {
    constructor() {
        this.currentMode = ProcessingMode.RAW;
        this.isPlaying = false;
        this.demoInterval = null;
        this.targetFps = 15;
        this.elements = this.initializeElements();
        this.renderer = new FrameRenderer(this.elements.frameCanvas, this.elements.frameLabel);
        this.stats = new StatsDisplay({
            fps: this.elements.fps,
            resolution: this.elements.resolution,
            processingTime: this.elements.processingTime,
            frameCount: this.elements.frameCount,
            status: this.elements.status,
            connection: this.elements.connection
        });
        this.wsClient = new WebSocketClient(this.elements.wsUrl.value);
        this.setupEventListeners();
        this.setupWebSocket();
        this.initialize();
    }
    initializeElements() {
        return {
            frameCanvas: document.getElementById('frameCanvas'),
            frameLabel: document.getElementById('frameLabel'),
            fps: document.getElementById('fps'),
            resolution: document.getElementById('resolution'),
            processingTime: document.getElementById('processingTime'),
            frameCount: document.getElementById('frameCount'),
            status: document.getElementById('status'),
            connection: document.getElementById('connection'),
            rawBtn: document.getElementById('rawBtn'),
            edgeBtn: document.getElementById('edgeBtn'),
            grayBtn: document.getElementById('grayBtn'),
            playBtn: document.getElementById('playBtn'),
            pauseBtn: document.getElementById('pauseBtn'),
            resetBtn: document.getElementById('resetBtn'),
            wsUrl: document.getElementById('wsUrl'),
            connectBtn: document.getElementById('connectBtn'),
            fpsSlider: document.getElementById('fpsSlider'),
            fpsValue: document.getElementById('fpsValue')
        };
    }
    setupEventListeners() {
        this.elements.rawBtn.addEventListener('click', () => this.switchMode(ProcessingMode.RAW));
        this.elements.edgeBtn.addEventListener('click', () => this.switchMode(ProcessingMode.EDGE));
        this.elements.grayBtn.addEventListener('click', () => this.switchMode(ProcessingMode.GRAY));
        this.elements.playBtn.addEventListener('click', () => this.startDemo());
        this.elements.pauseBtn.addEventListener('click', () => this.pauseDemo());
        this.elements.resetBtn.addEventListener('click', () => this.resetDemo());
        this.elements.connectBtn.addEventListener('click', () => this.toggleConnection());
        this.elements.wsUrl.addEventListener('change', (e) => {
            this.wsClient.updateUrl(e.target.value);
        });
        this.elements.fpsSlider.addEventListener('input', (e) => {
            const fps = parseInt(e.target.value);
            this.targetFps = fps;
            this.elements.fpsValue.textContent = fps.toString();
            if (this.isPlaying) {
                this.stopDemo();
                this.startDemo();
            }
        });
    }
    setupWebSocket() {
        this.wsClient.onStatusChange((status) => {
            this.stats.updateConnectionStatus(status);
            if (status === ConnectionStatus.CONNECTED) {
                this.elements.connectBtn.textContent = 'Disconnect';
            }
            else {
                this.elements.connectBtn.textContent = 'Connect';
            }
        });
        this.wsClient.onMessage((message) => {
            if (message.type === 'frame' && typeof message.payload === 'object') {
                const frameData = message.payload;
                this.renderFrame(frameData.imageData, frameData.processingTime || 0);
            }
        });
    }
    initialize() {
        console.log('OpenCV Viewer initialized');
        this.stats.updateStatus(AppStatus.IDLE);
        this.renderFrame(getDemoFrame(this.currentMode), 0);
    }
    switchMode(mode) {
        this.currentMode = mode;
        this.elements.rawBtn.classList.remove('active');
        this.elements.edgeBtn.classList.remove('active');
        this.elements.grayBtn.classList.remove('active');
        switch (mode) {
            case ProcessingMode.RAW:
                this.elements.rawBtn.classList.add('active');
                break;
            case ProcessingMode.EDGE:
                this.elements.edgeBtn.classList.add('active');
                break;
            case ProcessingMode.GRAY:
                this.elements.grayBtn.classList.add('active');
                break;
        }
        this.renderFrame(getDemoFrame(mode), Math.random() * 20 + 10);
    }
    async renderFrame(imageData, processingTime) {
        const startTime = Date.now();
        await this.renderer.renderBase64(imageData, this.currentMode);
        const renderTime = Date.now() - startTime;
        this.stats.recordFrame(Math.round(processingTime + renderTime));
    }
    startDemo() {
        if (this.isPlaying)
            return;
        this.isPlaying = true;
        this.stats.updateStatus(AppStatus.ACTIVE);
        this.elements.playBtn.disabled = true;
        this.elements.pauseBtn.disabled = false;
        const interval = 1000 / this.targetFps;
        this.demoInterval = window.setInterval(() => {
            const processingTime = Math.random() * 20 + 10;
            this.renderFrame(getDemoFrame(this.currentMode), processingTime);
        }, interval);
    }
    pauseDemo() {
        this.stopDemo();
        this.stats.updateStatus(AppStatus.PAUSED);
        this.elements.playBtn.disabled = false;
        this.elements.pauseBtn.disabled = true;
    }
    stopDemo() {
        if (this.demoInterval !== null) {
            clearInterval(this.demoInterval);
            this.demoInterval = null;
        }
        this.isPlaying = false;
    }
    resetDemo() {
        this.stopDemo();
        this.stats.reset();
        this.stats.updateStatus(AppStatus.IDLE);
        this.elements.playBtn.disabled = false;
        this.elements.pauseBtn.disabled = true;
        this.renderer.clear();
    }
    toggleConnection() {
        if (this.wsClient.isConnected()) {
            this.wsClient.disconnect();
        }
        else {
            this.wsClient.connect();
        }
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new OpenCVViewer();
    });
}
else {
    new OpenCVViewer();
}
//# sourceMappingURL=app.js.map