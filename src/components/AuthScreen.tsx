import { UserAccount } from '../types';

type Props = {
  onLogin: (user: UserAccount) => void;
};

const googleAccount: Omit<UserAccount, 'id'> = {
  name: 'Google User',
  email: 'user@gmail.com',
  provider: 'google',
};

export function AuthScreen({ onLogin }: Props) {
  const handleGoogleSignIn = () => {
    onLogin({
      id: crypto.randomUUID(),
      name: googleAccount.name,
      email: googleAccount.email,
      provider: googleAccount.provider,
    });
  };

  const handleGuestSignIn = () => {
    onLogin({
      id: crypto.randomUUID(),
      name: 'Guest user',
      email: 'guest@example.com',
      provider: 'guest',
    });
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-heading">
          <p className="eyebrow">Secure access</p>
          <h1>Welcome to GERDCare</h1>
          <p className="hero-copy">
            Sign in before using the planner, alarms, and history tracker. A Google account keeps your
            history saved for the session.
          </p>
        </div>

        <div className="auth-actions">
          <button type="button" className="primary-button full-width" onClick={handleGoogleSignIn}>
            Continue with Google
          </button>
          <button type="button" className="button-secondary full-width" onClick={handleGuestSignIn}>
            Continue as guest
          </button>
        </div>

        <div className="auth-note">
          <p>
            Signed-in users get a dedicated history profile. Guest mode is available for quick study
            testing.
          </p>
        </div>
      </section>
    </main>
  );
}
