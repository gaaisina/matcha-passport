# 🧾 Instructions for Teacher

---

## ▶️ 1. Setup Instructions

```bash
cd backend
npm install
node app.js
```

```bash(open a new terminal just in case)
cd ../frontend
npm install
npm run dev
```

---

## 🔑 2. Credentials

### Database
| Field    | Value           |
|----------|-----------------|
| Host     | atp.fhstp.ac.at |
| Username | cc251002        |
| Password | Pi9+Lg9$Th1-    |
| DB Name  | cc251002        |

### Teacher Logins
| Field    | Value                  |
|----------|------------------------|
| Email    | michael@grading.now    |
| Password | asdf                   |

### Normal User Logins
**User 1**

| Field    | Value                |
|----------|----------------------|
| Email    | user1@grading.now    |
| Password | asdf                 |

**User 2**

| Field    | Value                |
|----------|----------------------|
| Email    | user2@grading.now    |
| Password | asdf                 |

---

## 🧭 3. User Flow for Grading

### Where to Start
> _Describe the starting URL or screen, e.g., `http://localhost:3000`_

If you are not logged in, you will see login/register buttons in teh navbar. 
You will be able to see all the added spots, and see their details.

After you are logged in the navbar will change to links to other pages.
Additional spot functionality will also be added: 
    - you can add a spot
    - you can add a review
    - you can stamp it(check the passport page)
    If you added the spot(owner):
    - you can delete it

> _Where your frontend runs, e.g., `https://your-frontend.node.ustp.cloud`_

> _Where your backend runs, e.g., `https://your-backend.node.ustp.cloud`_

### What to Click
1. _Step one — Navigate to the login page_
2. _Step two — Log in with the teacher credentials above_
3. _Step three — Click on any spot you like and stamp it_
4. _Step four_ — Click on "passport" in the navbar to see your stamps_

### Essential Features to Test
- [ ] - User authentication (login/logout)
- [ ] - Adding a new spot
- [ ] - Adding a review for it, stamping it, additionally deleting it
- [ ] - Editing your user information 


### Edge Cases & Special Sequences
- _Edge case 1 — Try logging in with wrong credentials_
- _Edge case 2 — Submit an empty form_
---
