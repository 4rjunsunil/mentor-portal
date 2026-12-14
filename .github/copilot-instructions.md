# Mentor Portal AI - Copilot Instructions

## Project Overview

Build a responsive Mentor Portal web app for Grad Careers. The app lets students browse mentor profiles, search and filter mentors, view areas of expertise, and submit a static simulated mentoring-session request.

The implementation is frontend-only unless the user later requests a backend or API integration.

## Required Technology

- Use React with Vite.
- Use JavaScript or TypeScript consistently; prefer TypeScript for new code when the project setup supports it.
- Use Tailwind CSS for component styling.
- Use local/static mentor data until a real data source is requested.
- Do not add a backend, database, authentication service, or external API unless explicitly requested.

## Setup and Development

- Use the Vite project structure and commands:
  - `npm install`
  - `npm run dev`
  - `npm run build`
- Keep dependencies minimal and only add libraries that are necessary for the requested UI.
- Use accessible semantic HTML and preserve keyboard navigation.
- If a dependency or package version is not defined in the project, do not assume a specific major version; inspect the package manifest first.

## Required Features

### Mentor Directory

- Show mentor cards containing:
  - Name
  - Professional title or role
  - Areas of expertise
  - University or organization
  - Short biography
- Use clear card hierarchy and readable visual grouping.
- Provide a polished empty state when no mentors match the active filters.

### Search and Filters

- Provide a search field for mentor names, expertise, universities, roles, or bios.
- Add filter controls for expertise and university.
- Use React state and props for dynamic filtering.
- Combine search and filters; search and filter state should update the visible mentor list immediately.
- Reset filters clearly and make the reset action accessible.

### Mentor Details

- Provide a way to view each mentor's profile or expanded information.
- A modal or dedicated detail view is acceptable.
- Include enough detail to support a "Request Session" action.

### Session Booking Form

- Build a static session request form.
- The form may collect:
  - Student name
  - Email
  - Requested date
  - Requested time
  - Mentoring topic
- Submission must be simulated only: validate the form and show a success state or confirmation.
- Do not claim that a real session was booked or send data anywhere.
- Use clear labels, validation messages, and accessible form controls.

## UI and UX

- Create a clean, modern, responsive design that works on desktop and mobile.
- Use consistent spacing, typography, border radii, and button styles.
- Design for keyboard, pointer, touch, and screen-reader use.
- Use visible focus states and sufficient color contrast.
- Avoid layout shifts and horizontal overflow.
- Use an app shell or header appropriate for a Grad Careers mentor portal.
- Do not use fixed or mock visual text if real static data can provide meaningful content.

## Component Structure

- Prefer small, reusable components:
  - Layout or page shell
  - Mentor card
  - Search and filter controls
  - Mentor detail view
  - Booking form
  - Empty state
- Keep mentor data in a dedicated local data module.
- Keep filtering and form logic near the components that own the state.
- Reuse helper functions instead of duplicating filtering or formatting logic.

## Coding Standards

- Follow existing project conventions when the project already contains source code.
- In a new project, prefer readable component and file names.
- Keep components focused and avoid unnecessary abstractions.
- Use stable keys for lists.
- Do not mutate props or React state directly.
- Avoid inline styles unless Tailwind cannot express the required behavior.
- Handle loading, empty, validation, and success states explicitly.
- Do not leave placeholder TODO comments or dead code.

## Testing and Verification

- Validate responsive behavior at desktop and mobile widths using browser developer tools.
- Test:
  - Searching with no matches
  - Combining search and filters
  - Resetting filters
  - Opening mentor details
  - Submitting valid and invalid booking form values
  - Keyboard navigation and focus behavior
- Run the smallest relevant checks, then run `npm run build`.

## Deployment

- Produce a deployment-ready Vite build.
- Use Netlify or Vercel-compatible static configuration if deployment configuration is needed.
- Do not require environment variables for the core frontend experience.

## Change Discipline

- Make only changes related to the Mentor Portal request.
- Inspect existing files before editing and preserve intended behavior.
- Do not introduce speculative features or product requirements.
- Ask for clarification when a requirement affects the implementation approach or could conflict with existing behavior.
