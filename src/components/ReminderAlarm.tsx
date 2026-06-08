import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Reminder } from '../types';

type Props = {
  reminders: Reminder[];
  setReminders: (reminders: Reminder[]) => void;
};

function getNextOccurrence(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  const now = new Date();
  const next = new Date(now);
  next.setHours(hours, minutes, 0, 0);
  if (next <= now) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

export function ReminderAlarm({ reminders, setReminders }: Props) {
  const [time, setTime] = useState('');
  const [label, setLabel] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const activeReminders = useMemo(
    () => reminders.filter((reminder) => reminder.active),
    [reminders],
  );

  useEffect(() => {
    const timers: number[] = [];

    activeReminders.forEach((reminder) => {
      const next = getNextOccurrence(reminder.time);
      const delay = next.getTime() - Date.now();
      const timer = window.setTimeout(() => {
        setToast(`Reminder: ${reminder.label} at ${reminder.time}`);
      }, delay);
      timers.push(timer);
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [activeReminders]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!time || !label.trim()) {
      return;
    }

    const newReminder: Reminder = {
      id: crypto.randomUUID(),
      time,
      label: label.trim(),
      active: true,
    };
    setReminders([newReminder, ...reminders]);
    setTime('');
    setLabel('');
  };

  const toggleActive = (id: string) => {
    setReminders(
      reminders.map((reminder) =>
        reminder.id === id ? { ...reminder, active: !reminder.active } : reminder,
      ),
    );
  };

  const removeReminder = (id: string) => {
    setReminders(reminders.filter((reminder) => reminder.id !== id));
  };

  return (
    <div className="feature-panel">
      <div className="feature-header">
        <div>
          <h2>Reminder Alarm</h2>
          <p>
            Set reminders for meals, medication, or symptom checks. Alerts appear when the scheduled
            time arrives.
          </p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Time
          <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        </label>
        <label className="full-width">
          Label
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="E.g. Take medications, Start dinner"
          />
        </label>
        <button type="submit" className="primary-button full-width">
          Add reminder
        </button>
      </form>

      {toast && <div className="toast">{toast}</div>}

      <div className="entry-grid">
        {reminders.length === 0 ? (
          <p className="empty-state">No reminders yet. Add one to start receiving alerts.</p>
        ) : (
          reminders.map((reminder) => (
            <article key={reminder.id} className="entry-card reminder-card">
              <div>
                <span className="reminder-time">{reminder.time}</span>
                <p>{reminder.label}</p>
              </div>
              <div className="reminder-actions">
                <button type="button" onClick={() => toggleActive(reminder.id)}>
                  {reminder.active ? 'Pause' : 'Activate'}
                </button>
                <button className="text-button" type="button" onClick={() => removeReminder(reminder.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
