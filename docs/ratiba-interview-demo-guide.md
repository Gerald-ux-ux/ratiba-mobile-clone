# Ratiba Mobile — Interview Demo Guide

## Short description for the application

> **Ratiba is a mobile-first healthcare shift-coordination prototype.** It gives healthcare professionals a place to review their upcoming work, see shift details and colleagues, and begin shift-change workflows. It also walks a new user through setting up personal and professional details before they use the main app.

## What problem Ratiba is exploring

Healthcare workers may need to coordinate shifts across hospitals, branches, departments, and colleagues while also keeping their professional details available to an organization. Ratiba explores bringing those tasks into one mobile experience:

- **Schedule visibility:** see a simple day-by-day view of work, including time, location, department, and shift status.
- **Shift coordination:** open a shift, see who is working, and explore drop/swap paths.
- **Professional setup:** capture basic details and a healthcare profession, specialty, and registration number.
- **Work information:** provide a home for records, documents, timesheets, and earnings.

These are the product goals represented by the prototype, not a claim that every workflow is connected to a production service.

## Suggested 4–6 minute walkthrough

### 1. Sign in

1. Launch the app and land on **Log in**.
2. In mock mode, enter a valid-looking email (for example `demo.interview@example.com`) and a password of at least four characters (for example `RatibaDemo1`).
3. Tap **Log in**.
4. A user without a saved professional profile is routed to onboarding. A returning signed-in session opens Home when the app is restarted.

Mock login does not authenticate against a real server; it accepts non-empty credentials that pass the form validation.

### 2. Show onboarding

1. On the welcome screen, tap **Add profession**.
2. On **Basic details**, enter a sample national ID and location, choose a date of birth, and tap **Next**.
3. On **One last step**, use the selectors in sequence:
   - Industry: **Healthcare**
   - Profession type: **Clinical**
   - Medical personnel: **Nurse**
   - Specialty: **General Nursing**
   - Sub-specialty: **Adult Care**
4. Enter a sample registration number (at least four characters) and tap **Save**.
5. On **Industry Setup Complete**, briefly review the details and tap **Go Home**.

The options above come from the local mock dataset. If the flow has already been completed for the current mock user, sign out from **Account** and use a new email to see the first-login onboarding again.

### 3. Walk through Home

1. Point out the greeting and the shift count card.
2. Explain the two **Today’s shifts** cards: they show sample status, day type, hours, department, facility, and colleague count.
3. Tap a shift card to open its details.
4. Expand the people section to show the colleague list. You can open **Swap shift** to show the colleague picker, or **Drop shift** to show its confirmation dialog.
5. Return to Home and point out **Tomorrow’s shifts** and the **Summary** cards.

The shift cards and summary are demo data. The **Book now** card is currently visual-only; it does not book a shift.

### 4. Show the main navigation

- Tap **Shifts** in the bottom tab bar to see the date-grouped schedule.
- Tap **Chats** to show the current placeholder screen.
- Tap **Account** to show account shortcuts.
- From Account, open **Profile**, **Documents**, **Records**, **Timesheet**, or **Earnings**. These screens demonstrate intended product surfaces and mostly use static sample content.

The hamburger menu also exposes **My records**, **Swapped shifts**, and **Rejected shifts**. From the Shifts screen, its menu includes **Pending** and the shift-specific day/month options. Day/month actions are placeholders at present.

## What is and is not live

- **Mock API mode:** enable with `EXPO_PUBLIC_USE_MOCK_API=true` in `.env`. The local mock adapter covers sign-in, registration, selected account/onboarding calls, and professional option lists.
- **Local shift fixtures:** Home and the Shifts tab use locally defined sample shifts, not a live schedule.
- **Static screens/data:** summary figures, pending/rejected/swap examples, records, and earnings are presentation data.
- **Prototype interactions:** shift details and modal/navigation flows can be demonstrated, but booking, check-in, and server-side shift changes are not persisted to a real backend.
