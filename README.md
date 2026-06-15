# Job Portal App

A full-stack MERN job portal for students and recruiters. Students can browse jobs, search openings, apply to roles, and manage their profile. Recruiters can create companies, post jobs, review applicants, and manage hiring activity from protected dashboard pages.

The frontend has a responsive dark theme using black, gray, blue, pink, and red accents, with polished auth screens, role-based profile pages, animated sections, and modern job cards.

---

## Features

### General

- JWT-based authentication with student and recruiter roles
- Responsive dark UI built with React, Tailwind CSS, and shadcn-style components
- Role-aware routing for public pages, student profile, and recruiter dashboard
- MongoDB-backed jobs, companies, users, and applications
- Cloudinary support for profile images, company logos, and uploaded files
- Framer Motion animations for page sections and cards

### Student Role

- Browse and search available jobs
- View job details
- Apply to jobs
- Track applied jobs from the student profile
- Manage profile details, skills, resume, and profile image

### Recruiter Role

- Register and manage companies
- Post new jobs for a selected company
- View recruiter-created jobs
- View applicants for posted jobs
- Access a recruiter profile page with hiring stats and quick actions

---

## Tech Stack

### Frontend

- React 19
- Vite
- Tailwind CSS 4
- shadcn-style UI components
- React Router
- Redux Toolkit and Redux Persist
- Axios
- Framer Motion
- Lucide React icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- multer
- Cloudinary
- cookie-parser and CORS

---

## Project Structure

```text
job-portal/
|-- Client/
|   |-- src/
|   |   |-- components/
|   |   |   |-- admin/
|   |   |   |-- auth/
|   |   |   |-- shared/
|   |   |   `-- ui/
|   |   |-- hooks/
|   |   |-- redux/
|   |   |-- utils/
|   |   |-- App.jsx
|   |   `-- index.css
|   |-- package.json
|   `-- vite.config.js
|-- Server/
|   |-- controllers/
|   |-- middlewares/
|   |-- models/
|   |-- routes/
|   |-- utils/
|   |-- index.js
|   `-- package.json
`-- README.md
```

---

## Environment Variables

Create a `.env` file inside the `Server/` folder.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/job-portal
PORT=8000
SECRET_KEY=your_long_random_secret_key
FRONTEND_URL=http://localhost:5173

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_api_secret
```

Cloudinary values are required for image and file uploads. Without them, basic auth and job browsing can work, but upload features may fail.

The frontend uses `Client/.env`:

```env
VITE_BACKEND_URL=http://localhost:8000
```

---

## Getting Started

### 1. Install Dependencies

```bash
cd Client
npm install

cd ../Server
npm install
```

### 2. Start the Backend

```bash
cd Server
npm run dev
```

Backend URL:

```text
http://localhost:8000
```

### 3. Start the Frontend

Open a second terminal:

```bash
cd Client
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd run dev
```

---

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

### Backend

```bash
npm run dev
```

---

## Main Routes

### Public and Student

- `/` - Home page
- `/jobs` - Job listings with filters
- `/browse` - Search results
- `/description/:id` - Job details
- `/login` - Login
- `/signup` - Signup
- `/profile` - Role-based profile page

### Recruiter

- `/admin/companies` - Manage companies
- `/admin/companies/create` - Create company
- `/admin/companies/:id` - Setup company
- `/admin/jobs` - Manage posted jobs
- `/admin/jobs/create` - Post job
- `/admin/jobs/:id/applicants` - View applicants

---

## Authentication Flow

- Users register with name, email, phone number, password, role, and optional profile image.
- Users login with email, password, and selected role.
- The server creates a JWT and stores it in an HTTP-only cookie.
- Protected recruiter routes require a valid authenticated user.
- The frontend renders different profile and dashboard experiences for students and recruiters.

---

## Notes

- Jobs appear only after they are added to MongoDB.
- To create jobs from the UI, signup as a recruiter, create a company, then post a job.
- Local MongoDB must be running if you use the local `MONGODB_URI`.
- For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

---

## License

This project is open-source and available under the MIT License.

---

## Author

Made by Shubham.

[Connect on LinkedIn](https://www.linkedin.com/in/shubham-kumar-894799290/)
