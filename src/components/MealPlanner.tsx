import { FormEvent, useMemo, useState } from 'react';
import { Meal, Reminder } from '../types';

type Props = {
  meals: Meal[];
  reminders: Reminder[];
  setMeals: (meals: Meal[]) => void;
  setReminders: (reminders: Reminder[]) => void;
};

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Other'];

export function MealPlanner({ meals, reminders, setMeals, setReminders }: Props) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');

  const sortedMeals = useMemo(
    () => [...meals].sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)),
    [meals],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!date || !time || !description.trim()) {
      return;
    }

    const newMeal: Meal = {
      id: crypto.randomUUID(),
      date,
      time,
      category,
      description: description.trim(),
    };

    setMeals([newMeal, ...meals]);

    const newReminder: Reminder = {
      id: crypto.randomUUID(),
      time,
      label: `${category} meal reminder`,
      active: true,
    };

    setReminders([newReminder, ...reminders]);
    setDate('');
    setTime('');
    setCategory(categories[0]);
    setDescription('');
  };

  const removeMeal = (id: string) => {
    setMeals(meals.filter((meal) => meal.id !== id));
  };

  return (
    <div className="feature-panel">
      <div className="feature-header">
        <div>
          <h2>Meal Planning</h2>
          <p>
            Schedule meals and keep track of what you eat each day. Use this planner to identify
            patterns and stay consistent with gentle digestion choices.
          </p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Date
          <input value={date} onChange={(event) => setDate(event.target.value)} type="date" />
        </label>
        <label>
          Time
          <input value={time} onChange={(event) => setTime(event.target.value)} type="time" />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="full-width">
          Meal description
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="E.g. oatmeal with banana and chamomile tea"
          />
        </label>
        <button type="submit" className="primary-button full-width">
          Add meal plan
        </button>
      </form>

      <div className="entry-grid">
        {sortedMeals.length === 0 ? (
          <p className="empty-state">No meals planned yet. Add an entry to begin tracking.</p>
        ) : (
          sortedMeals.map((meal) => (
            <article key={meal.id} className="entry-card">
              <div className="entry-meta">
                <span>{meal.date}</span>
                <span>{meal.time}</span>
                <span>{meal.category}</span>
              </div>
              <p>{meal.description}</p>
              <button className="text-button" type="button" onClick={() => removeMeal(meal.id)}>
                Remove
              </button>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
