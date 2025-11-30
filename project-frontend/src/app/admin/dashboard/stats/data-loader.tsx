import API from '@/services/api/handler/api';
import { CounterLogResponseDTO } from '@/models/dto/log.dto';

export async function fetchCounterLogs(names: string[]): Promise<Record<string, number>> {
  const results: Record<string, number> = {};
  
  await Promise.all(
    names.map(async (name) => {
      try {
        const response = await API.get<CounterLogResponseDTO>(`/counter-log/getByName/${name}`);
        results[name] = response.data?.log[0]?.logValue || 0;
      } catch {
        results[name] = 0;
      }
    })
  );
  
  return results;
}

