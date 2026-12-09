import {
  MOCK_STUDENT_ACTIVITY,
  MOCK_STUDENT_USER,
  MOCK_SUGGESTED_PROMPTS,
} from '@/mock';
import type {
  AcademicActivityItem,
  SuggestedPolicyPrompt,
  UserProfile,
} from '@/types';
import { apiClient } from './apiClient';

const USE_REMOTE_API = Boolean(import.meta.env.VITE_API_BASE_URL);

export const studentService = {
  async getProfile(signal?: AbortSignal): Promise<UserProfile> {
    if (USE_REMOTE_API) {
      return apiClient.get<UserProfile>('/api/v1/students/me', { signal });
    }
    return MOCK_STUDENT_USER;
  },

  async getAcademicActivity(
    _signal?: AbortSignal,
  ): Promise<AcademicActivityItem[]> {
    return MOCK_STUDENT_ACTIVITY;
  },

  getSuggestedPrompts(): SuggestedPolicyPrompt[] {
    return MOCK_SUGGESTED_PROMPTS;
  },
};

