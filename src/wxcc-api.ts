/**
 * WxCC Configuration API Service
 *
 * All API calls go through authService.apiFetch which handles
 * the Bearer token from the Desktop SDK.
 */
import { authService } from "./auth-service.js";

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

export const wxccApi = {
  // --- Global Variables ---

  async listGlobalVariables(orgId: string): Promise<GlobalVariable[]> {
    return authService.apiFetch<GlobalVariable[]>(
      `/organization/${orgId}/global-variable`
    );
  },

  async getGlobalVariable(
    orgId: string,
    id: string
  ): Promise<GlobalVariable> {
    return authService.apiFetch<GlobalVariable>(
      `/organization/${orgId}/global-variable/${id}`
    );
  },

  async createGlobalVariable(
    orgId: string,
    variable: {
      name: string;
      variableType: string;
      defaultValue: string;
      description?: string;
      reportable?: boolean;
    }
  ): Promise<GlobalVariable> {
    return authService.apiFetch<GlobalVariable>(
      `/organization/${orgId}/global-variable`,
      {
        method: "POST",
        body: JSON.stringify(variable),
      }
    );
  },

  async updateGlobalVariable(
    orgId: string,
    id: string,
    value: string
  ): Promise<GlobalVariable> {
    return authService.apiFetch<GlobalVariable>(
      `/organization/${orgId}/global-variable/${id}`,
      {
        method: "PUT",
        body: JSON.stringify({ defaultValue: value }),
      }
    );
  },

  // --- Queues ---

  async listQueues(orgId: string): Promise<WxCCQueue[]> {
    return authService.apiFetch<WxCCQueue[]>(
      `/organization/${orgId}/queue`
    );
  },

  // --- Business Hours ---

  async listBusinessHours(orgId: string): Promise<BusinessHours[]> {
    return authService.apiFetch<BusinessHours[]>(
      `/organization/${orgId}/business-hours`
    );
  },

  // --- Queue Stats (GraphQL Search API) ---

  async getQueueStats(
    queueIds: string[]
  ): Promise<any> {
    const query = `{
      task(
        from: ${Date.now() - 86400000}
        to: ${Date.now()}
        filter: {
          queueId: { equals: [${queueIds.map((id) => `"${id}"`).join(",")}] }
        }
      ) {
        tasks { queueId status totalDuration queueDuration connectedDuration }
        aggregations { queueId { value count } }
      }
    }`;

    return authService.apiFetch<any>("/search", {
      method: "POST",
      body: JSON.stringify({ query }),
    });
  },
};
