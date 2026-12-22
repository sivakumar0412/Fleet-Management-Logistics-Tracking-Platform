class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = [];
  }

  connect(url = 'ws://localhost:8000/ws/telemetry') {
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
      return;
    }

    try {
      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
        console.log('⚡ FleetFlow WebSocket Connected');
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.listeners.forEach((callback) => callback(data));
        } catch (e) {
          console.error('Failed to parse WebSocket message', e);
        }
      };

      this.socket.onclose = () => {
        console.log('WebSocket Disconnected. Reconnecting in 3s...');
        setTimeout(() => this.connect(url), 3000);
      };

      this.socket.onerror = (err) => {
        console.warn('WebSocket error', err);
      };
    } catch (err) {
      console.warn('WebSocket connection failed:', err);
    }
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }
}

export const wsService = new WebSocketService();
