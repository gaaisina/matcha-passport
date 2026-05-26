# 📘 Development Documentation

---

## 💻 1. Hosting Setup

### Where & How
> _Describe where your app is hosted, e.g., locally, on a VPS, Vercel, Render, Railway, etc._

### Tools & Services Used
| Purpose       | Tool / Service         |
|---------------|------------------------|
| Frontend      | _e.g., React, Vite_    |
| Backend       | _e.g., Node.js, Express_ |
| Database      | _e.g., PostgreSQL, MongoDB_ |
| Hosting       | _e.g., Render, Vercel, localhost_ |
| Other         | _e.g., Cloudinary, Stripe, etc._ |

### Deployment
- **Frontend:** _Explain how the frontend is served, e.g., `npm run build` → deployed to Vercel_
- **Backend:** _Explain how the backend runs, e.g., Node server on Render, started via `npm run start`_

---

## 🗃️ 2. Source Code Submission

- **ZIP file:** Uploaded to eCampus ✅
- **GitLab repository:** [Insert repository link here]

> The repository includes a `README.md` explaining the project to third parties.

---

## 💬 3. Code Documentation

_Briefly describe your approach to code clarity:_

- Comments are added where logic is non-obvious or complex.
- Variable and function names follow clear, descriptive conventions (e.g., `getUserById`, `isAuthenticated`).
- The codebase is structured to separate concerns (routes, controllers, components, etc.).

> _Optionally note any areas you chose to clean up or any known rough edges you left intentionally._

---

## 🏗️ 4. Project Architecture

```
/backend
  ├── routes/         # API route definitions
  ├── controllers/    # Business logic per route
  ├── models/         # Database models / schemas
  ├── middleware/     # Auth, error handling, etc.
  └── server.js       # Entry point

/frontend
  ├── components/     # Reusable UI components
  ├── pages/          # Page-level views
  ├── styles/         # CSS / styling files
  └── main.jsx        # Entry point
```

> _Adjust the tree above to match your actual project structure AND EXPLAIN HOW AND WHY YOU DESIGNED IT THAT WAY._

---

## 👤 5. User Interaction Overview

### Problem & Purpose
> _What does your app do? What problem does it solve?_
> _e.g., "This app allows students to submit assignments and receive feedback from teachers in real time."_

### Main Flow
1. _Step 1 — e.g., User registers or logs in_
2. _Step 2 — e.g., User lands on the dashboard_
3. _Step 3 — e.g., User creates / views / interacts with [core feature]_
4. _Step 4 — e.g., Admin manages users or content via a separate view_

### Features to Test
- [ ] _Feature 1 — e.g., Registration and login_
- [ ] _Feature 2 — e.g., Core CRUD functionality_
- [ ] _Feature 3 — e.g., Role-based access (admin vs. user)_
- [ ] _Feature 4 — add more as needed_

### Design Decisions
> _Highlight any deliberate choices, e.g.:_
> - _"We chose a REST API over GraphQL for simplicity."_
> - _"Authentication is handled with JWT stored in httpOnly cookies."_
> - _"We used [library] to handle [problem] because..."_

### Known Issues & Limitations
- _e.g., No email verification on registration_
- _e.g., Mobile layout not fully optimized_
- _e.g., Error messages are generic in some edge cases_

---

## ♿ 6. Accessibility

> _If you implemented WCAG accessibility features, describe them here briefly and submit separately(!!) on eCampus._

---

> ⚠️ **Reminder:** Replace all placeholder text before submission. Incomplete sections may result in point deductions.
