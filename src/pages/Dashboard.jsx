import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Beef, Wheat, Droplets, Sparkles } from 'lucide-react';
import { getEntries, getFoods, getMealPlans, getSettings } from '../services/api';
import StatCard from '../components/StatCard';

const today = new Date().toISOString().slice(0, 10);

export default function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [foods, setFoods] = useState([]);
  const [plans, setPlans] = useState([]);
  const [goal, setGoal] = useState(2000);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getEntries(today), getFoods(), getMealPlans(), getSettings()])
      .then(([entryData, foodData, planData, settings]) => {
        setEntries(entryData); setFoods(foodData); setPlans(planData); setGoal(settings.dailyCalorieGoal);
      })
      .catch(() => setError('Could not connect to the API. Start the JSON Server and refresh this page.'));
  }, []);

  const totals = useMemo(() => entries.reduce((sum, item) => ({
    calories: sum.calories + Number(item.calories || 0), protein: sum.protein + Number(item.protein || 0),
    carbs: sum.carbs + Number(item.carbs || 0), fat: sum.fat + Number(item.fat || 0)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 }), [entries]);
  const remaining = Math.max(goal - totals.calories, 0);
  const progress = Math.min((totals.calories / Math.max(goal, 1)) * 100, 100);

  return (
    <div className="page-stack">
      <section className="welcome-banner"><div><p className="eyebrow">YOUR DAILY WELLNESS SNAPSHOT</p><h2>Good food. Better habits.</h2><p>Track your meals and understand your nutrition, one day at a time.</p></div><div className="welcome-art">🥑</div></section>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="section-heading"><div><p className="eyebrow">TODAY · {new Date().toLocaleDateString()}</p><h2>Daily overview</h2></div><Link className="text-link" to="/diary">Open food diary <ArrowRight size={16} /></Link></div>
      <section className="stats-grid">
        <StatCard label="Calories consumed" value={Math.round(totals.calories)} unit="kcal" icon={<Flame size={18} />} />
        <StatCard label="Protein" value={Math.round(totals.protein)} unit="g" icon={<Beef size={18} />} tone="peach" />
        <StatCard label="Carbohydrates" value={Math.round(totals.carbs)} unit="g" icon={<Wheat size={18} />} tone="lavender" />
        <StatCard label="Fat" value={Math.round(totals.fat)} unit="g" icon={<Droplets size={18} />} tone="blue" />
      </section>
      <section className="content-grid">
        <article className="panel calorie-panel"><div className="panel-heading"><div><p className="eyebrow">CALORIE BUDGET</p><h3>Today's progress</h3></div><span className="soft-icon"><Flame size={19} /></span></div><div className="calorie-numbers"><strong>{Math.round(totals.calories).toLocaleString()}</strong><span> / {Number(goal).toLocaleString()} kcal</span></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div><div className="progress-labels"><span>{Math.round(progress)}% of daily goal</span><strong>{remaining.toLocaleString()} kcal left</strong></div><div className="tip-box"><Sparkles size={18} /><span>Use your food diary to record meals as you eat.</span></div></article>
        <article className="panel"><div className="panel-heading"><div><p className="eyebrow">QUICK ACCESS</p><h3>Keep your plan moving</h3></div></div><div className="quick-links"><Link to="/diary"><span>📝</span><div><strong>Log a meal</strong><small>Add food to today's diary</small></div><ArrowRight size={17} /></Link><Link to="/foods"><span>🍎</span><div><strong>Food library</strong><small>Browse nutrition information</small></div><ArrowRight size={17} /></Link><Link to="/plans"><span>🥗</span><div><strong>Meal plans</strong><small>View and create meal plans</small></div><ArrowRight size={17} /></Link></div></article>
      </section>
      <section className="panel"><div className="panel-heading"><div><p className="eyebrow">YOUR LIBRARY</p><h3>At a glance</h3></div></div><div className="mini-summary"><div><strong>{foods.length}</strong><span>Foods saved</span></div><div><strong>{plans.length}</strong><span>Meal plans</span></div><div><strong>{entries.length}</strong><span>Meals logged today</span></div></div></section>
      <p className="disclaimer">Nutrition values are sample estimates for learning and demonstration. Individual nutrition needs vary.</p>
    </div>
  );
}
