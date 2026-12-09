import { MOCK_POLICY_DOCUMENTS } from '@/mock';
import type { PolicyDocument } from '@/types';
import { apiClient } from './apiClient';
import { chatService } from './chatService';

const USE_REMOTE_API = Boolean(import.meta.env.VITE_API_BASE_URL);

export const portalService = {
  listConversations: chatService.listConversations,
  getConversationById: chatService.getConversationById,

  async listPolicyDocuments(signal?: AbortSignal): Promise<PolicyDocument[]> {
    if (USE_REMOTE_API) {
      return apiClient.get<PolicyDocument[]>('/api/v1/admin/documents', {
        signal,
      });
    }
    return MOCK_POLICY_DOCUMENTS;
  },
};
