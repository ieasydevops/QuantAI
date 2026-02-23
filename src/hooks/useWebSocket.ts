import { useState, useEffect, useRef, useCallback } from 'react';

interface UseWebSocketProps {
  url: string;
  onMessage?: (event: MessageEvent) => void;
  onOpen?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  reconnectInterval?: number;
  reconnectAttempts?: number;
}

interface UseWebSocketReturn {
  socket: WebSocket | null;
  isConnected: boolean;
  sendMessage: (message: string) => void;
  reconnect: () => void;
  disconnect: () => void;
}

export const useWebSocket = ({
  url,
  onMessage,
  onOpen,
  onClose,
  onError,
  reconnectInterval = 3000,
  reconnectAttempts = 5,
}: UseWebSocketProps): UseWebSocketReturn => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [reconnectCount, setReconnectCount] = useState(0);
  
  // 使用ref来存储回调函数，避免循环依赖
  const callbacksRef = useRef({
    onMessage,
    onOpen,
    onClose,
    onError,
  });
  
  // 使用ref来存储reconnect函数，避免循环依赖
  const reconnectRef = useRef<() => void>();
  
  // 使用ref来存储重连状态，避免无限循环
  const isReconnectingRef = useRef(false);

  // 更新回调函数
  useEffect(() => {
    callbacksRef.current = {
      onMessage,
      onOpen,
      onClose,
      onError,
    };
  }, [onMessage, onOpen, onClose, onError]);

  const disconnect = useCallback(() => {
    if (socket) {
      socket.close();
      setSocket(null);
      setIsConnected(false);
    }
  }, [socket]);

  const sendMessage = useCallback((message: string) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
    }
  }, [socket]);

  // 初始化WebSocket连接
  const initializeSocket = useCallback(() => {
    try {
      const newSocket = new WebSocket(url);

      newSocket.onopen = (event) => {
        setIsConnected(true);
        setReconnectCount(0);
        if (callbacksRef.current.onOpen) {
          callbacksRef.current.onOpen(event);
        }
      };

      newSocket.onmessage = (event) => {
        if (callbacksRef.current.onMessage) {
          callbacksRef.current.onMessage(event);
        }
      };

      newSocket.onclose = (event) => {
        setIsConnected(false);
        if (callbacksRef.current.onClose) {
          callbacksRef.current.onClose(event);
        }
        // 只有当reconnectRef.current存在时才调用
        if (reconnectRef.current) {
          reconnectRef.current();
        }
      };

      newSocket.onerror = (event) => {
        if (callbacksRef.current.onError) {
          callbacksRef.current.onError(event);
        }
      };

      setSocket(newSocket);
    } catch (error) {
      console.error('WebSocket initialization error:', error);
      // 只有当reconnectRef.current存在时才调用
      if (reconnectRef.current) {
        reconnectRef.current();
      }
    }
  }, [url]);

  // 重新连接函数
  const reconnect = useCallback(() => {
    // 防止无限循环重连
    if (isReconnectingRef.current) {
      return;
    }
    
    setReconnectCount((prev) => {
      if (prev < reconnectAttempts) {
        isReconnectingRef.current = true;
        setTimeout(() => {
          initializeSocket();
          isReconnectingRef.current = false;
        }, reconnectInterval);
        return prev + 1;
      }
      return prev;
    });
  }, [reconnectAttempts, reconnectInterval, initializeSocket]);

  // 存储reconnect函数到ref中
  useEffect(() => {
    reconnectRef.current = reconnect;
  }, [reconnect]);

  // 初始化连接
  useEffect(() => {
    initializeSocket();

    return () => {
      disconnect();
    };
  }, [initializeSocket, disconnect]);

  return {
    socket,
    isConnected,
    sendMessage,
    reconnect,
    disconnect,
  };
};

// 导出默认的WebSocket钩子，使用默认配置
export default function useDefaultWebSocket() {
  return useWebSocket({
    url: 'ws://localhost:8080/ws', // 这里应该根据实际的后端WebSocket地址进行配置
    onOpen: () => {
      console.log('WebSocket connected');
    },
    onClose: () => {
      console.log('WebSocket disconnected');
    },
    onError: (error) => {
      console.error('WebSocket error:', error);
    },
  });
}
