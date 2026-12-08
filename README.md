# DPC Dashboard (new project)

Run:
    npm install
    npm run dev        # http://localhost:5174

Demo logins (frontend-only for now):
    Pet Parent  parent@dpc.com  / parent123
    Vet Doctor  doctor@dpc.com  / doctor123
    Admin       admin@dpc.com   / admin123

Structure:
    src/context/AuthContext.jsx   login/logout (swap for Supabase in step 2)
    src/components/               ProtectedRoute, DashboardLayout, ui
    src/pages/Login.jsx           one login page with role selector
    src/pages/parent|vet|admin    the three dashboards
    src/data/mock.js              fake data (replaced by database in step 2)
