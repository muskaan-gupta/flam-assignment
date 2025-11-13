import { ConnectionStatus } from './types.js';
export class WebSocketClient {
    constructor(url) {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.MAX_RECONNECT_ATTEMPTS = 5;
        this.RECONNECT_DELAY = 3000;
        this.reconnectTimer = null;
        this.messageHandlers = [];
        this.statusHandlers = [];
        this.url = url;
    }
    connect() {
        if (this.ws?.readyState === WebSocket.OPEN) {
            console.log('Already connected');
            return;
        }
        this.updateStatus(ConnectionStatus.CONNECTING);
        try {
            this.ws = new WebSocket(this.url);
            this.setupEventHandlers();
        }
        catch (error) {
            console.error('Failed to create WebSocket:', error);
            this.updateStatus(ConnectionStatus.ERROR);
            this.scheduleReconnect();
        }
    }
    disconnect() {
        this.cancelReconnect();
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
        this.reconnectAttempts = 0;
        this.updateStatus(ConnectionStatus.DISCONNECTED);
    }
    send(message) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(message));
        }
        else {
            console.warn('WebSocket not connected. Message not sent.');
        }
    }
    onMessage(handler) {
        this.messageHandlers.push(handler);
    }
    onStatusChange(handler) {
        this.statusHandlers.push(handler);
    }
    updateUrl(url) {
        const wasConnected = this.isConnected();
        if (wasConnected) {
            this.disconnect();
        }
        this.url = url;
        if (wasConnected) {
            this.connect();
        }
    }
    isConnected() {
        return this.ws?.readyState === WebSocket.OPEN;
    }
    setupEventHandlers() {
        if (!this.ws)
            return;
        this.ws.onopen = () => {
            console.log('WebSocket connected');
            this.reconnectAttempts = 0;
            this.updateStatus(ConnectionStatus.CONNECTED);
        };
        this.ws.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                this.handleMessage(message);
            }
            catch (error) {
                console.error('Failed to parse WebSocket message:', error);
            }
        };
        this.ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            this.updateStatus(ConnectionStatus.ERROR);
        };
        this.ws.onclose = () => {
            console.log('WebSocket disconnected');
            this.updateStatus(ConnectionStatus.DISCONNECTED);
            this.scheduleReconnect();
        };
    }
    handleMessage(message) {
        this.messageHandlers.forEach(handler => {
            try {
                handler(message);
            }
            catch (error) {
                console.error('Error in message handler:', error);
            }
        });
    }
    updateStatus(status) {
        this.statusHandlers.forEach(handler => {
            try {
                handler(status);
            }
            catch (error) {
                console.error('Error in status handler:', error);
            }
        });
    }
    scheduleReconnect() {
        if (this.reconnectAttempts >= this.MAX_RECONNECT_ATTEMPTS) {
            console.log('Max reconnection attempts reached');
            return;
        }
        this.cancelReconnect();
        console.log(`Scheduling reconnect attempt ${this.reconnectAttempts + 1}/${this.MAX_RECONNECT_ATTEMPTS}`);
        this.reconnectTimer = window.setTimeout(() => {
            this.reconnectAttempts++;
            this.connect();
        }, this.RECONNECT_DELAY);
    }
    cancelReconnect() {
        if (this.reconnectTimer !== null) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
    }
    getUrl() {
        return this.url;
    }
    getReconnectAttempts() {
        return this.reconnectAttempts;
    }
}
//# sourceMappingURL=websocketClient.js.map