export var ProcessingMode;
(function (ProcessingMode) {
    ProcessingMode["RAW"] = "raw";
    ProcessingMode["EDGE"] = "edge";
    ProcessingMode["GRAY"] = "gray";
})(ProcessingMode || (ProcessingMode = {}));
export var ConnectionStatus;
(function (ConnectionStatus) {
    ConnectionStatus["CONNECTED"] = "connected";
    ConnectionStatus["DISCONNECTED"] = "disconnected";
    ConnectionStatus["CONNECTING"] = "connecting";
    ConnectionStatus["ERROR"] = "error";
})(ConnectionStatus || (ConnectionStatus = {}));
export var AppStatus;
(function (AppStatus) {
    AppStatus["IDLE"] = "idle";
    AppStatus["ACTIVE"] = "active";
    AppStatus["PAUSED"] = "paused";
    AppStatus["ERROR"] = "error";
})(AppStatus || (AppStatus = {}));
//# sourceMappingURL=types.js.map