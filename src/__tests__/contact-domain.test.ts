import { describe, expect, it } from 'vitest';
import { validateContactDraft } from '@/domain/entities/contact';

describe('Contact Domain Validation', () => {
  it('accepts a valid contact draft with trimmed fields', () => {
    const result = validateContactDraft({
      name: '  Somchai  ',
      email: 'somchai@example.com',
      subject: 'Architecture Advisory',
      message: 'We would love to collaborate on our next-gen platform.',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('rejects empty/whitespace fields, invalid email, and short message', () => {
    const result = validateContactDraft({
      name: '   ',
      email: 'not-an-email',
      subject: '',
      message: 'too short',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      name: 'name_required',
      email: 'email_invalid',
      subject: 'subject_required',
      message: 'message_too_short',
    });
  });
});
