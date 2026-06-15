# Job Portal App

A full-stack MERN application where students can find and apply for jobs, and recruiters can post openings and manage applicants.

---

## Features

**Students** — Browse and search jobs, view details, apply, and manage their profile (skills, resume, photo).

**Recruiters** — Register companies, post jobs, review applicants, and manage hiring from a dedicated dashboard.

**General** — JWT authentication, role-based routing, Cloudinary file uploads, and a responsive dark UI.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Redux Toolkit, React Router, Framer Motion |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT, Cloudinary |

---

## Setup

### 1. Install Dependencies

```bash
cd Client && npm install
cd ../Server && npm install
```

### 2. Configure Environment

Create `Server/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/job-portal
PORT=8000
SECRET_KEY=your_secret_key
FRONTEND_URL=http://localhost:5173

CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
```

Create `Client/.env`:

```env
VITE_BACKEND_URL=http://localhost:8000
```

> Cloudinary is required for image/file uploads. Auth and job browsing work without it.

### 3. Run the App

```bash
# Terminal 1 — Backend
cd Server && npm run dev

# Terminal 2 — Frontend
cd Client && npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`

> On Windows PowerShell, use `npm.cmd run dev` if `npm` is blocked by execution policy.

---

## Key Routes

| Route | Description |
|---|---|
| `/` | Home |
| `/jobs` | Job listings |
| `/description/:id` | Job details |
| `/login` / `/signup` | Auth |
| `/profile` | Student or recruiter profile |
| `/admin/companies` | Manage companies |
| `/admin/jobs` | Manage posted jobs |
| `/admin/jobs/:id/applicants` | View applicants |

---

## Notes

- To post jobs: sign up as a recruiter → create a company → post a job.
- Ensure MongoDB is running locally, or use a MongoDB Atlas connection string.
- For Atlas, replace `MONGODB_URI` with your Atlas connection string.

---

## License

MIT — open source and free to use.

**Author:** Shruti Chopra · [LinkedIn](https://www.linkedin.com/in/shruti-chopra-3aa747220/)
