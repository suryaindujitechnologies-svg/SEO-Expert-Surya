/**
 * Firestore Security Rules Verification Matrix (Dirty Dozen Adversarial Suite)
 * Validates rule invariants against security_spec.md.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedResult: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const dirtyDozenTests: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Contact Submission',
    collection: 'contactSubmissions',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidContactSubmission(incoming()) -> data.keys().hasOnly(...)'
  },
  {
    id: 2,
    name: 'Unverified Admin Email Spoof',
    collection: 'contactSubmissions',
    operation: 'list',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() -> isVerifiedUser() -> request.auth.token.email_verified == true'
  },
  {
    id: 3,
    name: 'Public PII Scraping on Contact Submissions',
    collection: 'contactSubmissions',
    operation: 'get',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow get: if isAdmin() && isValidId(submissionId)'
  },
  {
    id: 4,
    name: 'Self-Assigned Admin Escalation',
    collection: 'admins',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow create: if isAdmin() && ...'
  },
  {
    id: 5,
    name: 'Client-Forged Timestamp on Contact Submission',
    collection: 'contactSubmissions',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time'
  },
  {
    id: 6,
    name: 'Consent Bypass on Contact Form',
    collection: 'contactSubmissions',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'data.consentAccepted == true'
  },
  {
    id: 7,
    name: 'Status Pre-Escalation on Contact Form',
    collection: 'contactSubmissions',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "incoming().status == 'new'"
  },
  {
    id: 8,
    name: 'Path Poisoning with Invalid Document ID',
    collection: 'projects',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(projectId)'
  },
  {
    id: 9,
    name: 'Resource Exhaustion via Oversized Arrays/Strings',
    collection: 'projects',
    operation: 'create',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isBoundedStringList(..., 12) & isBoundedString(...)'
  },
  {
    id: 10,
    name: 'URL Scheme XSS Injection in Project URL',
    collection: 'projects',
    operation: 'update',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "data.url.matches('^https?://.+')"
  },
  {
    id: 11,
    name: 'Immutable createdAt Tampering on Update',
    collection: 'projects',
    operation: 'update',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == existing().createdAt'
  },
  {
    id: 12,
    name: 'Unauthenticated Portfolio Mutation',
    collection: 'projects',
    operation: 'delete',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow delete: if isAdmin() && isValidId(projectId)'
  }
];
