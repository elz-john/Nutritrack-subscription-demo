import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { addEntry, deleteEntry, getEntries, getFoods } from '../services/api';

const today = new Date().toISOString().slice(0, 10);

export default function Diary() {
  const [date, setDate] = useState(today);
  const [entries, setEntries] = useState([]);
  const [foods, setFoods] = useState([]);
  const [foodId, setFoodId] = useState('');
  const [meal, setMeal] = useState('Breakfast');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const load = () => getEntries(date).then(setEntries).catch(() => setError('Could not load diary entries. Start the backend and refresh.'));
  useEffect(() => { load(); }, [date]);
  useEffect(() => { getFoods().then(data => { setFoods(data); if (data.length) setFoodId(String(data[0].id)); }).catch(() => setError('Could not load the food library.')); }, []);
  const totals = useMemo(() => entries.reduce((sum, item) => ({ calories: sum.calories + Number(item.calories), protein: sum.protein + Number(item.protein), carbs: sum.carbs + Number(item.carbs), fat: sum.fat + Number(item.fat) }), { calories: 0, protein: 0, carbs: 0, fat: 0 }), [entries]);

  async function handleAdd(event) {
    event.preventDefault();
    const food = foods.find(item => String(item.id) === foodId);
    if (!food) { setError('Please add a food to the food library first.'); return; }
    const amount = Number(quantity);
    try {
      await addEntry({ date, meal, foodName: food.name, quantity: amount, calories: Math.round(food.calories * amount), protein: Number((food.protein * amount).toFixed(1)), carbs: Number((food.carbs * amount).toFixed(1)), fat: Number((food.fat * amount).toFixed(1)) });
      setQuantity(1); await load(); setError('');
    } catch { setError('Could not add this diary entry.'); }
  }
  async function remove(id) {
    if (!window.confirm('Remove this diary entry?')) return;
    try { await deleteEntry(id); await load(); } catch { setError('Could not remove this entry.'); }
  }
  const groups = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

  return <div className="page-stack"><div className="section-heading"><div><p className="eyebrow">DAILY FOOD TRACKER</p><h2>Food diary</h2><p className="muted">Record what you eat and see your daily nutrition totals.</p></div><label className="date-control">Diary date<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label></div>
    {error && <div className="alert alert-error">{error}</div>}
    <section className="stats-grid diary-stats"><div className="stat-card"><div className="stat-top">Calories</div><div className="stat-value">{Math.round(totals.calories)}<small> kcal</small></div></div><div className="stat-card peach"><div className="stat-top">Protein</div><div className="stat-value">{totals.protein.toFixed(1)}<small> g</small></div></div><div className="stat-card lavender"><div className="stat-top">Carbs</div><div className="stat-value">{totals.carbs.toFixed(1)}<small> g</small></div></div><div className="stat-card blue"><div className="stat-top">Fat</div><div className="stat-value">{totals.fat.toFixed(1)}<small> g</small></div></div></section>
    <section className="panel"><div className="panel-heading"><div><p className="eyebrow">ADD TO YOUR DAY</p><h3>Log a food</h3></div><span className="soft-icon"><Plus size={19} /></span></div><form className="diary-form" onSubmit={handleAdd}><label>Food<select value={foodId} onChange={e => setFoodId(e.target.value)} required>{foods.map(food => <option key={food.id} value={food.id}>{food.name} · {food.calories} kcal / serving</option>)}</select></label><label>Meal<select value={meal} onChange={e => setMeal(e.target.value)}>{groups.map(group => <option key={group}>{group}</option>)}</select></label><label>Servings<input type="number" min="0.25" step="0.25" value={quantity} onChange={e => setQuantity(e.target.value)} required /></label><button className="btn btn-primary" type="submit"><Plus size={17} /> Add entry</button></form></section>
    {groups.map(group => { const items = entries.filter(entry => entry.meal === group); return <section className="panel" key={group}><div className="panel-heading"><h3>{group}</h3><span className="count-pill">{items.length} entries</span></div>{items.length ? <div className="diary-list">{items.map(item => <div className="diary-item" key={item.id}><div className="food-emoji">{group === 'Breakfast' ? '🌅' : group === 'Lunch' ? '🥗' : group === 'Dinner' ? '🌙' : '🍎'}</div><div className="diary-food"><strong>{item.foodName}</strong><small>{item.quantity} serving(s) · {item.protein}g protein · {item.carbs}g carbs</small></div><strong>{item.calories} kcal</strong><button className="icon-button danger" onClick={() => remove(item.id)} aria-label="Delete entry"><Trash2 size={16} /></button></div>)}</div> : <p className="muted empty-meal">No foods logged for {group.toLowerCase()}.</p>}</section>; })}
    <p className="disclaimer">This diary is a basic educational tracker, not a medical nutrition assessment.</p></div>;
}
