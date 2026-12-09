import {
  MOCK_CONVERSATIONS,
  MOCK_CONVERSATION_SUMMARIES,
  MOCK_POLICY_DOCUMENTS,
} from '@/mock';
import type {
  ConversationSummary,
  ConversationThread,
  PolicyDocument,
} from '@/types';
import { apiClient } from './apiClient';

/**
 * Portal data service boundary.
 * In Phase 1, mock fixtures serve as the fallback source until backend endpoints
 * are wired via VITE_API_BASE_URL. UI components only consume these typed methods.
 */
const USE_REMOTE_API = Boolean(import.meta.env.VITE_API_BASE_URL);

export const portalService = {
  async listConversations(signal?: AbortSignal): Promise<ConversationSummary[]> {
    if (USE_REMOTE_API) {
      return apiClient.get<ConversationSummary[]>('/api/conversations', { signal });
    }
    return MOCK_CONVERSATION_SUMMARIES;
  },

  async getConversationById(
    id: string,
    signal?: AbortSignal,
  ): Promise<ConversationThread | null> {
    if (USE_REMOTE_API) {
      return apiClient.get<ConversationThread>(`/api/conversations/${encodeURIComponent(id)}`, {
        signal,
      });
    }
    return MOCK_CONVERSATIONS.find((thread) => thread.id === id) ?? null;
  },

  async listPolicyDocuments(signal?: AbortSignal): Promise<PolicyDocument[]> {
    if (USE_REMOTE_API) {
      return apiClient.get<PolicyDocument[]>('/api/admin/documents', { signal });
    }
    return MOCK_POLICY_DOCUMENTS;
  },
};

