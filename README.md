# Ratiba Mobile

Ratiba is a mobile prototype for healthcare shift visibility and workforce coordination. It brings a clinician's schedule, professional onboarding, and account tools into one app. The demo focuses on helping staff see when and where they are working, review shift details, and explore shift-change workflows.

## What the demo includes

- Sign up and sign in screens
- First-login onboarding for personal and professional details
- A home dashboard with today's and tomorrow's sample shifts
- Shift details, colleague lists, and drop/swap interface flows
- Account, profile, records, documents, timesheet, and earnings screens

This is a frontend prototype. API responses and much of the displayed content are mocked or static; actions such as booking and check-in are not connected to a live scheduling backend.

## Run locally

1. Install dependencies with `npm install`.
2. Set `EXPO_PUBLIC_USE_MOCK_API=true` in `.env` (see [.env.example](./.env.example)).
3. Start Expo with `npx expo start` and open the project in your configured Expo runtime.

In mock mode, sign in with any valid email and a password of at least four characters. A profile that has not completed onboarding is sent through the onboarding flow; a saved session returns to Home on app restart.

## Interview demo

See the [Ratiba interview demo guide](./docs/ratiba-interview-demo-guide.md) for a product overview, a click-by-click walkthrough, demo credentials guidance, and notes on mocked functionality.
