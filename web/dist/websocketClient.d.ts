import { WebSocketMessage, ConnectionStatus } from './types.js';
type MessageHandler = (message: WebSocketMessage) => void;
type StatusHandler = (status: ConnectionStatus) => void;
export declare class WebSocketClient {
    private ws;
    private url;
    private reconnectAttempts;
    private readonly MAX_RECONNECT_ATTEMPTS;
    private readonly RECONNECT_DELAY;
    private reconnectTimer;
    private messageHandlers;
    private statusHandlers;
    constructor(url: string);
    connect(): void;
    disconnect(): void;
    send(message: WebSocketMessage): void;
    onMessage(handler: MessageHandler): void;
    onStatusChange(handler: StatusHandler): void;
    updateUrl(url: string): void;
    isConnected(): boolean;
    private setupEventHandlers;
    private handleMessage;
    private updateStatus;
    private scheduleReconnect;
    private cancelReconnect;
    getUrl(): string;
    getReconnectAttempts(): number;
}
export {};
//# sourceMappingURL=websocketClient.d.ts.map