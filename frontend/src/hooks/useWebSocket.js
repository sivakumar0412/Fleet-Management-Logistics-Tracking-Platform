import { useEffect, useState } from 'react';
import { wsService } from '../services/websocketService';

export const useWebSocket = () => {
  const [telemetry, setTelemetry] = useState(null);

  useEffect(() => {
    wsService.connect();
    const unsubscribe = wsService.subscribe((data) => {
      if (data.type === 'TELEMETRY_UPDATE') {
        setTelemetry(data.vehicles);
      }
    });
    return () => unsubscribe();
  }, []);

  return { telemetry };
};
