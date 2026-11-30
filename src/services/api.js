// Base URL of the JSON Server backend.
const API_URL = "https://nutritrack-subscription-demo.onrender.com";

// Common helper for sending HTTP requests and handling errors.
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

// FOOD API FUNCTIONS
export const getFoods = () => request('/foods');
export const addFood = (food) => request('/foods', {
  method: 'POST', body: JSON.stringify(food)
});
export const updateFood = (id, food) => request(`/foods/${id}`, {
  method: 'PUT', body: JSON.stringify(food)
});
export const deleteFood = (id) => request(`/foods/${id}`, { method: 'DELETE' });

// MEAL PLAN API FUNCTIONS
export const getMealPlans = () => request('/mealPlans');
export const addMealPlan = (plan) => request('/mealPlans', {
  method: 'POST', body: JSON.stringify(plan)
});
export const updateMealPlan = (id, plan) => request(`/mealPlans/${id}`, {
  method: 'PUT', body: JSON.stringify(plan)
});
export const deleteMealPlan = (id) => request(`/mealPlans/${id}`, { method: 'DELETE' });

// DAILY FOOD DIARY API FUNCTIONS
export const getEntries = (date) => request(`/entries?date=${encodeURIComponent(date)}`);
export const addEntry = (entry) => request('/entries', {
  method: 'POST', body: JSON.stringify(entry)
});
export const deleteEntry = (id) => request(`/entries/${id}`, { method: 'DELETE' });

// SETTINGS API FUNCTIONS
export const getSettings = () => request('/settings/1');
export const updateSettings = (settings) => request('/settings/1', {
  method: 'PUT', body: JSON.stringify(settings)
});
