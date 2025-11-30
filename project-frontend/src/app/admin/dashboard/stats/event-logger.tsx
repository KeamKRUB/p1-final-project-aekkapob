import API from '@/services/api/handler/api';
import { 
  CounterLogCreateDTO, 
  CounterLogEditDTO, 
  CounterLogEditResponseDTO,
  CounterLogResponseDTO 
} from '@/models/dto/log.dto';

export async function updateCounterLog(logName: string, newValue: number): Promise<CounterLogEditResponseDTO> {
  try {
    const response = await API.get<CounterLogResponseDTO>(`/counter-log/getByName/${logName}`);
    
    if (response.data?.log && response.data.log.length > 0) {
      const existingLog = response.data.log[0];
      const editDTO: CounterLogEditDTO = {
        logId: existingLog.logId,
        logName: existingLog.logName,
        logValue: newValue
      };
      
      const updateResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/update', editDTO);
      return updateResponse.data || { success: false, status: 'error' };
    } else {
      const createDTO: CounterLogCreateDTO = {
        logName: logName,
        logValue: newValue
      };
      
      const createResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/create', createDTO);
      return createResponse.data || { success: false, status: 'error' };
    }
  } catch (_error) {
    const createDTO: CounterLogCreateDTO = {
      logName: logName,
      logValue: newValue
    };
    
    const createResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/create', createDTO);
    return createResponse.data || { success: false, status: 'error' };
  }
}

export async function incrementCounterLog(logName: string, incrementBy: number = 1): Promise<CounterLogEditResponseDTO> {
  try {
    const response = await API.get<CounterLogResponseDTO>(`/counter-log/getByName/${logName}`);
    console.log(response);

    if (response.data?.log && response.data.log.length > 0) {
      const existingLog = response.data.log[0];
      const newValue = existingLog.logValue + incrementBy;
      
      const editDTO: CounterLogEditDTO = {
        logId: existingLog.logId,
        logName: existingLog.logName,
        logValue: newValue
      };
      
      const updateResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/update', editDTO);
      return updateResponse.data || { success: false, status: 'error' };
    } else {
      const createDTO: CounterLogCreateDTO = {
        logName: logName,
        logValue: incrementBy
      };
      
      const createResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/create', createDTO);
      return createResponse.data || { success: false, status: 'error' };
    }
  } catch (_error) {
    const createDTO: CounterLogCreateDTO = {
      logName: logName,
      logValue: incrementBy
    };
    
    const createResponse = await API.post<CounterLogEditResponseDTO>('/counter-log/create', createDTO);
    return createResponse.data || { success: false, status: 'error' };
  }
}

export async function updateVisitoryCount(): Promise<CounterLogEditResponseDTO> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const logName = `visitor_${month}_${year}`;
  
  return incrementCounterLog(logName, 1);
}
export async function updateHouseView(): Promise<CounterLogEditResponseDTO> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const logName = `house_view_${month}_${year}`;
  
  return incrementCounterLog(logName, 1);
}
export async function updateFullscreenBannerClick(): Promise<CounterLogEditResponseDTO> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const logName = `banner_fullscreen_click_${month}_${year}`;
  
  return incrementCounterLog(logName, 1);
}

export async function updateSlideBannerClick(): Promise<CounterLogEditResponseDTO> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const logName = `banner_slide_click_${month}_${year}`;
  
  return incrementCounterLog(logName, 1);
}

export async function updatePopupBannerClick(): Promise<CounterLogEditResponseDTO> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const logName = `banner_popup_click_${month}_${year}`;
  
  return incrementCounterLog(logName, 1);
}