import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';

// Change these sample prices before presenting the app to customers.
export const SUBSCRIPTION_PLANS = [
  { id: 'quarterly', name: 'Quarterly', duration: '3 months', months: 3, price: 1499, note: 'Good for getting started' },
  { id: 'half-yearly', name: 'Half-yearly', duration: '6 months', months: 6, price: 2499, note: 'Popular choice', popular: true },
  { id: 'yearly', name: 'Yearly', duration: '12 months', months: 12, price: 3999, note: 'Best long-term value' }
];

export default function Subscription() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('half-yearly');
  const [customer, setCustomer] = useState({ name: '', email: '' });
  const [notice, setNotice] = useState('');
  const chosen = useMemo(() => SUBSCRIPTION_PLANS.find(p => p.id === selected), [selected]);

  function activateDemo() {
    if (!customer.name.trim() || !/^\S+@\S+\.\S+$/.test(customer.email)) {
      setNotice('Enter your name and a valid email address to continue.');
      return;
    }
    const start = new Date();
    const end = new Date(start);
    end.setMonth(end.getMonth() + chosen.months);
    // Local demo only. A real app must activate subscriptions after server-side payment verification.
    localStorage.setItem('nutritrack_demo_subscription', JSON.stringify({
      planId: chosen.id, planName: chosen.name, customerName: customer.name.trim(),
      customerEmail: customer.email.trim(), startDate: start.toISOString(), expiresAt: end.toISOString(),
      status: 'demo-active', paymentReference: `DEMO-${Date.now()}`
    }));
    navigate('/');
  }

  return <div className="page-stack subscription-page">
    <section className="subscription-hero"><div><p className="eyebrow">NUTRITRACK MEMBERSHIP</p><h2>Make every meal count.</h2><p>Choose a subscription to unlock your complete diet-management workspace.</p></div><div className="subscription-hero-icon"><Sparkles size={42}/></div></section>
    <div className="section-heading"><div><h2>Choose your plan</h2><p className="muted">Browse prices before checkout. There is no free plan.</p></div></div>
    <div className="subscription-grid">{SUBSCRIPTION_PLANS.map(plan => <button type="button" key={plan.id} onClick={() => setSelected(plan.id)} className={`subscription-card ${selected === plan.id ? 'selected' : ''}`}>
      {plan.popular && <span className="popular-tag">POPULAR</span>}
      <span className="subscription-duration">{plan.duration}</span><strong className="subscription-name">{plan.name}</strong>
      <span className="subscription-price">₹{plan.price.toLocaleString('en-IN')}<small> / {plan.duration}</small></span>
      <span className="subscription-note">{plan.note}</span><span className="subscription-select">{selected === plan.id ? <><Check size={15}/> Selected</> : 'Choose plan'}</span>
    </button>)}</div>
    <section className="panel subscription-checkout"><div><p className="eyebrow">CHECKOUT</p><h3>{chosen.name} subscription</h3><p className="muted">₹{chosen.price.toLocaleString('en-IN')} for {chosen.duration}</p><ul className="feature-list"><li><Check size={15}/> Dashboard and nutrition summaries</li><li><Check size={15}/> Food diary and food library</li><li><Check size={15}/> Meal plan creation and tracking</li><li><Check size={15}/> Progress and macro tracking</li></ul></div>
      <div className="checkout-form"><label>Your name<input value={customer.name} onChange={e => setCustomer({...customer, name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input type="email" value={customer.email} onChange={e => setCustomer({...customer, email:e.target.value})} placeholder="you@example.com"/></label><div className="checkout-total"><span>Total</span><strong>₹{chosen.price.toLocaleString('en-IN')}</strong></div><button className="btn btn-primary checkout-button" onClick={activateDemo}>Continue to demo checkout</button>{notice && <p className="checkout-error">{notice}</p>}<p className="demo-warning"><ShieldCheck size={14}/> Demo only: this button does not charge money or verify a real payment.</p></div>
    </section>
    <p className="disclaimer">Prices are sample values and can be changed in <code>src/pages/Subscription.jsx</code>. Real customer payments require a secure backend and payment-gateway verification before access is granted.</p>
  </div>;
}
