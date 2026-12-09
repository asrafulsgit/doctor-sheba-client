# DoctorSheba Frontend

Frontend for DoctorSheba, a healthcare platform for finding doctors, booking appointments, and managing patient care records through patient, doctor, and admin workspaces.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-000000?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#author--license)

**Screenshots and demo:** TODO: add current home, doctor directory, and role dashboard screenshots. TODO: add the deployed demo URL.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Application Architecture](#application-architecture)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Routing](#routing)
- [State Management](#state-management)
- [API Integration Layer](#api-integration-layer)
- [Authentication Flow](#authentication-flow-on-the-frontend)
- [Feature Documentation](#feature-by-feature-documentation)
- [Reusable Components](#reusable-components)
- [Custom Hooks and Utilities](#custom-hooks--utilities)
- [Forms and Validation](#forms--validation)
- [UI/UX Details](#uiux-details)
- [Performance and Best Practices](#performance--best-practices)
- [Testing](#testing)
- [Deployment Guide](#deployment-guide)
- [Troubleshooting](#common-issues--troubleshooting)
- [Possible Future Improvements](#possible-future-improvements)
- [Author and License](#author--license)

## Project Overview

DoctorSheba serves public visitors, patients, doctors, and administrators. Public pages explain the service and provide doctor, specialty, and health-tip discovery. Signed-in users can book appointments, while role-specific workspaces support patient records, doctor practice tasks, and platform administration.

Implemented user-facing features include:

- Doctor directory with name search, specialty, gender, and designation filters, and pagination.
- Doctor profiles, available appointment schedules, and a three-step booking flow that hands off to the backend payment session.
- Email and password registration and login for patients, email OTP verification, and password recovery flows.
- Patient dashboard, appointments, health profile, saved doctors, uploaded medical reports, prescriptions, payments, and account settings.
- Doctor dashboard, appointments, schedule management, patient records, prescriptions, reviews, earnings, settings, and authored health tips.
- Admin dashboards and screens for doctors, patients, appointments, schedules, specialties, payments, and admin accounts.
- Searchable health tips, FAQ, About, Terms, Privacy Policy, and Contact pages.
- A symptom-checker chat panel that requests doctor suggestions from the backend. The UI states that suggestions are not a diagnosis.

The contact form validates its fields and shows a success toast in the browser. It does not call a backend endpoint in the current implementation.

The backend is maintained separately. Use the [backend README](../doctor-sheba-sever/README.md) for backend setup and configuration; this README documents only the frontend and the backend endpoints it calls.

## Tech Stack

| Technology | Why it is used |
| --- | --- |
| Next.js 16.2.9 App Router | File-based routes, shared layouts, server/client React components, and the request proxy. |
| React 19.2.4 | Component rendering and interactive client UI. |
| TypeScript 5 | Typed pages, hooks, forms, and API response models; strict mode is enabled. |
| TanStack Query 5 | Server data fetching, caching, mutation state, and invalidation. |
| Fetch API | Shared credentialed HTTP requests in `src/lib/api/api-client.ts`. |
| React Hook Form, Zod, and `@hookform/resolvers` | Form state and schema-based client validation. |
| Tailwind CSS 4, `@tailwindcss/postcss`, `tw-animate-css`, and PostCSS | Utility styling, animation utilities, and CSS processing. |
| Radix UI and `class-variance-authority` | Accessible control primitives and component variants in `src/components/ui`. The repository config selects the Radix Nova style. |
| `cmdk` | Command-menu primitive used by the shared command component. |
| `clsx` and `tailwind-merge` | Compose conditional class names and resolve conflicting Tailwind classes in `src/lib/utils.ts`. |
| Sonner | Toast feedback for successful and failed actions. |
| Framer Motion | Page and component transitions, including booking steps and reveal effects. |
| Lucide React | Interface icons. |
| Recharts | Dashboard charts. |
| `date-fns` and `react-day-picker` | Date formatting and calendar controls. |
| `next/image` | Optimized images for doctor and other image content. |
| `react-markdown` | Rendering assistant and health-tip markdown content. |
| `jsonwebtoken` | Verifying access and refresh JWTs in the Next.js proxy. |
| React DOM | Browser renderer managed by Next.js for the React interface. |
| `shadcn` | UI component tooling configured by `components.json`; generated controls are stored in the repository. |
| ESLint 9 with Next.js configs | Linting through the `lint` script. |
| TypeScript declaration packages (`@types/node`, `@types/react`, `@types/react-dom`, `@types/jsonwebtoken`) | Compile-time type information for the runtime libraries. |

`@base-ui/react`, `@tanstack/react-query-devtools`, `next-themes`, and the package named `cn` are listed in `package.json` but are not imported by the frontend source. The app defines its own `cn()` utility with `clsx` and `tailwind-merge`. See [Possible Future Improvements](#possible-future-improvements) for the theme TODO.

## Application Architecture

The frontend uses the Next.js App Router. Route groups organize the public, authentication, and signed-in experiences without adding those group names to the URL. Pages compose feature components; feature components use TanStack Query hooks for backend data and local React state for temporary UI state.

```mermaid
flowchart TD
  Browser[Browser]
  Proxy[Next.js proxy: JWT check and refresh]
  Routes[App Router pages and layouts]
  Features[Feature components]
  Query[TanStack Query cache and hooks]
  Client[Credentialed fetch API client]
  Backend[DoctorSheba backend API]

  Browser --> Proxy --> Routes --> Features
  Features --> Query --> Client --> Backend
  Backend --> Client --> Query
  Query --> Features --> Browser
  Routes -. home metadata server fetch .-> Client
```

Important boundaries:

- `src/app` defines route pages, dynamic segments, and layouts.
- `src/components` contains shared UI and public, patient, doctor, admin, and authentication features.
- `src/lib/hooks` contains query and mutation hooks grouped by API domain.
- `src/lib/api/api-client.ts` builds API URLs, includes cookies, and normalizes request errors.
- `src/proxy.ts` checks JWT cookies for route access, refreshes expired or missing access tokens when possible, and redirects by role.
- `src/lib/query` configures the shared TanStack Query client and query-key definitions.
- `src/types`, `src/constants`, and `src/helpers` hold data shapes, static data, navigation, date, formatting, and download helpers.

## Folder Structure

```text
.
├── .env.example                  # Names of the frontend environment variables; values are blank placeholders.
├── package.json                  # Dependencies and dev, build, start, and lint scripts.
├── package-lock.json             # npm dependency lockfile; use npm ci for reproducible installs.
├── next.config.ts                # Next.js image host configuration.
├── postcss.config.mjs            # Tailwind CSS/PostCSS integration.
├── eslint.config.mjs             # Next.js Core Web Vitals and TypeScript lint rules.
├── tsconfig.json                 # Strict TypeScript settings and the @/* source alias.
├── components.json               # shadcn component-generation configuration.
├── src/
│   ├── app/
│   │   ├── (public)/             # Marketing, discovery, booking, and payment result routes.
│   │   ├── (private)/            # Patient, doctor, and admin workspace routes.
│   │   ├── auth/                 # Login, registration, verification, and password recovery routes.
│   │   ├── layout.tsx            # Root metadata, fonts, query provider, and toast host.
│   │   └── globals.css           # Tailwind imports, design tokens, theme colors, and base styles.
│   ├── assets/                   # Local assets such as the home hero image.
│   ├── components/
│   │   ├── admin/                # Admin dashboards, tables, filters, and dialogs.
│   │   ├── auth/                 # Authentication and recovery forms.
│   │   ├── doctor/               # Doctor workspace features and forms.
│   │   ├── layout/               # Public and private application shells.
│   │   ├── patient/              # Patient workspace, booking, records, and payment views.
│   │   ├── public/               # Home, directory, content, and marketing page sections.
│   │   ├── shared/               # Cards, charts, dialogs, page states, headers, and chat.
│   │   └── ui/                   # Reusable buttons, fields, tables, dialogs, and other controls.
│   ├── constants/                # Navigation, contact details, static options, and testimonials.
│   ├── helpers/                  # Date, schedule, navigation, blood-group, and download helpers.
│   ├── hooks/                    # URL query, pagination, debounce, and dialog hooks.
│   ├── lib/
│   │   ├── api/                  # Shared fetch client and ApiError class.
│   │   ├── hooks/                # TanStack Query API hooks by backend domain.
│   │   └── query/                # Query client defaults, cache keys, and shared filter types.
│   ├── providers/                # Client-side providers; currently the QueryClient provider.
│   ├── proxy.ts                  # App Router request proxy for authentication and role checks.
│   ├── proxyHelpers/             # Route matching, JWT verification, cookie names, and refresh logic.
│   └── types/                    # Frontend API response and healthcare domain types.
└── public/                       # Static Next.js template SVGs and public assets.
```

## Getting Started

### Prerequisites

- Node.js **20.9.0 or later**, as required by the installed Next.js package.
- npm, which is used by the checked-in `package-lock.json`.
- A running DoctorSheba backend and its API base URL. Follow the [backend README](../doctor-sheba-sever/README.md) for backend setup.

### Install and configure

From the frontend project root:

```bash
npm ci
```

Copy `.env.example` to `.env.local`, then fill the required values. Keep `.env.local` out of version control. The checked-in `.gitignore` ignores it.

| Variable | Purpose | Example placeholder |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL used by browser requests and the server-side token refresh request. Include the backend API prefix because frontend hooks append paths such as `/auth/login`. | `http://localhost:<backend-port>/api/v1` |
| `JWT_ACCESS_TOKEN_SECRET` | Server-side JWT verification secret used by `src/proxyHelpers/jwt.ts`. Configure the matching backend signing secret. | `<backend-access-token-secret>` |
| `JWT_REFRESH_TOKEN_SECRET` | Server-side refresh-token verification secret used by the proxy. Configure the matching backend signing secret. | `<backend-refresh-token-secret>` |

The API client throws during module initialization if `NEXT_PUBLIC_API_URL` is missing. The JWT secrets must be configured for protected routes to verify sessions. Since `NEXT_PUBLIC_API_URL` is referenced by browser code, Next.js embeds its value in the client bundle at build time; set the production value before building.

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000` unless Next.js reports a different port.

### Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev --turbopack` | Starts the development server with Turbopack. |
| `build` | `next build --webpack` | Creates a production build using webpack. |
| `start` | `next start` | Serves the production build; run `build` first. |
| `lint` | `eslint` | Runs ESLint over the project. |

There is no separate `preview` script. To preview the production build locally, run `npm run build` and then `npm run start`. No test script is defined in `package.json`.

## Routing

Route groups `(public)` and `(private)` are organizational folders and do not appear in browser URLs. Dynamic route segments use Next.js bracket notation. The table lists every `page.tsx` route found in `src/app`.

### Authentication routes

These routes allow unauthenticated access. The proxy redirects an authenticated user who visits one of them to the home page for their role.

| Path | Page component | Access | Purpose |
| --- | --- | --- | --- |
| `/auth/login` | `src/components/auth/Login.tsx` | Guest; signed-in users are redirected by proxy | Sign in. |
| `/auth/register` | `src/components/auth/Register.tsx` | Guest; signed-in users are redirected by proxy | Create a patient account. |
| `/auth/forgot-password` | `src/components/auth/ForgotPassword.tsx` | Guest; signed-in users are redirected by proxy | Request a password reset link. |
| `/auth/reset-password` | `src/components/auth/ResetPassword.tsx` | Guest; signed-in users are redirected by proxy | Set a password using URL query values. |
| `/auth/verify-email` | `src/components/auth/VerifyEmail.tsx` | Guest; signed-in users are redirected by proxy | Send or verify an email OTP. |

### Public, content, and appointment routes

The `Access` column describes the proxy implementation, which determines actual access even when a page is inside the `(public)` route group.

| Path | Page component | Access | Purpose |
| --- | --- | --- | --- |
| `/` | `src/app/(public)/page.tsx` | Open | Home sections, featured doctors and specialties, and platform metadata. |
| `/about` | `src/components/public/about/About.tsx` | Open | About the service. |
| `/contact` | `src/components/public/contact/Contact.tsx` | Open | Contact details and client-side enquiry form. |
| `/doctors` | `src/components/public/doctors/Doctors.tsx` | Open | Search and filter the doctor directory. |
| `/doctors/[id]` | `src/components/doctor/doctorProfile/DoctorProfile.tsx` | Any authenticated role | Doctor profile and review UI. |
| `/specialties` | `src/components/public/specialties/Specialties.tsx` | Open | Browse specialties. |
| `/health-tips` | `src/components/public/health-tips/HealthTips.tsx` | Open | Browse and filter public health tips. |
| `/health-tips/[slug]` | `src/components/public/health-tips/HealthTipDetials.tsx` | Any authenticated role | Read a health-tip detail page. |
| `/faq` | `src/components/public/faq/FAQ.tsx` | Open | Frequently asked questions. |
| `/terms` | `src/components/public/terms/Terms.tsx` | Open | Terms content. |
| `/privacy-policy` | `src/components/public/privacy/Privacy.tsx` | Open by default pass-through | Privacy policy content. The proxy's configured public path is `/privacy`, while this page is `/privacy-policy`; see TODOs below. |
| `/booking/[id]` | `src/components/patient/booking/Booking.tsx` | Any authenticated role | Choose a schedule and start appointment checkout for the doctor ID. |
| `/payment/success` | `src/components/patient/payment/Success.tsx` | Any authenticated role | Show appointment/payment details and download the invoice after payment return. |
| `/payment/cancel` | `src/components/patient/payment/Cancel.tsx` | Any authenticated role | Show appointment/payment details after checkout is cancelled. |

### Patient routes

All `/patient/**` routes require the `PATIENT` role.

| Path | Page component | Purpose |
| --- | --- | --- |
| `/patient/dashboard` | `src/components/patient/dashboard/Dashboard.tsx` | Health and appointment overview. |
| `/patient/appointments` | `src/components/patient/appointments/Appointments.tsx` | Review and filter appointments. |
| `/patient/doctors` | `src/components/patient/my-doctors/MyDoctors.tsx` | View saved or previously connected doctors. |
| `/patient/health-profile` | `src/components/patient/health-profile/HealthProfile.tsx` | Maintain health details. |
| `/patient/payments` | `src/components/patient/payments/Payments.tsx` | View payment records. |
| `/patient/prescriptions` | `src/components/patient/prescriptions/Prescriptions.tsx` | View and download prescriptions. |
| `/patient/reports` | `src/components/patient/reports/Reports.tsx` | Upload, view, and delete medical reports. |
| `/patient/settings` | `src/components/patient/settings/Settings.tsx` | Update account details and password. |

### Doctor routes

All `/doctor/**` routes require the `DOCTOR` role.

| Path | Page component | Purpose |
| --- | --- | --- |
| `/doctor/dashboard` | `src/components/doctor/dashboard/Dashboard.tsx` | Practice overview, today's appointments, and recent reviews. |
| `/doctor/appointments` | `src/components/doctor/appointments/Appointments.tsx` | Appointment list and actions. |
| `/doctor/earnings` | `src/components/doctor/earnings/Earnings.tsx` | Earnings and payments. |
| `/doctor/health-tips` | `src/components/doctor/healthTips/MyHealthTips.tsx` | Manage authored health tips. |
| `/doctor/health-tips/create` | `src/components/doctor/healthTips/CreateHealthTip.tsx` | Create a health tip. |
| `/doctor/health-tips/[slug]/update` | `src/components/doctor/healthTips/UpdateHealthTip.tsx` | Edit a health tip. |
| `/doctor/patients` | `src/components/doctor/patients/Patients.tsx` | Find patients with records related to the doctor. |
| `/doctor/patients/[id]` | `src/components/doctor/patientDetails/PatientDetails.tsx` | Read a patient record and associated health information. |
| `/doctor/prescriptions` | `src/components/doctor/prescriptions/Prescriptions.tsx` | Browse prescriptions. |
| `/doctor/prescriptions/[appointmentId]/create` | `src/components/doctor/prescriptions/CreatePrescription.tsx` | Write a prescription for an appointment. |
| `/doctor/prescriptions/[appointmentId]/update/[prescriptionId]` | `src/components/doctor/prescriptions/UpdatePrescription.tsx` | Edit a prescription. |
| `/doctor/reviews` | `src/components/doctor/reviews/Reviews.tsx` | Review ratings and feedback. |
| `/doctor/schedules` | `src/components/doctor/schedules/Schedules.tsx` | Manage available and scheduled time slots. |
| `/doctor/settings` | `src/components/doctor/settings/Settings.tsx` | Update doctor profile and practice settings. |

### Admin routes

All `/admin/**` routes allow `ADMIN` and `SUPER_ADMIN` roles.

| Path | Page component | Purpose |
| --- | --- | --- |
| `/admin/dashboard` | `src/components/admin/dashboard/Dashboard.tsx` | Platform metrics and operational overview. |
| `/admin/admins` | `src/components/admin/admins/Admins.tsx` | Create and manage admin accounts. |
| `/admin/appointments` | `src/components/admin/appointments/Appointments.tsx` | Review appointments. |
| `/admin/doctors` | `src/components/admin/doctors/Doctors.tsx` | Find and manage doctors. |
| `/admin/doctors/create` | `src/components/admin/doctors/CreateDoctor.tsx` | Add a doctor account. |
| `/admin/doctors/schedules/[id]` | `src/components/admin/doctors/DoctorSchedules.tsx` | View and manage a doctor's schedules. |
| `/admin/patients` | `src/components/admin/patients/Patients.tsx` | Find and manage patient accounts. |
| `/admin/patients/[id]` | `src/components/admin/patients/PatientDetails.tsx` | Review a patient record. |
| `/admin/payments` | `src/components/admin/payments/Payments.tsx` | Review payments and payment-related queues. |
| `/admin/schedules` | `src/components/admin/schedules/Schedules.tsx` | Create and manage platform schedules. |
| `/admin/specialties` | `src/components/admin/specialties/Specialties.tsx` | Create, update, and remove specialties. |

### Route guard behavior

`src/proxy.ts` uses `src/proxyHelpers/config.ts` and `src/proxyHelpers/matcher.ts` to classify requests:

1. Static assets bypass authentication checks.
2. Exact configured public paths pass through.
3. Auth pages redirect a user with a verified role to that role's dashboard.
4. `/booking/**`, `/payment/**`, `/doctors/[id]`, and `/health-tips/[slug]` require a valid signed-in role, but the proxy does not restrict these paths to a specific role.
5. `/patient/**`, `/doctor/**`, and `/admin/**` require the corresponding role set. A user with another valid role is sent to their own dashboard.
6. Unmatched paths pass through to Next.js routing.

When a protected page has no valid access token but a refresh cookie exists, the proxy attempts a backend refresh before redirecting to `/auth/login`. The login redirect includes the originally requested path and query string.

## State Management

There is no Redux, Zustand, or dedicated global client store in this frontend.

| State type | Where it lives | Examples |
| --- | --- | --- |
| Shared server data | TanStack Query cache, configured by `src/lib/query/query-client.ts` | Current user, doctors, schedules, appointments, payments, reports, prescriptions, and dashboard metadata. |
| URL state | Search parameters, managed by `src/hooks/UseQueryManager.tsx` | Directory filters, list pagination, and query-based payment return IDs. |
| Feature-local state | React `useState` and form state | Booking step/date/selected slot, open dialogs, current chat messages, and input drafts. |
| Authentication session | Backend-owned cookies read by the Next.js proxy and sent by fetch | `accessToken` and `refreshToken`; tokens are not stored in local storage by this frontend. |

The shared query client uses a five-minute default query `staleTime`, ten-minute cache garbage-collection time, retries most query failures up to three times, and does not retry API errors with status 400, 401, 403, 404, or 422. Mutations do not retry. Refetch on window focus and mount is disabled; reconnect refetching is enabled. Domain hooks invalidate related query-key groups after successful changes.

## API Integration Layer

### Request and error behavior

`src/lib/api/api-client.ts` exports `api<T>()` and uses `NEXT_PUBLIC_API_URL` as its base. The backend mounts its versioned API under `/api/v1`; set the environment variable to include that prefix. Each hook appends a path such as `/doctor` or `/auth/login`.

The API helper:

- Uses `fetch` with `credentials: "include"` so browser requests send the authentication cookies.
- Adds JSON `Content-Type` for non-`FormData` requests and leaves the header unset for `FormData` uploads.
- Converts non-null `params` into URL search parameters.
- Parses JSON by default and supports blob responses for invoice and prescription downloads.
- Throws `ApiError` with the HTTP status and response message; network exceptions become `ApiError` with status `0`.
- Does not use Axios, bearer-token headers, or fetch interceptors. Authentication is cookie-based.

`getApplicationMetadata()` makes a cached `GET /meta/app` request with a ten-minute revalidation period and returns `null` if the request fails. `src/proxyHelpers/refresh-token.ts` separately calls the backend refresh endpoint and forwards the returned `Set-Cookie` headers.

The tables below map every API call made by frontend hooks, server components, and the proxy to its backend route. Paths include the `/api/v1` prefix; substitute `{id}`, `{slug}`, `{appointmentId}`, or `{paymentId}` with the relevant value. Query filters are sent as URL parameters.

### Authentication and session API

| Frontend function | Method and backend URL |
| --- | --- |
| `useLogin` | `POST /api/v1/auth/login` |
| `usePatientRegister` | `POST /api/v1/user/create-patient` |
| `useLogout` | `POST /api/v1/auth/logout` |
| `useForgotPassword` | `POST /api/v1/auth/forgot-password` |
| `useResetPassword` | `POST /api/v1/auth/reset-password?token={token}` |
| `useChangePassword` | `POST /api/v1/auth/change-password` |
| `useVerfiyEmailOTPSend` | `POST /api/v1/auth/verify-email/otp-send` |
| `useVerfiyEmailOTPVerification` | `POST /api/v1/auth/verify-email/otp-verification` |
| `useMe` | `GET /api/v1/user/me` |
| `attemptTokenRefresh` in `src/proxyHelpers/refresh-token.ts` | `GET /api/v1/auth/refresh-token` |

### Home, doctor discovery, profiles, and specialties API

| Frontend function | Method and backend URL |
| --- | --- |
| `getApplicationMetadata` | `GET /api/v1/meta/app` |
| `SpecialtiesGrid` in `src/components/public/home/FeaturedSpecialties.tsx` | `GET /api/v1/specialties` |
| `DoctorsGrid` in `src/components/public/home/FeaturedDoctors.tsx` | `GET /api/v1/doctor?limit=6` |
| `useSpecialties` | `GET /api/v1/specialties` |
| `useCreateSpecialty` | `POST /api/v1/specialties` |
| `useUpdateSpecialty` | `PATCH /api/v1/specialties/{id}` |
| `useDeleteSpecialty` | `DELETE /api/v1/specialties/{id}` |
| `useDoctorMetaData` | `GET /api/v1/meta/doctor` |
| `useDoctors` | `GET /api/v1/doctor` |
| `useDoctorsAdmin` | `GET /api/v1/doctor/all` |
| `useMyDoctors` | `GET /api/v1/doctor/my-doctors` |
| `useDoctorDetails` | `GET /api/v1/doctor/{id}` |
| `useDoctorProfile` | `GET /api/v1/doctor/profile` |
| `useUpdateDoctor` | `PATCH /api/v1/doctor` |
| `useDoctorRegister` | `POST /api/v1/user/create-doctor` |
| `useSuspendOrActivateDoctor` | `DELETE /api/v1/doctor/{id}` |
| `useAiSuggestedDoctors` | `POST /api/v1/doctor/suggestion` |
| `useCreateReview` | `POST /api/v1/review` |
| `useMyReviews` | `GET /api/v1/review/my-reviews` |

### Schedules and appointments API

| Frontend function | Method and backend URL |
| --- | --- |
| `useDoctorSchedules` | `GET /api/v1/doctor-schedule/{doctorId}` |
| `useDoctorAvailableSchedules` | `GET /api/v1/doctor-schedule` |
| `useDoctorScheduledSchedules` | `GET /api/v1/doctor-schedule/scheduled` |
| `useCreateDoctorSchedules` | `POST /api/v1/doctor-schedule` |
| `useDeleteDoctorSchedules` | `DELETE /api/v1/doctor-schedule` |
| `useSchedules` | `GET /api/v1/schedule` |
| `useCreateSchedules` | `POST /api/v1/schedule` |
| `useBooking` | `POST /api/v1/appointment` |
| `useMyAppointments` | `GET /api/v1/appointment/my-appointments` |
| `useMyAppointment` | `GET /api/v1/appointment/my-appointment/{id}` |
| `useUpdateAppointmentStatus` | `PATCH /api/v1/appointment/status/{appointmentId}` |
| `useAdminAppointments` | `GET /api/v1/appointment` |
| `useJoinAppointment` | `POST /api/v1/appointment/{appointmentId}/join` |

### Patients, medical reports, and prescriptions API

| Frontend function | Method and backend URL |
| --- | --- |
| `usePatientMetaData` | `GET /api/v1/meta/patient` |
| `usePatientProfile` | `GET /api/v1/patient/profile` |
| `useUpdatePatient` | `PATCH /api/v1/patient` |
| `usePatientDetails` | `GET /api/v1/patient/{id}` |
| `usePatients` | `GET /api/v1/patient` |
| `useSuspendOrActivatePatient` | `DELETE /api/v1/patient/{id}` |
| `usePatientRecords` | `GET /api/v1/doctor/patient-records` |
| `usePatientRecord` | `GET /api/v1/doctor/patient-records/{id}` |
| `useMyMedicalReports` | `GET /api/v1/medical-report/my` |
| `useUploadMedicalReport` | `POST /api/v1/medical-report` |
| `useDeleteMedicalReport` | `DELETE /api/v1/medical-report/{reportId}` |
| `useMyPrescriptions` | `GET /api/v1/prescription/my-prescriptions` |
| `usePrescription` | `GET /api/v1/prescription/{id}` |
| `useCreatePrescription` | `POST /api/v1/prescription` |
| `useUpdatePrescription` | `PATCH /api/v1/prescription/{id}` |
| `useDownloadPrescription` | `GET /api/v1/prescription/{id}/pdf` |

### Health tips, payments, and admin API

| Frontend function | Method and backend URL |
| --- | --- |
| `useHealthTips` | `GET /api/v1/health-tip` |
| `useMyHealthTips` | `GET /api/v1/health-tip/my` |
| `useHealthTip` | `GET /api/v1/health-tip/{slug}` |
| `useCreateHealthTip` | `POST /api/v1/health-tip` |
| `useUpdateHealthTip` | `PATCH /api/v1/health-tip/{slug}` |
| `useDeleteHealthTip` | `DELETE /api/v1/health-tip/{slug}` |
| `useRecordHealthTipView` | `POST /api/v1/health-tip/{id}/view` |
| `usePatientPayments` | `GET /api/v1/payment/my-payments` |
| `usePayments` | `GET /api/v1/payment/all` |
| `useMyEarnings` | `GET /api/v1/payment/my-earnings` |
| `useGetRefunds` | `GET /api/v1/payment/refunds` |
| `useGetPaymentReviews` | `GET /api/v1/payment/reviews` |
| `useUpdatePaymentReview` | `PATCH /api/v1/payment/review/{id}` |
| `useDownloadPaymentInvoice` | `GET /api/v1/payment/{paymentId}/invoice` |
| `useAdminMetaData` | `GET /api/v1/meta/admin` |
| `useAdmins` | `GET /api/v1/admin` |
| `useCreateAdmin` | `POST /api/v1/user/create-admin` |
| `useUpdateAdmin` | `PATCH /api/v1/admin/{id}` |
| `useSuspendOrActivateAdmin` | `DELETE /api/v1/admin/{id}` |

## Authentication Flow on the Frontend

The browser uses backend-managed HTTP cookies named `accessToken` and `refreshToken`; the frontend does not write JWTs to local storage.

1. A patient submits the login form. `Login.tsx` validates email and password with React Hook Form and Zod, then `useLogin` posts to `/auth/login` through the credentialed API client.
2. The backend sets the auth cookies on a successful login. The login component shows a success toast and sends the user to the safe same-origin `redirect` query value if present; otherwise it sends the user to `/`.
3. Private layouts call `useMe()` to fetch `/user/me` and show the signed-in user's name, role label, and role navigation.
4. On requests to protected paths, `src/proxy.ts` verifies the access cookie with the configured JWT secret and checks the role against the path prefix.
5. If the access token is missing or invalid and a refresh cookie is available, the proxy calls `/auth/refresh-token`, forwards response cookies, and continues if refresh succeeds. If it cannot refresh, it clears both cookies and redirects to login with the requested path.
6. Visiting an auth route while already signed in sends the user to the role home: patient dashboard, doctor dashboard, or admin dashboard.
7. Logout calls `/auth/logout`. `useLogout` clears the TanStack Query cache when the mutation settles; the private shell navigates to `/auth/login` after success.

Registration creates a patient account only. If login responds with status 403, the login component requests an email OTP and navigates to `/auth/verify-email?email=...`. Password recovery uses separate request-link and reset-token screens. Authorization should still be enforced by the backend for every API operation; the frontend proxy controls page navigation, not data permissions.

Token refresh is implemented in the Next.js proxy for frontend page requests. The browser API helper has no 401 interceptor, so a failed direct backend API request does not trigger that proxy refresh flow by itself.

```mermaid
sequenceDiagram
  participant U as User
  participant P as Next.js proxy
  participant F as Frontend hook and API client
  participant B as Backend
  U->>F: Submit login credentials
  F->>B: POST /api/v1/auth/login (credentials included)
  B-->>F: Set accessToken and refreshToken cookies
  U->>P: Open protected route
  P->>P: Verify JWT and role
  alt Access token needs refresh
    P->>B: GET /api/v1/auth/refresh-token with refresh cookie
    B-->>P: New Set-Cookie headers
  end
  P-->>U: Render allowed route or redirect
```

## Feature-by-Feature Documentation

### Authentication and account recovery

- **Purpose:** Let patients register and let users sign in, verify their email, recover a password, and end a session.
- **User flow:** (1) A new patient registers or an existing user opens login. (2) Login validates the form and sends credentials. (3) A 403 response triggers an OTP send and opens the verification page. (4) Forgot-password submits an email; the reset page reads `token` and optional `email` from its query string. (5) Logout clears the session and returns the user to login.
- **Technical flow:** (1) Auth route pages mount the components under `src/components/auth`. (2) React Hook Form and Zod validate the input. (3) Components invoke hooks in `src/lib/hooks/useAuth.ts`, which call the credentialed API helper. (4) Backend sets or clears cookies. (5) `src/proxy.ts` verifies cookies and roles on protected page requests; the private shell loads `/user/me` and presents role-specific navigation.
- **Files:** `src/app/auth/`, `src/components/auth/Login.tsx`, `src/components/auth/Register.tsx`, `src/components/auth/VerifyEmail.tsx`, `src/components/auth/ForgotPassword.tsx`, `src/components/auth/ResetPassword.tsx`, `src/lib/hooks/useAuth.ts`, `src/lib/hooks/useUser.ts`, `src/proxy.ts`, and `src/proxyHelpers/`.
- **API endpoints:** `POST /api/v1/auth/login`, `POST /api/v1/user/create-patient`, `POST /api/v1/auth/verify-email/otp-send`, `POST /api/v1/auth/verify-email/otp-verification`, `POST /api/v1/auth/forgot-password`, `POST /api/v1/auth/reset-password?token={token}`, `POST /api/v1/auth/change-password`, `POST /api/v1/auth/logout`, `GET /api/v1/user/me`, and proxy refresh `GET /api/v1/auth/refresh-token`. See the [backend README](../doctor-sheba-sever/README.md).
- **State:** Cookies hold the session; TanStack Query holds the current-user query; OTP countdown, field values, pending state, and the submitted confirmation state are local.
- **Validation and states:** Email must be valid, OTP must be six characters, registration/reset passwords require at least eight characters with upper/lowercase, number, and special character, and reset passwords must match. Field errors are inline; API errors and success use toasts. Pending actions disable or relabel submit buttons.
- **Implementation note:** The login component honors a same-origin `redirect` query value and otherwise navigates to `/`. The proxy sends already-authenticated visitors away from auth routes to their role home.

### 1. Public home, service information, and contact

- **Purpose:** Explain DoctorSheba, show featured doctors and specialties, and provide FAQ, About, legal, and Contact information.
- **User flow:** (1) Visit the home page. (2) Use the doctor or specialty entry point, or read About, FAQ, Terms, and Privacy pages. (3) Open Contact and submit an enquiry.
- **Technical flow:** (1) `src/app/(public)/page.tsx` composes home sections and calls `getApplicationMetadata()`. (2) That helper requests `GET /api/v1/meta/app`; the featured doctor and specialty server components call the API helper directly. (3) Static pages render their matching public component. (4) `ContactForm.tsx` validates input, shows a toast, and resets the form locally.
- **Files:** `src/app/(public)/page.tsx`, `src/components/public/home/`, `src/components/public/about/About.tsx`, `src/components/public/faq/FAQ.tsx`, `src/components/public/terms/Terms.tsx`, `src/components/public/privacy/Privacy.tsx`, `src/components/public/contact/Contact.tsx`, and `src/components/public/contact/ContactForm.tsx`.
- **API and state:** Home metadata uses `getApplicationMetadata`; featured data is fetched directly from `/doctor` and `/specialties` in server components. Contact form state is local and does not leave the browser.
- **Loading/error/empty behavior:** Home metadata returns `null` on request failure. The directory/featured components have their own skeleton and empty states. Contact validation errors appear beside fields.
- **Implementation note:** The contact success message currently confirms only client-side form submission; no contact API function is implemented.

### 2. Doctor and specialty discovery

- **Purpose:** Help users find a suitable doctor and open a profile or booking route.
- **User flow:** (1) Open `/doctors`. (2) Type a name and select specialty, gender, or designation. (3) Move through result pages. (4) Choose View profile or Book on a doctor card.
- **Technical flow:** (1) `SearchDoctors` debounces text for one second and writes `searchTerm` to the URL. (2) `FilterPanel` writes filter changes to URL search parameters. (3) `DoctorsGrid` reads the parameters and passes them to `useDoctors`. (4) Query results render as cards; API pagination metadata drives the pager and page guard.
- **Files:** `src/components/public/doctors/Doctors.tsx`, `src/components/public/doctors/SearchDoctors.tsx`, `src/components/public/doctors/FilterPanel.tsx`, `src/components/public/doctors/DoctorsGrid.tsx`, `src/components/public/doctors/DoctorCard.tsx`, `src/components/shared/DoctorCard.tsx`, `src/components/shared/SpecialtyCard.tsx`, `src/hooks/UseQueryManager.tsx`, and `src/hooks/usePagination.tsx`.
- **API endpoints:** `useDoctors` → `GET /api/v1/doctor`; filters are query parameters. `useSpecialties` → `GET /api/v1/specialties`. Doctor details use `useDoctorDetails` → `GET /api/v1/doctor/{id}`. See the API tables above and the [backend README](../doctor-sheba-sever/README.md).
- **State:** Search/filter/page values are URL state; results and loading/error status are TanStack Query state.
- **Validation and states:** Search is debounced. A skeleton is shown while results load; API errors and no results use an empty-state message. Page values are constrained and corrected by `usePageGuard` when the requested page exceeds the available result pages.
- **Implementation note:** The filters are shareable because they are encoded in the URL. Specialty values are displayed as titles and passed through the `specialty` query parameter.

### 3. Symptom-checker doctor suggestions

- **Purpose:** Let a visitor describe symptoms and receive general doctor suggestions, while the UI notes that this is not a diagnosis.
- **User flow:** (1) Open the floating chat. (2) Select a sample prompt or describe symptoms. (3) Wait for suggestions. (4) Follow a suggested doctor or specialty link.
- **Technical flow:** (1) `ChatBot` stores the conversation locally and limits context to recent messages. (2) It invokes `useAiSuggestedDoctors`. (3) The hook posts to `POST /api/v1/doctor/suggestion`. (4) The response is rendered as markdown with doctor and specialty links.
- **Files:** `src/components/shared/ChatBot.tsx`, `src/lib/hooks/UseDoctor.ts`, `src/components/public/NavBar.tsx`, `src/app/(public)/layout.tsx`, and `src/components/ui/popover.tsx`.
- **API and state:** One suggestion mutation; chat messages, input, busy state, and abort controller are local component state.
- **Loading/error/empty behavior:** A typing indicator appears while waiting; the user can stop a request or clear the conversation. Request failures are shown as toast feedback. When no doctor matches suggested specialties, the UI links back to the directory.
- **Implementation note:** The component sends a bounded message context and renders the response with `react-markdown`; it does not present the result as medical diagnosis.

### 4. Health tips

- **Purpose:** Provide general educational content and let doctors manage their authored tips.
- **User flow:** (1) Browse `/health-tips`. (2) Search/filter the list and open a tip. (3) As a doctor, open My Health Tips to create, update, publish/unpublish, or delete authored tips.
- **Technical flow:** (1) Public list components read query parameters and call `useHealthTips`. (2) Detail calls `useHealthTip` and records a view with `useRecordHealthTipView`. (3) Doctor forms call create/update mutations. (4) The management screen calls delete/update mutations and refreshes query data.
- **Files:** `src/components/public/health-tips/`, `src/components/doctor/healthTips/`, `src/lib/hooks/useHealthTip.ts`, `src/hooks/UseQueryManager.tsx`, and `src/hooks/useDebounce.tsx`.
- **API endpoints:** `GET /api/v1/health-tip`, `GET /api/v1/health-tip/{slug}`, `POST /api/v1/health-tip/{id}/view`, `GET /api/v1/health-tip/my`, `POST /api/v1/health-tip`, `PATCH /api/v1/health-tip/{slug}`, and `DELETE /api/v1/health-tip/{slug}`.
- **State and validation:** URL parameters hold list filters; TanStack Query holds list/detail data; form state is local. The create schema requires title, category, and content.
- **Loading/error/empty behavior:** List and detail components use loading skeletons or page states; mutation success/errors use toasts.
- **Implementation note:** The public health-tip copy says the articles are general education and do not replace professional care.

### 5. Appointment booking and payment return

- **Purpose:** Let a signed-in user choose a doctor schedule, confirm appointment details, and continue to the backend payment session.
- **User flow:** (1) Open Book from a doctor card/profile. (2) Choose a date in the next 14 days. (3) Choose an available time. (4) Review doctor/date/time/fee and confirm. (5) Complete payment in the returned backend session; then view the success or cancel page.
- **Technical flow:** (1) `Booking` loads doctor and schedule data with `useDoctorSchedules`. (2) `getSchedulesByDate` filters slots for the selected date; step/date/slot are local state. (3) `BookingStep3` calls `useBooking`, which posts doctor and schedule IDs to `POST /api/v1/appointment`. (4) The browser navigates to the returned `session_url`. (5) Return pages load appointment details and match the payment using URL query IDs.
- **Files:** `src/app/(public)/booking/[id]/page.tsx`, `src/components/patient/booking/Booking.tsx`, `src/components/patient/booking/BookingStep1.tsx`, `src/components/patient/booking/BookingStep2.tsx`, `src/components/patient/booking/BookingStep3.tsx`, `src/components/patient/payment/Success.tsx`, `src/components/patient/payment/Cancel.tsx`, `src/lib/hooks/schedule.ts`, `src/lib/hooks/useAppointment.ts`, `src/lib/hooks/usePayment.ts`, and `src/helpers/getDateSchedules.ts`.
- **API endpoints:** Schedule lookup `GET /api/v1/doctor-schedule/{doctorId}`; booking `POST /api/v1/appointment`; payment return details `GET /api/v1/appointment/my-appointment/{id}`; invoice download `GET /api/v1/payment/{paymentId}/invoice`.
- **State:** The selected date, step, and slot are local state. The API's session URL is used for navigation. Return-page IDs live in query parameters.
- **Validation and states:** Continue from time selection is disabled until a slot is selected; booked slots are disabled. Booking load uses a skeleton; missing doctor/API errors use an empty state; submit shows a pending button and errors use a toast. Payment pages show loading skeletons and missing/error states.
- **Implementation note:** The frontend sends only the doctor and selected schedule IDs. Price, slot availability, payment processing, and confirmation must be validated by the backend.

```mermaid
sequenceDiagram
  participant U as User
  participant C as Booking components
  participant Q as Query hooks
  participant B as Backend
  participant Pay as Payment provider
  U->>C: Select date and available slot
  C->>Q: useBooking({ doctorId, scheduleId })
  Q->>B: POST /api/v1/appointment
  B-->>Q: session_url
  Q-->>C: Booking response
  C->>Pay: Navigate to session_url
  Pay-->>U: Return to payment success or cancel route
```

### 6. Patient workspace and records

- **Purpose:** Give patients a summary of upcoming care and a place to manage their health profile and records.
- **User flow:** (1) Open the patient dashboard and review upcoming care. (2) Open appointments, prescriptions, payments, or connected doctors. (3) Update health/profile details. (4) Upload or remove medical reports. (5) Download an available prescription or payment invoice.
- **Technical flow:** (1) The dashboard combines `useMe` and `usePatientMetaData`. (2) Each workspace page composes a feature component that invokes its query hook. (3) Forms invoke mutations. (4) Successful writes invalidate related query groups so lists and dashboard totals refresh.
- **Files:** `src/components/patient/dashboard/Dashboard.tsx`, `src/components/patient/appointments/Appointments.tsx`, `src/components/patient/my-doctors/MyDoctors.tsx`, `src/components/patient/health-profile/HealthProfile.tsx`, `src/components/patient/settings/Settings.tsx`, `src/components/patient/reports/Reports.tsx`, `src/components/patient/reports/UploadReportForm.tsx`, `src/components/patient/prescriptions/Prescriptions.tsx`, `src/components/patient/payments/Payments.tsx`, and the API hooks `src/lib/hooks/useUser.ts`, `src/lib/hooks/usePatient.ts`, `src/lib/hooks/useAppointment.ts`, `src/lib/hooks/useMedicalReport.ts`, `src/lib/hooks/usePrescription.ts`, and `src/lib/hooks/usePayment.ts`.
- **API endpoints:** Patient overview `GET /api/v1/meta/patient`; profile `GET /api/v1/patient/profile` and `PATCH /api/v1/patient`; appointments `GET /api/v1/appointment/my-appointments`; reports `GET /api/v1/medical-report/my`, `POST /api/v1/medical-report`, `DELETE /api/v1/medical-report/{reportId}`; prescriptions `GET /api/v1/prescription/my-prescriptions` and PDF `GET /api/v1/prescription/{id}/pdf`; payments `GET /api/v1/payment/my-payments` and invoice `GET /api/v1/payment/{paymentId}/invoice`.
- **State:** Server records are cached by TanStack Query. Filters and pagination use URL state. Health/profile form values and dialogs are local.
- **Validation and states:** Medical reports require a name and a PDF/JPG/PNG/WEBP file under 2 MB. Profile avatar validation also allows PNG/JPG/WEBP under 2 MB. Forms show field/root errors; report uploads use a pending button, toasts on success, and a root error on failure. Dashboard and list screens use skeleton, empty, and error states.
- **Implementation note:** Report uploads use `FormData`; the API helper intentionally does not set JSON `Content-Type` for these requests.

### 7. Doctor workspace

- **Purpose:** Support a doctor's day-to-day practice management.
- **User flow:** (1) Review dashboard activity. (2) Manage schedule availability and appointments. (3) Open a patient record or join a consultation when a link is available. (4) Create/update prescriptions. (5) Review feedback/earnings and maintain profile or health-tip content.
- **Technical flow:** (1) The dashboard loads `useMe` and doctor metadata. (2) Schedule and appointment tables use query hooks with URL filters. (3) Actions call status/join mutations. (4) Patient pages query doctor record endpoints. (5) Prescription and health-tip forms validate, post/patch data, then invalidate related caches.
- **Files:** `src/components/doctor/dashboard/Dashboard.tsx`, `src/components/doctor/appointments/Appointments.tsx`, `src/components/doctor/schedules/Schedules.tsx`, `src/components/doctor/patients/Patients.tsx`, `src/components/doctor/patientDetails/PatientDetails.tsx`, `src/components/doctor/prescriptions/Prescriptions.tsx`, `src/components/doctor/prescriptions/CreatePrescriptionForm.tsx`, `src/components/doctor/reviews/Reviews.tsx`, `src/components/doctor/earnings/Earnings.tsx`, `src/components/doctor/settings/Settings.tsx`, `src/components/doctor/healthTips/MyHealthTips.tsx`, and `src/components/doctor/healthTips/CreateHealthTip.tsx`; APIs live in `src/lib/hooks/UseDoctor.ts`, `src/lib/hooks/schedule.ts`, `src/lib/hooks/useAppointment.ts`, `src/lib/hooks/usePrescription.ts`, `src/lib/hooks/useReview.ts`, and `src/lib/hooks/useHealthTip.ts`.
- **API endpoints:** Overview `GET /api/v1/meta/doctor`; doctor schedules use `GET /api/v1/doctor-schedule`, `/doctor-schedule/scheduled`, and `/doctor-schedule/{doctorId}`, with `POST`/`DELETE /api/v1/doctor-schedule`; appointments use `GET /api/v1/appointment`, `PATCH /api/v1/appointment/status/{appointmentId}`, and `POST /api/v1/appointment/{appointmentId}/join`; records use `GET /api/v1/doctor/patient-records` and `/doctor/patient-records/{id}`; prescriptions use the `/api/v1/prescription` endpoints in the API table; reviews use `GET /api/v1/review/my-reviews`; earnings use `GET /api/v1/payment/my-earnings`.
- **State:** Query cache stores server records; filters/pagination are in search parameters; forms, selected appointment actions, and open dialogs are local.
- **Validation and states:** Prescription creation requires a diagnosis and at least one medication; each medication requires a name, dosage, frequency, and duration. Health-tip creation requires title, category, and content. Lists use skeletons and page states; mutation results use pending states and toast feedback.
- **Implementation note:** Appointment joining can open a backend-provided meeting link; the UI reports if a link is not available or a browser popup is blocked.

### 8. Admin workspace and management flows

- **Purpose:** Provide authorized administrators with platform-level views and management actions.
- **User flow:** (1) View dashboard metrics. (2) Open appointments, doctors, patients, schedules, payment queues, specialties, or admin users. (3) Create or edit a record, or confirm a status-changing action.
- **Technical flow:** (1) Admin pages call domain query hooks. (2) Create/update/delete actions call mutation hooks. (3) Successful writes invalidate affected query keys and show a toast. (4) Destructive or status-changing actions use confirmation dialogs where implemented.
- **Files:** `src/components/admin/dashboard/Dashboard.tsx`, `src/components/admin/appointments/Appointments.tsx`, `src/components/admin/doctors/Doctors.tsx`, `src/components/admin/doctors/CreateDoctor.tsx`, `src/components/admin/patients/Patients.tsx`, `src/components/admin/schedules/Schedules.tsx`, `src/components/admin/specialties/Specialties.tsx`, `src/components/admin/payments/Payments.tsx`, and `src/components/admin/admins/Admins.tsx`; API hooks are in `src/lib/hooks/useAdmin.ts`, `src/lib/hooks/useUser.ts`, `src/lib/hooks/UseDoctor.ts`, `src/lib/hooks/usePatient.ts`, `src/lib/hooks/useAppointment.ts`, `src/lib/hooks/schedule.ts`, `src/lib/hooks/UseSpecialty.ts`, and `src/lib/hooks/usePayment.ts`.
- **API endpoints:** Dashboard `GET /api/v1/meta/admin`; doctors `GET /api/v1/doctor/all`, `POST /api/v1/user/create-doctor`, `PATCH /api/v1/doctor`, and `DELETE /api/v1/doctor/{id}`; patients `GET /api/v1/patient`, `GET /api/v1/patient/{id}`, and `DELETE /api/v1/patient/{id}`; appointments `GET /api/v1/appointment`; admin schedules `GET`/`POST /api/v1/schedule`; specialties use `GET`/`POST /api/v1/specialties` and `PATCH`/`DELETE /api/v1/specialties/{id}`; admin users use `GET /api/v1/admin`, `POST /api/v1/user/create-admin`, `PATCH`/`DELETE /api/v1/admin/{id}`; payment queues are listed in the API table.
- **State:** Tables and summaries use TanStack Query; text/date/status filters and pagination use query parameters; dialog visibility and selected records are local.
- **Validation and states:** Doctor and admin creation forms use Zod validation. Tables show their loading/empty/error states and mutations show pending or toast feedback. Confirm dialog labels and disabled states prevent duplicate submissions while a mutation is in progress.
- **Implementation note:** Route access allows `ADMIN` and `SUPER_ADMIN`; the backend must still authorize every management endpoint.

## Reusable Components

The application-specific shared components live in `src/components/shared`. The lower-level controls in `src/components/ui` provide buttons, fields, selects, dialogs, tables, sheets, calendars, toasts, and related primitives.

| Component | Purpose | Props |
| --- | --- | --- |
| Internal `PageState`, exported `EmptyState` and `ErrorState` | Consistent empty/error page panel with optional action. | `title: string` required; `description?: string`, `actionLabel?: string`, `onAction?: () => void`, `icon?: LucideIcon`, `className?: string`. Exported variants share these props. |
| `LoadingState` | Inline accessible spinner and label. | `label?: string`, default `"Loading"`. |
| `Pager` (`Pagination.tsx`) | Pagination summary, page buttons, and page-size selector. | `meta?: PaginationMeta \| null`, `onPageChange(page)` and `onLimitChange(limit)` required; `className?`, `showSummary?` default `true`, `visiblePages?` default `3`, `limitOptions?` defaults to `[1, 2, 6, 10, 20, 50]`. |
| `StatCard` | Metric card with icon, value, optional hint and trend. | `icon`, `label`, and `value` required; `hint?`, `trend?`, `tone?` default `"primary"`. |
| `DashboardHeader` | Dashboard heading and optional action area. | `title` required; `description?`, `actions?: ReactNode`. |
| `SectionHeading` | Marketing/content section heading. | `eyebrow` and `title` required; `description?`, `align?: "left" \| "center"` default `"left"`, `className?`. |
| `DoctorCard` | Doctor summary with links to profile and booking. | `doctor: IDoctor` required. |
| `SpecialtyCard` | Specialty icon/name linked to a filtered doctor directory. | `specialty: Specialty` required. |
| `ConfirmDialog` | Async confirmation prompt with pending state. | `open`, `onOpenChange`, `title`, `onConfirm` required; `description?`, `confirmLabel?` default `"Confirm"`, `cancelLabel?` default `"Cancel"`. |
| `FormDialog` | Form shell with async submit and pending state. | `open`, `onOpenChange`, `title`, `onSubmit`, `children` required; `description?`, `submitLabel?` default `"Save"`, `cancelLabel?` default `"Cancel"`, `maxWidthClass?` default `"sm:max-w-lg"`, `submitDisabled?`. |
| `SkeletonSet` | Reusable list, card, or table loading placeholder. | `rows?` default `4`; `variant?: "list" \| "cards" \| "table"` default `"list"`. |
| `Logo` | Brand mark and optional compact/hidden wordmark. | `compact?` default `false`, `isHidden?` default `false`, `className?`. |
| `Reveal` | Animate an element once it enters the viewport. | `children` required; `className?`, `delay?` default `0`, `y?` default `16`, `as?: "div" \| "section"` default `"div"`. |
| `Stagger`, `StaggerGroup`, `StaggerItem` | Animate children in sequence as a section enters view. | `children` required; `className?`; `Stagger` also accepts `step?`, default `0.07`. |
| `AreaChartLinear` (`AreaChart.tsx`), `LineChartWithTooltip`, `PieChartWithTooltip` | Dashboard charts for values by label. | Each receives `chartProps` with `header: string`, `data: { label: string; value: T }[]`; `title?: string`. |
| `HorizantalBar` | Horizontal rating distribution bars. | `rows` required with `"1star"` through `"5star"` number values; `format?: (value: number) => string`, default `String`; `className?`. |
| `ChatBot` | Floating symptom-checker and doctor-suggestion panel. | No component props; it calls its own API hook and manages conversation state internally. |

Example:

```tsx
<StatCard
  icon={CalendarDays}
  label="Upcoming"
  value={upcomingCount}
  hint="Next 7 days"
  tone="primary"
/>
```

## Custom Hooks & Utilities

### Hooks

| Hook | Inputs | Output and use |
| --- | --- | --- |
| `useQueryManager` (`src/hooks/UseQueryManager.tsx`) | None; reads the current App Router URL. | `getQuery`, `getAllQueries`, `setQuery`, `setQueries`, and `clearQuery`; keeps filters and search state in the URL. |
| `usePagination` (`src/hooks/usePagination.tsx`) | Optional initial limit (default 10) and URL key names. | Current `page`/`limit`, setters for page/limit/filters; query values are clamped to positive values and limit to 100. |
| `usePageGuard` (`src/hooks/usePagination.tsx`) | Pagination metadata and current page/replacer. | Detects out-of-range pages and replaces the URL page with the last page. |
| `useDebounce` (`src/hooks/useDebounce.tsx`) | Value and delay (default 1000 ms). | A value updated after it stops changing for the delay. |
| `CustomDialog`, `CustomAlertDialog` (`src/hooks/useDialog.tsx`) | Controlled open state, labels, and children. | Shared controlled dialog and alert-dialog views. |

API hooks in `src/lib/hooks` wrap TanStack Query. Their domain and endpoint mapping is in [API Integration Layer](#api-integration-layer). The query hooks include `useMe`, patient/doctor/admin metadata and list/detail queries; mutation hooks create, update, delete, book, upload, download, and change statuses.

### Helpers

| File | Responsibility |
| --- | --- |
| `src/helpers/getDateSchedules.ts` | Selects schedules for a date for the booking flow. |
| `src/helpers/getSchedulesByDay.ts` | Groups schedules by day. |
| `src/helpers/getDate.ts` and `src/helpers/getDateSchedules.ts` | Date display and schedule date helpers. |
| `src/helpers/getNav.ts` and `src/constants/nav-links.ts` | Role-aware workspace navigation. |
| `src/helpers/formateBloodGroup.ts` | Formats blood-group values for display. |
| `src/helpers/formatReference.ts` | Formats reference values used by the interface. |
| `src/helpers/downloader.ts` | Creates browser downloads for blob responses. |
| `src/lib/utils.ts` | Shared class-name utility and styling helpers. |

## Forms & Validation

Forms use React Hook Form with Zod schemas in their feature components. `zodResolver` connects schemas to form state; `Controller`, `Field`, `FieldError`, and `aria-invalid` render field-level feedback. Backend errors are shown with Sonner toasts or form root errors depending on the form.

Some implemented rules:

| Form | Rules visible in the frontend schema |
| --- | --- |
| Login | Email must be valid; password is required. |
| Patient registration | Name is at least 3 characters; valid email; password is at least 8 characters and contains uppercase, lowercase, number, and special character. |
| Email verification | OTP must contain 6 characters. |
| Password reset | Password uses the registration complexity rule; confirmation must match. |
| Contact | Name required and at most 120 characters; valid email at most 254 characters; message required and at most 1000 characters. |
| Patient health profile | Gender, date of birth, blood group, height, weight, and marital status are required; height and weight must parse as numbers; health flags are booleans. |
| Medical report upload | Report name required; file required, under 2 MB, and one of PDF, JPG, PNG, or WEBP. |
| Doctor creation | Name, valid email, password, contact number, address, one or more specialties, workplace, designation, and qualification are validated. |
| Prescription | Diagnosis required and at most 500 characters; at least one medication; each medication requires name, dosage, frequency, and duration. |
| Doctor review | Rating from 1 to 5; review text from 5 to 1000 characters. |
| Health-tip creation | Title, category, and content are required. |

Schemas are feature-specific rather than centralized. Backend validation remains authoritative; frontend validation is for faster user feedback.

## UI/UX Details

- Tailwind CSS utilities and CSS variables in `src/app/globals.css` define spacing, colors, borders, radii, and chart/sidebar tokens.
- Public layouts render navigation, a floating chat panel, and a footer. Private layouts show role-aware navigation, account identity, and a responsive mobile sheet menu. Auth pages use a separate split layout.
- Loading views use skeleton components; empty and error views use shared page-state components or local equivalents.
- Sonner is mounted once in `src/app/layout.tsx`; mutations and forms use success/error/loading toasts.
- Lists and detail pages commonly show empty states; query failures surface an error message in page components or toasts.
- Layouts use responsive Tailwind classes. Doctor cards, tables, dashboard columns, and navigation adjust for smaller screens.
- `next.config.ts` allows remote images from HTTPS hosts. The doctor card uses `next/image` with lazy loading.
- Framer Motion animates auth panels, booking steps, and reveal sections. Global CSS includes a reduced-motion media rule.
- `.dark` design tokens exist in `globals.css`, but app-level activation is not wired; see TODOs.

## Performance & Best Practices

Implemented behavior found in the code:

- TanStack Query caching, stale times, retry rules, and targeted query invalidation reduce duplicate requests and refresh affected lists after mutations.
- Doctor directory and health-tip text searches use a one-second debounce; URL parameters preserve filter state.
- The Next.js image component is configured for HTTPS image sources, and doctor portraits use lazy loading.
- Home application metadata uses Next.js fetch caching with a ten-minute revalidation period.
- Some long collections use pagination; the pager shows API pagination metadata and guards invalid pages.
- Motion components use viewport entry, and global CSS respects `prefers-reduced-motion`.

No explicit route-level dynamic imports, custom bundle-splitting setup, or memoization strategy for entire pages was found. Do not assume these are implemented.

## Testing

No test files or test script were found in the frontend inventory. `npm run lint` is the available automated check defined in `package.json`. A build can be produced with `npm run build`; this README update was checked against the source inventory and endpoint usages, but no test suite was run.

## Deployment Guide

1. Configure the frontend environment variables before building. Use the production API host for `NEXT_PUBLIC_API_URL` and include `/api/v1`.
2. Set `JWT_ACCESS_TOKEN_SECRET` and `JWT_REFRESH_TOKEN_SECRET` in the server environment to the matching backend signing values. Keep them server-only; do not rename them with the `NEXT_PUBLIC_` prefix.
3. Configure the backend's allowed frontend origin to the deployed site and allow credentials, since the frontend uses cookies. See the [backend README](../doctor-sheba-sever/README.md).
4. Install and build:

   ```bash
   npm ci
   npm run build
   ```

5. Start the Next.js production server:

   ```bash
   npm run start
   ```

The repository contains no frontend Dockerfile or provider-specific deployment configuration. Deploy it to a host that supports a Node.js Next.js server. `NEXT_PUBLIC_API_URL` is embedded into the browser bundle during `next build`, so rebuild after changing it between environments. TODO: document the production host and DNS/SSL steps once the deployment target is confirmed.

## Common Issues & Troubleshooting

| Symptom | Checks |
| --- | --- |
| App fails while importing API code | Confirm `NEXT_PUBLIC_API_URL` is present in the project-root environment file and includes the backend API prefix. Restart the dev server after editing environment values. |
| API calls fail or return network errors | Confirm the backend is running, the base URL is reachable, and the URL does not duplicate or omit `/api/v1`. |
| Login works but protected routes redirect | Confirm backend cookies are accepted for the frontend origin, the backend enables credentialed CORS, and both JWT verification secrets match backend signing secrets. |
| Browser reports a CORS or cookie issue | Check backend `FRONTEND_URL`, credentialed CORS, HTTPS/SameSite settings for the deployed frontend/backend origins, and browser cookie policy. |
| Protected route redirects to login after refresh | Confirm the refresh cookie is present, `/auth/refresh-token` is available, and `NEXT_PUBLIC_API_URL` is correct. |
| Missing remote image error | Images must be HTTPS; `next.config.ts` allows HTTPS remote image hosts. |
| Production server says no build exists | Run `npm run build` before `npm run start`. |
| Node or install errors | Use Node.js 20.9.0 or later and reinstall with `npm ci` from the directory containing `package-lock.json`. |

## Possible Future Improvements

- Add screenshots and a deployed demo link.
- Add frontend tests and a test script for auth, booking, query filtering, and role redirects.
- Replace the generated `Create Next App` root metadata in `src/app/layout.tsx` with DoctorSheba title and description.
- Connect the Contact form to a backend endpoint; it currently only validates and shows a local success toast.
- **TODO: verify** whether dark mode is intended; `.dark` tokens exist and `next-themes` is installed, but no provider or theme switch is wired in the app tree.
- **TODO: verify** whether `reportError(error)` in `src/lib/query/query-client.ts` is provided outside `src`; no local implementation was found.
- **TODO: verify** whether the proxy's `/privacy` entry should match the implemented `/privacy-policy` page.
- Complete notification UI/API behavior; query-key definitions exist, but no notification feature hook or page was found.
- Add a custom not-found page if the `/not-found` navigation used by payment return components should have a branded screen.

## Author & License

- **Author:** Asraful, as listed in `package.json`.
- **License metadata:** MIT, as listed in `package.json`. No root `LICENSE` file was found; **TODO: verify** the intended license text before distributing the repository.
