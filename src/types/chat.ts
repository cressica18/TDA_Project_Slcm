export type EvidenceStatus =
  | 'answered'
  | 'insufficient_evidence'
  | 'conflicting_evidence';

export interface SourceCitation {
  id: string;
  documentId: string;
  documentCode: string;
  documentTitle: string;
  sectionRef: string;
  excerpt: string;
  effectiveTerm: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  evidenceStatus?: EvidenceStatus;
  citations?: SourceCitation[];
}

export interface ConversationSummary {
  id: string;
  title: string;
  topic: string;
  updatedAt: string;
  messageCount: number;
  lastEvidenceStatus: EvidenceStatus;
  preview: string;
}

export interface ConversationThread extends ConversationSummary {
  messages: ChatMessage[];
}

