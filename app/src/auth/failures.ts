import type { Provider } from './account.ts';

// SignInFailure.swift and EmailSignInFailure.swift. Provider messages are for
// classification only. They can include identifiers and don't belong in the UI.
export function failureMessage(rail: Provider | 'email', error: unknown): string | null {
  const { code, status, message = '' } = (error ?? {}) as { code?: string; status?: number; message?: string };
  if (code === 'ERR_REQUEST_CANCELED') return null;
  const limited = status === 429 || code === 'over_request_rate_limit';
  if (rail === 'email') {
    if (code === 'over_email_send_rate_limit') {
      const digits = message.match(/\d+/)?.[0] ?? '';
      const n = Number(digits);
      const when = digits.length <= 5 && n > 0 && n <= 86400
        ? 'in ' + n + (n === 1 ? ' second' : ' seconds') : 'shortly';
      return 'The code already sent still works for an hour. A new one can go out ' + when + '.';
    }
    const unavailable = 'Email sign-in is switched off for this app right now. Nothing wrong with your address.';
    const noAccount = 'No Kristy Approved account uses that address. Sign in with Apple instead.';
    const rejected = "That code didn't match, or it has expired. Check the email and try again.";
    if (code === 'email_provider_disabled' || code === 'provider_disabled') return unavailable;
    if (code === 'otp_disabled' || code === 'signup_disabled') return noAccount;
    if (code === 'otp_expired') return rejected;
    if (code === 'email_address_invalid' || code === 'email_address_not_authorized') {
      return "That address didn't go through. Check it, or sign in with Apple instead.";
    }
    if (limited) return 'Too many codes requested. Wait a minute and try again.';
    if (/(are|is) disabled/i.test(message)) return unavailable;
    if (/signups not allowed/i.test(message)) return noAccount;
    if (status === 403 || /expired or is invalid|invalid or has expired/i.test(message)) return rejected;
    return "Sending the code didn't complete. Try that again.";
  }
  if (limited) return 'Too many attempts. Wait a minute and try again.';
  const account = rail === 'apple' ? 'Apple ID' : 'Google account';
  if (code === 'ERR_GOOGLE_CONFIG' || /unacceptable audience/i.test(message)) {
    return "Sign-in isn't set up for this app yet. Nothing wrong with your " + account + '.';
  }
  if (code === 'provider_disabled' || code === 'signup_disabled' || /is not enabled|unsupported provider/i.test(message)) {
    const name = rail === 'apple' ? 'Apple' : 'Google';
    return name + ' sign-in is switched off for this app right now. Nothing wrong with your ' + account + '.';
  }
  return "Sign in didn't complete. Try that again.";
}
