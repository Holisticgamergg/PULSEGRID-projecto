import { WS_MAX_RETRIES, WS_RECONNECT_DELAYS } from '../../constants';
import { WSMessage } from '../../types';

type MessageHandler = (message: WSMessage) => void;
type StatusHandler = (connected: boolean) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private wsUrl = '';
  private retryCount = 0;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private intentionalClose = false;
  private readonly messageHandlers = new Set<MessageHandler>();
  private readonly statusHandlers = new Set<StatusHandler>();

  connect(wsUrl: string): void {
    this.wsUrl = wsUrl;
    this.intentionalClose = false;
    this.retryCount = 0;
    this.clearRetryTimer();
    this.openSocket();
  }

  private openSocket(): void {
    if (this.ws) {
      this.ws.onopen = null;
      this.ws.onclose = null;
      this.ws.onmessage = null;
      this.ws.onerror = null;
      if (
        this.ws.readyState === WebSocket.OPEN ||
        this.ws.readyState === WebSocket.CONNECTING
      ) {
        this.ws.close();
      }
    }

    this.ws = new WebSocket(this.wsUrl);

    this.ws.onopen = () => {
      this.retryCount = 0;
      this.notifyStatus(true);
    };

    this.ws.onclose = () => {
      this.notifyStatus(false);
      if (!this.intentionalClose) {
        this.scheduleRetry();
      }
    };

    this.ws.onmessage = (event: MessageEvent) => {
      try {
        const msg: WSMessage = JSON.parse(event.data as string);
        this.messageHandlers.forEach((h) => h(msg));
      } catch {
        // malformed message — ignore
      }
    };

    // onerror is always followed by onclose which handles reconnection
    this.ws.onerror = () => {};
  }

  private scheduleRetry(): void {
    if (this.retryCount >= WS_MAX_RETRIES) return;
    const delay = WS_RECONNECT_DELAYS[this.retryCount];
    this.retryCount++;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      this.openSocket();
    }, delay);
  }

  private clearRetryTimer(): void {
    if (this.retryTimer !== null) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  }

  private notifyStatus(connected: boolean): void {
    this.statusHandlers.forEach((h) => h(connected));
  }

  send(message: Omit<WSMessage, 'timestamp'>): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    const full: WSMessage = {
      ...message,
      timestamp: new Date().toISOString(),
    };
    this.ws.send(JSON.stringify(full));
    return true;
  }

  disconnect(): void {
    this.intentionalClose = true;
    this.clearRetryTimer();
    if (this.ws) {
      this.ws.onopen = null;
      this.ws.onclose = null;
      this.ws.onmessage = null;
      this.ws.onerror = null;
      this.ws.close();
      this.ws = null;
    }
    this.notifyStatus(false);
  }

  onMessage(handler: MessageHandler): () => void {
    this.messageHandlers.add(handler);
    return () => this.messageHandlers.delete(handler);
  }

  onStatus(handler: StatusHandler): () => void {
    this.statusHandlers.add(handler);
    return () => this.statusHandlers.delete(handler);
  }

  get isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}

export const wsService = new WebSocketService();

