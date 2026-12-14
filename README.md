# Mentor Portal

A responsive frontend for Grad Careers that lets students browse mentor profiles, filter the mentor directory, and submit a simulated mentoring-session request.

## Features

- Search mentors by name, role, university, biography, or expertise
- Filter by expertise and Australian university
- View detailed mentor profiles
- Submit a validated, static session-request form
- Responsive desktop and mobile layouts
- Accessible labels, keyboard focus states, and modal controls

## Technology

- React 18
- Vite 4
- Tailwind CSS 3
- Local static mentor data

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Production build

```powershell
npm run build
```

The deployment-ready files are generated in `dist/`.

## Booking behavior

The session-request form is a frontend-only simulation. It validates entered values and displays a confirmation, but it does not book a real session or send any information.
