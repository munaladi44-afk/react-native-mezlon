Read AGENTS.md first and follow it strictly.

Study the existing auth screens and current mocked auth flow, then replace the mock behavior with real Clerk authentication using the Clerk JavaScript custom flow (signUp.create, signIn.create, and attempt* methods) by following the Clerk documentation provided below.

Keep the existing UI and navigation flow intact. Implement passwordless email-based Sign Up and Sign In with six-digit verification code handling. For social auth, implement OAuth for Google and Apple using Clerk's OAuth flow. The sign-up flow should: (1) collect email, (2) call signUp.create with email, (3) trigger email code, (4) show verification modal, (5) call signUp.attemptEmailAddressVerification with the six-digit code, (6) complete sign-up and create session. The sign-in flow should: (1) collect email, (2) call signIn.create, (3) prepare first factor (email code), (4) trigger email code, (5) show verification modal, (6) call signIn.attemptFirstFactor with the six-digit code, (7) finalize sign-in and create session. 

After successful verification/authentication, navigate to the home route (/). Implement route guards that require a loading state while Clerk's isLoaded is false, without evaluating isSignedIn during this time. Only after Clerk initialization completes (isLoaded is true), route authenticated users to / and unauthenticated users to /onboarding. 

Do not change the screen design. If there is any need, ask me before implementation

---

(Here paste the latest [**Clerk documentation**](https://clerk.com/docs/expo/getting-started/quickstart))