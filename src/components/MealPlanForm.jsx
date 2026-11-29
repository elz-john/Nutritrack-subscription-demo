import { useEffect, useState } from 'react';

const blank = { name: '', goal: 'Balanced eating', description: '', breakfast: '', lunch: '', dinner: '', targetCalories: 2000 };

export default function MealPlanForm({ initialPlan, onSubmit, onCancel }) {
  const [form, setForm] = useState(blank);
  useEffect(() => { setForm(initialPlan ? { ...initialPlan } : blank); }, [initialPlan]);
  const change = (event) => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => { event.preventDefault(); onSubmit({ ...form, targetCalories: Number(form.targetCalories) }); };

  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Plan name<input name="name" value={form.name} onChange={change} required /></label>
      <label>Goal<select name="goal" value={form.goal} onChange={change}><option>Balanced eating</option><option>Weight management</option><option>Muscle support</option><option>General wellness</option></select></label>
      <label className="span-2">Description<textarea name="description" value={form.description} onChange={change} rows="2" /></label>
      <label>Breakfast<textarea name="breakfast" value={form.breakfast} onChange={change} required rows="2" /></label>
      <label>Lunch<textarea name="lunch" value={form.lunch} onChange={change} required rows="2" /></label>
      <label>Dinner<textarea name="dinner" value={form.dinner} onChange={change} required rows="2" /></label>
      <label>Daily calorie target<input type="number" min="1" name="targetCalories" value={form.targetCalories} onChange={change} required /></label>
      <div className="form-actions"><button className="btn btn-primary" type="submit">{initialPlan ? 'Save changes' : 'Create plan'}</button><button className="btn btn-light" type="button" onClick={onCancel}>Cancel</button></div>
    </form>
  );
}
