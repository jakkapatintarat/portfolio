export interface ContactDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidationErrorKey =
  | 'name_required'
  | 'email_invalid'
  | 'subject_required'
  | 'message_too_short';

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactDraft, ContactValidationErrorKey>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

/**
 * Validates a contact form draft without external library dependencies.
 */
export function validateContactDraft(draft: ContactDraft): ContactValidationResult {
  const errors: Partial<Record<keyof ContactDraft, ContactValidationErrorKey>> = {};

  if (draft.name.trim().length === 0) {
    errors.name = 'name_required';
  }

  if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = 'email_invalid';
  }

  if (draft.subject.trim().length === 0) {
    errors.subject = 'subject_required';
  }

  if (draft.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = 'message_too_short';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
