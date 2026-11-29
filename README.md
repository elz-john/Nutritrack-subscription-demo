# NutriTrack – Diet Management App

A beginner-friendly full-stack learning project using React, Vite and JSON Server.

## Features
- Dashboard with today's calorie and macro totals
- Food library with add, edit, delete and search
- Daily food diary with meal categories and serving quantities
- Meal plan creation, editing and deletion
- Daily calorie goal stored in the JSON Server database

## Requirements
- Node.js 18 or newer
- npm

## Setup
1. Extract the project ZIP.
2. Open the `diet-management-app` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install packages:

   ```bash
   npm install
   ```

5. Start both the backend and frontend:

   ```bash
   npm start
   ```

6. Open the frontend at `http://localhost:5173`.
7. JSON Server runs at `http://localhost:5000`.

To run them separately, open two terminals:

```bash
npm run server
```

```bash
npm run dev
```

## Main folder structure

```text
diet-management-app/
├── db.json
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── FoodForm.jsx
    │   ├── MealPlanForm.jsx
    │   ├── Sidebar.jsx
    │   └── StatCard.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Diary.jsx
    │   ├── Foods.jsx
    │   └── Plans.jsx
    └── services/
        └── api.js
```

## API routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/foods` | Read food library |
| POST | `/foods` | Add food |
| PUT | `/foods/:id` | Update food |
| DELETE | `/foods/:id` | Delete food |
| GET | `/mealPlans` | Read meal plans |
| POST | `/mealPlans` | Add meal plan |
| PUT | `/mealPlans/:id` | Update meal plan |
| DELETE | `/mealPlans/:id` | Delete meal plan |
| GET | `/entries?date=YYYY-MM-DD` | Read diary entries for a date |
| POST | `/entries` | Add diary entry |
| DELETE | `/entries/:id` | Delete diary entry |
| GET | `/settings/1` | Read settings |
| PUT | `/settings/1` | Update settings |

## Learning notes
- `src/services/api.js` contains the fetch calls used by the React frontend.
- `db.json` is the JSON Server data store for this demo.
- `useState` stores component state; `useEffect` loads data when pages open.
- `map` renders lists; `filter` performs food searching; `reduce` calculates totals.
- This is a local educational demo, not a deployed or secure production service.

## Nutrition and health disclaimer
Sample food values and meal plans are illustrative only. They are not medical advice or individualized diet prescriptions. Consult a qualified dietitian or healthcare professional for personal nutrition needs, especially when managing a medical condition, pregnancy, allergies or an eating disorder.

## Subscription flow (local demonstration)
- The public **Plans & pricing** page is available without a subscription.
- The app shows quarterly, half-yearly and yearly paid plans; there is no free plan.
- Dashboard, Food diary, Food library and Meal plans redirect to the subscription page until a demo subscription is active.
- The checkout form asks for a customer name and email. The demo button activates a local browser subscription for the selected term.
- Expired demo subscriptions are removed when the app checks access again.

### Important payment/security note
This ZIP implements a **front-end demonstration only**. The demo checkout does not collect money and is not proof of payment. It stores a demo subscription in browser localStorage, which users can modify. Do not deploy it as a paid production service. Before accepting real customers/payments, add a secure backend (for example Express), a real database, customer authentication, Razorpay order creation on the server, server-side signature verification and payment webhooks. The backend must enforce subscription status on every protected API request; never unlock paid features based only on a browser/localStorage value.

### Edit subscription prices
Open `src/pages/Subscription.jsx` and update the `SUBSCRIPTION_PLANS` values. Current values (₹1,499 / ₹2,499 / ₹3,999) are examples, not confirmed business prices.
