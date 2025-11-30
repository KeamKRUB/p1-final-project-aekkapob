export interface CounterLog {
    logId: string;
    logName: string;
    logValue: number;
}
export interface CounterLogResponseDTO {
    log: CounterLog[];
    success: boolean;
    status: string;
}

export interface CounterLogCreateDTO{
    logName: string;
    logValue: number;
}

export interface CounterLogEditDTO{
    logId: string;
    logName: string;
    logValue: number;
}

export interface CounterLogEditResponseDTO{
    success: boolean;
    status: string;
}
