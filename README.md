# 🌿 Keep your plants alive

A web application for managing your indoor garden, discovering houseplants, and
keeping track of their care.

## About the project

**Keep your plants alive** helps plant lovers organize their home gardens and
take better care of their plants.

Users can explore a catalog of houseplants, learn about their growing
conditions, create a personal garden, schedule watering, and track plant care
history.

The application provides:

- A searchable plant catalog with filters and pagination.
- Detailed information about plant species and their care requirements.
- User authentication and profile management.
- A personal garden with plant management.
- Watering schedules and care history.
- Optimistic UI updates for watering actions.

## Features

### Plant catalog

- Browse houseplants with pagination.
- Search plants by name.
- Filter by light requirements, watering frequency, pet safety, and difficulty.
- Sort plants by difficulty or popularity.
- View detailed plant information and care recommendations.

### Authentication

- User registration and login.
- Session validation and automatic token refresh.
- Protected routes for authenticated users.
- Profile management and logout.

### Personal garden

- Add plants to your garden with a photo and care details.
- Edit plant information.
- Remove plants from your garden.
- Filter plants by care status:
  - All plants
  - Need water today
  - Need care soon
- Track watering schedules and plant health.
- View individual plant details and watering history.
- Mark plants as watered.

## Technologies

**Core**

- Next.js 15 (App Router)
- React
- TypeScript

**Styling**

- CSS Modules
- modern-normalize
- Mobile-first responsive design

**State management and data fetching**

- Zustand
- TanStack Query (React Query)

**Forms and validation**

- Formik
- Yup

**Additional tools**

- next/image
- React Toastify / toast notifications
- Tabler Icons

## Application routes

| Route           | Description                    | Access  |
| --------------- | ------------------------------ | ------- |
| `/`             | Home page                      | Public  |
| `/catalog`      | Plant catalog                  | Public  |
| `/catalog/[id]` | Plant details                  | Public  |
| `/register`     | User registration              | Public  |
| `/login`        | User login                     | Public  |
| `/garden`       | Personal garden and profile    | Private |
| `/garden/[id]`  | Plant details and care journal | Private |

Unauthenticated users are redirected to `/login` when accessing private routes.

After successful registration or login, users are redirected to `/garden`.

## API

The application uses the Plant Care API:

[Plant Care API](https://plant-care.b.goit.study)

Main API resources:

| Resource        | Endpoints                                                                        |
| --------------- | -------------------------------------------------------------------------------- |
| Authentication  | `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/session` |
| User profile    | `/api/users/current`, `/api/users/profile`, `/api/users/stats`                   |
| Plant catalog   | `/api/catalog`, `/api/catalog/:id`, `/api/catalog/species`                       |
| Personal garden | `/api/garden`, `/api/garden/:id`                                                 |
| Watering        | `/api/garden/:id/water`                                                          |

Authentication tokens are stored in **httpOnly cookies**. The frontend does not
access token values directly; cookies are sent automatically by the browser.

## Getting started

### Prerequisites

- Node.js (compatible with Next.js 15)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/VolodymyrZin/keep-your-plants-alive
   ```

2. Navigate to the project directory:

   ```bash
   cd keep-your-plants-alive
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure environment variables if required by your local API configuration.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

```bash
npm run dev      # Start development server
npm run build    # Build the application
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Deployment

The application can be deployed to a platform supporting Next.js, such as
[Vercel](https://vercel.com/).

General deployment steps:

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Verify authentication, API requests, and protected routes in the production
   environment.

**Live demo:**
[Keep your plants alive](https://keep-your-plants-alive.vercel.app/)

## Responsive design

The application follows a mobile-first approach and supports:

- Mobile: from 320px, adaptive layout from 375px.
- Tablet: from 768px.
- Desktop: from 1440px.

## Error handling

- Loading indicators for active requests.
- Form validation with Formik and Yup.
- Toast notifications for API errors and successful operations.
- Dedicated error and not-found pages.

## License

This project was created for educational purposes as part of a GoIT Fullstack
development course.

## Project Documentation

- [Figma Design](https://www.figma.com/design/0PAPjNFzXeOMz58TYCir0t/UX-UI-Specification-%E2%80%94-Plant-Care?node-id=0-1&t=8SEfwhuGiYsYtVEn-1)
- Technical Specification: provided in GoIT homework materials.
