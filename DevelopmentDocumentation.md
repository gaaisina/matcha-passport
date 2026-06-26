# 📘 Development Documentation

---

## 💻 1. Hosting Setup

### Where & How
> The application is hosted on the Campus Cloud. The MySQL database runs on the course db server (atp.fhstp.ac.at)

### Tools & Services Used
| Purpose       | Tool / Service   |
|---------------|------------------|
| Frontend      | React, Vite      |
| Backend       | Node.js, Express |
| Database      | MySQL            |
| Hosting       | localhost:3000_  |  


### Deployment
- **Frontend:** Built with 'npm run build' (Vite produces a bundle in /dist), served on Campus Cloud.
- **Backend:** Node/Express server started with 'node app.js'

---

## 🗃️ 2. Source Code Submission

- **ZIP file:** Uploaded to eCampus ✅
- **GitLab repository:** [https://git.nwt.fhstp.ac.at/cc251002/ccl-2-cc-251002.git]


---

## 💬 3. Code Documentation

_Briefly describe your approach to code clarity:_

- Comments are added where logic is non-obvious or complex.
- Variable and function names follow clear, descriptive conventions (e.g., `getUserById`, `getIdFromToken`, `handleLogin`, `getStamps`).
- The codebase is structured to separate concerns (routes, controllers, components). 
- The navbar is dynamic because it checks if there is a token in localStorage, it doesn't check its validity, so after an hour you have to log out manually

---

## 🏗️ 4. Project Architecture

```
/backend
  ├── controllers/    # Business logic per route
  ├── logs/           # logging all the request for easier debugging
  ├── models/         # Database models 
  ├── routes/         # API route definitions
  ├── services/       # Auth, database connection
  ├── utils/          # fail function, that is reused in all the files
  └── app.js          # Entry point

/frontend
  ├── components/        # Reusable UI components
  ├── pages/             # Page-level views
  ├── services/          # API connection
  ├── styles/            # CSS / styling files
  ├── app.jsx            # Entry point
  ├──.env.development    # local server url
  └── .env.production    # backend url for hosting 
  
```

> To be completely honest, I designed it this way, because this is the only way I know how. This is what we learned during the semester, so I wanted to apply it to my own project

---

## 👤 5. User Interaction Overview

### Problem & Purpose
> _What does your app do? What problem does it solve?_
This app allows people to discover specifically matcha spots all over the world, add reviews to them, look them up on instagram. The main feature is the passport - you stamp every spot that you went to, 
and it gets saved in the passport, where you can see all your stamps

### Main Flow
1. User registers or logs in (JWT issued and stored)
2. User lands on the homepage showing all matcha spots
3. User clicks a spot to view details and reviews; logged-in users can add a review,
   add the spot to their passport, or add a new spot
4. User views their passport page (collected stamps) and their profile (where they can
   edit their account details)

### Features to Test
- [ Registration and login ]
- [ Browse spots (homepage) and view single spot with the reviews ] 
- [ Add a spot (only for logged in users), delete own spot (only if you added it)] 
- [ Add a review with the rating ]
- [ Stamp the passport and check the passport ]
- [ Edit profile, log out ]

### Design Decisions
> - Rest API with Express for simplicity
> - Authentication is handled with JWT stored in localStorage
> - Owner-only actions (delete spot, edit profile) are enforced via backend(checking the authenticated user id)


### Known Issues & Limitations
- Navbar reflects token presence in localStorage, not validity (expired token appears logged in until backend call rejects it)
- No email verification on registration
- Mobile layout not fully optimized
- Review render all at once. At a bigger scale a dropdown to see all reviews would be needed

---

## ♿ 6. Accessibility

> The app targets WCAG Level A: semantic HTML, every form input has a label, contrast was checked
---

