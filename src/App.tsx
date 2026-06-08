import { useMemo, useState } from 'react';
import { AuthScreen } from './components/AuthScreen';
import { HistoryAnalysis } from './components/HistoryAnalysis';
import { MealPlanner } from './components/MealPlanner';
import { ReminderAlarm } from './components/ReminderAlarm';
import { WelcomeScreen } from './components/WelcomeScreen';
import { UserAccount, Meal, Reminder, SymptomRecord } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useDynamicLocalStorage } from './hooks/useDynamicLocalStorage';

const tabs = [
  { id: 'meal', label: 'Meal Planning' },
  { id: 'reminder', label: 'Reminder Alarm' },
  { id: 'history', label: 'History & Analysis' },
] as const;

type TabId = (typeof tabs)[number]['id'];

function App() {
  const [user, setUser] = useLocalStorage<UserAccount | null>('gerdcare-user', null);
  const userKey = user?.id ?? null;
  const [welcomeComplete, setWelcomeComplete] = useDynamicLocalStorage<boolean>(
    userKey ? `gerdcare-${userKey}-welcomeComplete` : null,
    false,
  );
  const [meals, setMeals] = useDynamicLocalStorage<Meal[]>(
    userKey ? `gerdcare-${userKey}-meals` : null,
    [],
  );
  const [reminders, setReminders] = useDynamicLocalStorage<Reminder[]>(
    userKey ? `gerdcare-${userKey}-reminders` : null,
    [],
  );
  const [records, setRecords] = useDynamicLocalStorage<SymptomRecord[]>(
    userKey ? `gerdcare-${userKey}-records` : null,
    [],
  );
  const [activeTab, setActiveTab] = useState<TabId>('meal');

  const summary = useMemo(() => {
    const categoryCounts = meals.reduce<Record<string, number>>((acc, meal) => {
      acc[meal.category] = (acc[meal.category] ?? 0) + 1;
      return acc;
    }, {});

    const triggerCounts = records.reduce<Record<string, number>>((acc, record) => {
      const trigger = record.trigger.trim() || 'Unknown';
      acc[trigger] = (acc[trigger] ?? 0) + 1;
      return acc;
    }, {});

    return {
      mealsPlanned: meals.length,
      remindersSet: reminders.filter((reminder) => reminder.active).length,
      recordsLogged: records.length,
      categoryCounts,
      topTriggers: Object.entries(triggerCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4),
    };
  }, [meals, reminders, records]);

  const handleLogin = (account: UserAccount) => {
    setUser(account);
    setWelcomeComplete(false);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  const handleContinue = () => {
    setWelcomeComplete(true);
  };

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  if (!welcomeComplete) {
    return <WelcomeScreen user={user} onContinue={handleContinue} onSignOut={handleSignOut} />;
  }

  return (
    <div className="app-shell">
      <header className="hero-panel hero-header-row">
        <div>
          <p className="eyebrow">GERD Management</p>
          <h1>GERDCare</h1>
          <p className="hero-copy">
            Plan meals, receive reminders, and review symptoms to reduce GERD triggers and manage
            digestive wellbeing.
          </p>
        </div>

        <div className="account-chip">
          <div>
            <p>{user.name}</p>
            <span>{user.provider === 'google' ? 'Google account' : 'Guest account'}</span>
          </div>
          <button type="button" className="text-button" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <section className="dashboard-panel">
        <div className="grid-summary">
          <article>
            <h2>Meal Planning</h2>
            <p>{summary.mealsPlanned} entries stored</p>
          </article>
          <article>
            <h2>Reminder Alarm</h2>
            <p>{summary.remindersSet} active alerts</p>
          </article>
          <article>
            <h2>History & Analysis</h2>
            <p>{summary.recordsLogged} symptom records</p>
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="tab-list" role="tablist" aria-label="Feature navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={tab.id === activeTab ? 'tab active' : 'tab'}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === 'meal' && (
            <MealPlanner
              meals={meals}
              reminders={reminders}
              setMeals={setMeals}
              setReminders={setReminders}
            />
          )}
          {activeTab === 'reminder' && <ReminderAlarm reminders={reminders} setReminders={setReminders} />}
          {activeTab === 'history' && (
            <HistoryAnalysis meals={meals} reminders={reminders} records={records} setRecords={setRecords} />
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
