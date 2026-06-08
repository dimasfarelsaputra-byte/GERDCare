import { useState } from 'react';
import { UserAccount } from '../types';

type Props = {
  user: UserAccount;
  onContinue: () => void;
  onSignOut: () => void;
};

export function WelcomeScreen({ user, onContinue, onSignOut }: Props) {
  const [showLearn, setShowLearn] = useState(false);

  return (
    <main className="welcome-page">
      <section className="welcome-card">
        <div className="top-bar">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Hello, {user.name}</h1>
          </div>
          <button type="button" className="text-button" onClick={onSignOut}>
            Sign out
          </button>
        </div>

        <div className="welcome-grid">
          <article className="welcome-panel">
            <h2>Getting started</h2>
            <p>
              Start with the GERDCare dashboard to plan meals, set reminders, and track symptoms.
              Choose an option below to continue.
            </p>
            <div className="welcome-actions">
              <button className="primary-button" type="button" onClick={onContinue}>
                Open the dashboard
              </button>
              <button className="button-secondary" type="button" onClick={() => setShowLearn(true)}>
                Learn about GERD
              </button>
            </div>
          </article>

          <article className="welcome-panel feature-highlights">
            <h3>What you can do</h3>
            <ul>
              <li>Plan digestive-friendly meals and review your eating patterns.</li>
              <li>Set reminder alarms for meals or symptom checks.</li>
              <li>Use your personal history to identify GERD triggers.</li>
            </ul>
          </article>
        </div>

        {showLearn && (
          <article className="resource-card">
            <h3>Learning GERD</h3>
            <p>
              GERD happens when stomach acid flows back into the esophagus and causes discomfort,
              heartburn, or chest pain. Tracking meals, timing, and symptom triggers can help you
              manage it more effectively.
            </p>
            <ul>
              <li>Avoid large or late dinners.</li>
              <li>Limit spicy foods, coffee, and acidic drinks.</li>
              <li>Keep a symptom log to identify patterns over time.</li>
            </ul>
            <button className="primary-button" type="button" onClick={onContinue}>
              Go to GERDCare dashboard
            </button>
          </article>
        )}
      </section>
    </main>
  );
}
