export type Meal = {
  id: string;
  date: string;
  time: string;
  category: string;
  description: string;
};

export type Reminder = {
  id: string;
  time: string;
  label: string;
  active: boolean;
};

export type SymptomRecord = {
  id: string;
  date: string;
  symptom: string;
  severity: number;
  trigger: string;
  notes: string;
};

export type UserAccount = {
  id: string;
  name: string;
  email: string;
  provider: 'google' | 'guest';
};
