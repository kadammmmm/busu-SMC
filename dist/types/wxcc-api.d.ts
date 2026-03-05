export interface GlobalVariable {
    id: string;
    name: string;
    description?: string;
    variableType: "BOOLEAN" | "STRING" | "INTEGER" | "DECIMAL";
    defaultValue: string;
    reportable: boolean;
    active: boolean;
}
export interface WxCCQueue {
    id: string;
    name: string;
    description?: string;
    channelType: string;
}
export interface BusinessHours {
    id: string;
    name: string;
    description?: string;
    timezone: string;
}
export declare const wxccApi: {
    listGlobalVariables(orgId: string): Promise<GlobalVariable[]>;
    getGlobalVariable(orgId: string, id: string): Promise<GlobalVariable>;
    createGlobalVariable(orgId: string, variable: {
        name: string;
        variableType: string;
        defaultValue: string;
        description?: string;
        reportable?: boolean;
    }): Promise<GlobalVariable>;
    updateGlobalVariable(orgId: string, id: string, value: string): Promise<GlobalVariable>;
    listQueues(orgId: string): Promise<WxCCQueue[]>;
    listBusinessHours(orgId: string): Promise<BusinessHours[]>;
    getQueueStats(queueIds: string[]): Promise<any>;
};
