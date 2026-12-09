import type { ConversationSummary, ConversationThread } from '@/types';

export const MOCK_CONVERSATIONS: ConversationThread[] = [
  {
    id: 'conv-attendance-medical',
    title: 'Medical condonation threshold for lab courses',
    topic: 'Attendance & Leave',
    updatedAt: 'Today, 09:40 AM',
    messageCount: 2,
    lastEvidenceStatus: 'answered',
    preview:
      'Minimum 75% attendance applies per course; up to 10% medical condonation requires Chief Medical Officer endorsement within 7 days.',
    messages: [
      {
        id: 'msg-101',
        role: 'user',
        content:
          'What is the maximum medical attendance condonation allowed for laboratory courses in Semester 5?',
        timestamp: '09:38 AM',
      },
      {
        id: 'msg-102',
        role: 'assistant',
        content:
          'Under the Undergraduate Academic Regulations (2026–27), students must maintain at least 75% attendance in each registered theory and laboratory course. Up to 10% condonation (down to 65%) may be granted by the Dean of Academics for documented medical incapacity, provided the certificate is countersigned by the Institute Medical Officer within 7 working days of resuming classes.',
        timestamp: '09:38 AM',
        evidenceStatus: 'answered',
        citations: [
          {
            id: 'cit-1',
            documentId: 'doc-reg-2026',
            documentCode: 'POL-ACD-104',
            documentTitle: 'Undergraduate Academic Regulations 2026–27',
            sectionRef: 'Section 6.3 — Attendance Condonation',
            excerpt:
              'A shortfall of up to 10% below the 75% threshold may be condoned on medical grounds when certified by the Institute Medical Officer within seven working days.',
            effectiveTerm: 'Autumn 2026',
          },
        ],
      },
    ],
  },
  {
    id: 'conv-makeup-exam',
    title: 'Eligibility for end-semester make-up examination',
    topic: 'Examinations & Grading',
    updatedAt: 'Yesterday, 04:15 PM',
    messageCount: 2,
    lastEvidenceStatus: 'conflicting_evidence',
    preview:
      'Two active circulars specify different fee-waiver deadlines for make-up exam registration.',
    messages: [
      {
        id: 'msg-201',
        role: 'user',
        content:
          'What is the registration deadline and fee waiver rule for the make-up end-semester exam?',
        timestamp: '04:14 PM',
      },
      {
        id: 'msg-202',
        role: 'assistant',
        content:
          'Conflicting policy guidance was retrieved across two currently approved documents. The Examination Handbook specifies registration within 5 working days of grade publication with no fee waiver for personal travel, whereas the Autumn 2026 Supplementary Circular states a 7-working-day window. Please verify with the Controller of Examinations until the circular is reconciled.',
        timestamp: '04:15 PM',
        evidenceStatus: 'conflicting_evidence',
        citations: [
          {
            id: 'cit-2',
            documentId: 'doc-exam-2025',
            documentCode: 'POL-EXM-201',
            documentTitle: 'Examination & Grading Handbook',
            sectionRef: 'Clause 11.2 — Make-Up Registration',
            excerpt:
              'Applications for make-up examinations must be filed within five working days of official grade release.',
            effectiveTerm: '2025–26',
          },
          {
            id: 'cit-3',
            documentId: 'doc-circ-2026',
            documentCode: 'CIR-EXM-019',
            documentTitle: 'Autumn 2026 Examination Addendum',
            sectionRef: 'Item 4 — Extended Window',
            excerpt:
              'For Autumn 2026, students may submit make-up examination forms up to seven working days post-result.',
            effectiveTerm: 'Autumn 2026',
          },
        ],
      },
    ],
  },
  {
    id: 'conv-hostel-research-leave',
    title: 'Summer hostel retention for unpaid internships',
    topic: 'Hostel & Campus Life',
    updatedAt: 'Dec 4, 2026',
    messageCount: 2,
    lastEvidenceStatus: 'insufficient_evidence',
    preview:
      'Approved corpus contains winter retention rules but lacks fee schedule data for unpaid summer internships.',
    messages: [
      {
        id: 'msg-301',
        role: 'user',
        content:
          'Are students doing unpaid external research internships exempt from summer hostel retention fees?',
        timestamp: '11:02 AM',
      },
      {
        id: 'msg-302',
        role: 'assistant',
        content:
          'Insufficient evidence in approved college documents. The Hostel Residency Policy covers academic project retention endorsed by a faculty mentor, but does not specify fee exemptions for unpaid external internships. Contact the Chief Warden Office for a written determination.',
        timestamp: '11:02 AM',
        evidenceStatus: 'insufficient_evidence',
        citations: [],
      },
    ],
  },
];

export const MOCK_CONVERSATION_SUMMARIES: ConversationSummary[] =
  MOCK_CONVERSATIONS.map(({ messages: _messages, ...summary }) => summary);

