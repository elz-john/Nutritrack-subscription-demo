import { useEffect, useState } from 'react';

const emptyFood = { name: '', category: 'Other', serving: '', calories: '', protein: '', carbs: '', fat: '' };

export default function FoodForm({ initialFood, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyFood);
  useEffect(() => { setForm(initialFood ? { ...initialFood } : emptyFood); }, [initialFood]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      calories: Number(form.calories), protein: Number(form.protein),
      carbs: Number(form.carbs), fat: Number(form.fat)
    });
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>Food name<input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Brown rice" /></label>
      <label>Category<select name="category" value={form.category} onChange={handleChange}><option>Other</option><option>Grains</option><option>Protein</option><option>Fruit</option><option>Vegetables</option><option>Dairy</option><option>Snacks</option></select></label>
      <label>Serving size<input name="serving" value={form.serving} onChange={handleChange} required placeholder="e.g. 1 cup" /></label>
      <label>Calories (kcal)<input type="number" min="0" name="calories" value={form.calories} onChange={handleChange} required /></label>
      <label>Protein (g)<input type="number" min="0" step="0.1" name="protein" value={form.protein} onChange={handleChange} required /></label>
      <label>Carbs (g)<input type="number" min="0" step="0.1" name="carbs" value={form.carbs} onChange={handleChange} required /></label>
      <label>Fat (g)<input type="number" min="0" step="0.1" name="fat" value={form.fat} onChange={handleChange} required /></label>
      <div className="form-actions"><button className="btn btn-primary" type="submit">{initialFood ? 'Save changes' : 'Add food'}</button><button className="btn btn-light" type="button" onClick={onCancel}>Cancel</button></div>
    </form>
  );
}
