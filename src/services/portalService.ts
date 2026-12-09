import { chatService } from './chatService';
import { documentService } from './documentService';

export const portalService = {
  listConversations: chatService.listConversations,
  getConversationById: chatService.getConversationById,
  listPolicyDocuments: documentService.listDocuments,
};
