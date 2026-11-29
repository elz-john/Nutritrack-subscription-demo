import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import { addFood, deleteFood, getFoods, updateFood } from '../services/api';
import FoodForm from '../components/FoodForm';

export default function Foods() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const load = () => getFoods().then(setFoods).catch(() => setError('Could not load foods. Check that the backend is running.'));
  useEffect(() => { load(); }, []);
  const filtered = useMemo(() => foods.filter(food => `${food.name} ${food.category}`.toLowerCase().includes(search.toLowerCase())), [foods, search]);

  async function save(food) {
    try {
      if (editing) await updateFood(editing.id, food); else await addFood(food);
      setEditing(null); setShowForm(false); await load();
    } catch { setError('Could not save the food. Please try again.'); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this food from the library?')) return;
    try { await deleteFood(id); await load(); } catch { setError('Could not delete this food.'); }
  }
  function startEdit(food) { setEditing(food); setShowForm(true); }
  function closeForm() { setEditing(null); setShowForm(false); }

  return <div className="page-stack"><div className="section-heading"><div><p className="eyebrow">NUTRITION DATABASE</p><h2>Food library</h2><p className="muted">Save foods and their estimated nutrition values.</p></div><button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={17} /> Add food</button></div>
    {error && <div className="alert alert-error">{error}</div>}
    {showForm && <section className="panel form-panel"><div className="panel-heading"><h3>{editing ? 'Edit food' : 'Add a food'}</h3><button className="icon-button" onClick={closeForm} aria-label="Close"><X size={18} /></button></div><FoodForm initialFood={editing} onSubmit={save} onCancel={closeForm} /></section>}
    <section className="panel"><div className="table-toolbar"><div><h3>Saved foods <span className="count-pill">{filtered.length}</span></h3><p className="muted">Nutrition per listed serving</p></div><div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search foods..." /></div></div>
      <div className="table-wrap"><table><thead><tr><th>Food</th><th>Category</th><th>Serving</th><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th><th>Actions</th></tr></thead><tbody>{filtered.map(food => <tr key={food.id}><td><strong>{food.name}</strong></td><td><span className="category-pill">{food.category}</span></td><td>{food.serving}</td><td>{food.calories} kcal</td><td>{food.protein} g</td><td>{food.carbs} g</td><td>{food.fat} g</td><td><div className="row-actions"><button className="icon-button" onClick={() => startEdit(food)} aria-label="Edit"><Pencil size={16} /></button><button className="icon-button danger" onClick={() => remove(food.id)} aria-label="Delete"><Trash2 size={16} /></button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">No foods found. Try another search or add a food.</div>}</div>
    </section><p className="disclaimer">Nutrition values can vary by brand, preparation and serving size. Verify values for real dietary decisions.</p></div>;
}
