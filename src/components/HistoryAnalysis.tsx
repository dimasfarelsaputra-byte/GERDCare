import { FormEvent, useMemo, useState } from 'react';
import { Meal, Reminder, SymptomRecord } from '../types';

type Props = {
  meals: Meal[];
  reminders: Reminder[];
  records: SymptomRecord[];
  setRecords: (records: SymptomRecord[]) => void;
};

export function HistoryAnalysis({ meals, reminders, records, setRecords }: Props) {
  const [date, setDate] = useState('');
  const [symptom, setSymptom] = useState('');
  const [severity, setSeverity] = useState(3);
  const [trigger, setTrigger] = useState('');
  const [notes, setNotes] = useState('');

  const totalMeals = meals.length;
  const totalRecords = records.length;
  const totalReminders = reminders.length;
  const activeReminders = reminders.filter((reminder) => reminder.active).length;

  const triggerCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach((record) => {
      const key = record.trigger.trim() || 'Unknown';
      counts[key] = (counts[key] ?? 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [records]);

  const recentRecords = useMemo(
    () => [...records].sort((a, b) => b.date.localeCompare(a.date)),
    [records],
  );

  const recentMeals = useMemo(
    () => [...meals].sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)),
    [meals],
  );

  const recentReminders = useMemo(
    () => [...reminders].sort((a, b) => a.time.localeCompare(b.time)),
    [reminders],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!date || !symptom.trim()) {
      return;
    }

    const entry: SymptomRecord = {
      id: crypto.randomUUID(),
      date,
      symptom: symptom.trim(),
      severity,
      trigger: trigger.trim(),
      notes: notes.trim(),
    };

    setRecords([entry, ...records]);
    setDate('');
    setSymptom('');
    setSeverity(3);
    setTrigger('');
    setNotes('');
  };

  return (
    <div className="feature-panel">
      <div className="feature-header">
        <div>
          <h2>History & Analysis</h2>
          <p>
            Log symptoms, review meal history, and identify digestive triggers. The dashboard helps you
            connect food choices with symptom patterns.
          </p>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <span>{totalMeals}</span>
          <p>Meals logged</p>
        </div>
        <div className="summary-card">
          <span>{totalRecords}</span>
          <p>Symptom entries</p>
        </div>
        <div className="summary-card">
          <span>{totalReminders}</span>
          <p>Reminders set</p>
        </div>
      </div>

      <div className="history-grid">
        <article className="entry-card">
          <h3>Recent meal plans</h3>
          {recentMeals.length === 0 ? (
            <p className="empty-state">No meal plans yet. Add meals in the Meal Planning tab.</p>
          ) : (
            recentMeals.slice(0, 4).map((meal) => (
              <div key={meal.id} className="entry-meta">
                <span>{meal.date}</span>
                <span>{meal.time}</span>
                <span>{meal.category}</span>
                <p>{meal.description}</p>
              </div>
            ))
          )}
        </article>

        <article className="entry-card">
          <h3>Reminder schedule</h3>
          {recentReminders.length === 0 ? (
            <p className="empty-state">
              No reminders yet. Add alarms in the Reminder Alarm tab.
            </p>
          ) : (
            recentReminders.slice(0, 4).map((reminder) => (
              <div key={reminder.id} className="entry-meta">
                <span>{reminder.time}</span>
                <span>{reminder.label}</span>
                <span>{reminder.active ? 'Active' : 'Paused'}</span>
              </div>
            ))
          )}
        </article>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Date
          <input value={date} onChange={(event) => setDate(event.target.value)} type="date" />
        </label>
        <label className="full-width">
          Symptom
          <input
            value={symptom}
            onChange={(event) => setSymptom(event.target.value)}
            placeholder="E.g. heartburn, chest discomfort, bloating"
          />
        </label>
        <label>
          Severity
          <input
            type="range"
            min={1}
            max={5}
            value={severity}
            onChange={(event) => setSeverity(Number(event.target.value))}
          />
          <span>{severity}</span>
        </label>
        <label className="full-width">
          Suspected trigger
          <input
            value={trigger}
            onChange={(event) => setTrigger(event.target.value)}
            placeholder="E.g. coffee, spicy food, late dinner"
          />
        </label>
        <label className="full-width">
          Notes
          <textarea
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Add any additional detail about timing or environment"
          />
        </label>
        <button type="submit" className="primary-button full-width">
          Save symptom entry
        </button>
      </form>

      <div className="analysis-block">
        <h3>Top suspected triggers</h3>
        {triggerCounts.length === 0 ? (
          <p className="empty-state">No triggers logged yet.</p>
        ) : (
          <ul className="analysis-list">
            {triggerCounts.map(([triggerName, count]) => (
              <li key={triggerName}>
                <strong>{triggerName}</strong>
                <span>{count} occurrence{count > 1 ? 's' : ''}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="entry-grid">
        {recentRecords.length === 0 ? (
          <p className="empty-state">Record your first symptom to start analysis.</p>
        ) : (
          recentRecords.map((record) => (
            <article key={record.id} className="entry-card">
              <div className="entry-meta">
                <span>{record.date}</span>
                <span>Severity: {record.severity}</span>
              </div>
              <p>{record.symptom}</p>
              <p className="small-text">Trigger: {record.trigger || 'Unknown'}</p>
              {record.notes && <p className="small-text">Notes: {record.notes}</p>}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
