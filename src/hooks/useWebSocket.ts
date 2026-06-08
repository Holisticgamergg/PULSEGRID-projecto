import { useEffect, useRef } from 'react';
import { wsService } from '../services/websocket/websocketService';
import { useConexionStore } from '../store/conexionStore';
import { toWsUrl } from '../utils/url';
import { WSMessage } from '../types';

interface UseWebSocketOptions {
  onConnect?: () => void;
  onMessage?: (msg: WSMessage) => void;
}

export function useWebSocket({
  onConnect,
  onMessage,
}: UseWebSocketOptions = {}) {
  const { serverUrl, token, setConnected, setConnecting } = useConexionStore();

  // Use refs so callbacks don't recreate the effect when they change
  const onConnectRef = useRef(onConnect);
  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onConnectRef.current = onConnect;
    onMessageRef.current = onMessage;
  });

  useEffect(() => {
    if (!serverUrl) return;

    setConnecting(true);

    const unsubStatus = wsService.onStatus((connected) => {
      setConnected(connected);
      if (connected) {
        onConnectRef.current?.();
      }
    });

    const unsubMessage = wsService.onMessage((msg) => {
      onMessageRef.current?.(msg);
    });

    wsService.connect(toWsUrl(serverUrl, token));

    return () => {
      unsubStatus();
      unsubMessage();
      wsService.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverUrl, token]);

  return {
    sendMessage: (msg: Omit<WSMessage, 'timestamp'>) => wsService.send(msg),
  };
}
