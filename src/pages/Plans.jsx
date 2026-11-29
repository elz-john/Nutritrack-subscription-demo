import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Target } from 'lucide-react';
import { addMealPlan, deleteMealPlan, getMealPlans, updateMealPlan } from '../services/api';
import MealPlanForm from '../components/MealPlanForm';

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const load = () => getMealPlans().then(setPlans).catch(() => setError('Could not load meal plans. Start the backend and refresh.'));
  useEffect(() => { load(); }, []);
  async function save(plan) {
    try { if (editing) await updateMealPlan(editing.id, plan); else await addMealPlan(plan); setEditing(null); setShowForm(false); await load(); }
    catch { setError('Could not save the meal plan.'); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this meal plan?')) return;
    try { await deleteMealPlan(id); await load(); } catch { setError('Could not delete the meal plan.'); }
  }
  function edit(plan) { setEditing(plan); setShowForm(true); }
  function close() { setEditing(null); setShowForm(false); }

  return <div className="page-stack"><div className="section-heading"><div><p className="eyebrow">PLAN AHEAD</p><h2>Meal plans</h2><p className="muted">Create and manage simple sample meal plans.</p></div><button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={17} /> New plan</button></div>
    {error && <div className="alert alert-error">{error}</div>}
    {showForm && <section className="panel form-panel"><div className="panel-heading"><h3>{editing ? 'Edit meal plan' : 'Create meal plan'}</h3><button className="icon-button" onClick={close}><X size={18} /></button></div><MealPlanForm initialPlan={editing} onSubmit={save} onCancel={close} /></section>}
    <div className="plan-grid">{plans.map((plan, index) => <article className="panel plan-card" key={plan.id}><div className={`plan-illustration plan-tone-${index % 3}`}>{index % 3 === 0 ? '🥑' : index % 3 === 1 ? '🥕' : '🍓'}<span>{plan.goal}</span></div><div className="plan-card-body"><div className="plan-title-row"><h3>{plan.name}</h3><div className="row-actions"><button className="icon-button" onClick={() => edit(plan)} aria-label="Edit plan"><Pencil size={16} /></button><button className="icon-button danger" onClick={() => remove(plan.id)} aria-label="Delete plan"><Trash2 size={16} /></button></div></div><p className="muted">{plan.description || 'A simple sample meal plan.'}</p><div className="target-line"><Target size={16} /> {plan.targetCalories} kcal daily target</div><div className="plan-meals"><div><span>BREAKFAST</span><strong>{plan.breakfast}</strong></div><div><span>LUNCH</span><strong>{plan.lunch}</strong></div><div><span>DINNER</span><strong>{plan.dinner}</strong></div></div></div></article>)}</div>
    {!plans.length && <section className="panel empty-state">No meal plans yet. Create your first plan to get started.</section>}
    <p className="disclaimer">Meal plans are examples for software demonstration. They are not individualized diet prescriptions.</p></div>;
}
