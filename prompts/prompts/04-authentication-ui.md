Read AGENTS.md first and follow it strictly.

Implement the Sign Up screen exactly as shown in the attached design. Then create a matching Sign In screen using the same layout and visual style, but with sign-in copy and no password field. Both screens should use email-based passwordless authentication with a six-digit verification code, and social auth UI only. 

Update onboarding so pressing Get Started navigates to the Sign Up screen. 

When the main Sign Up or Sign In button is pressed, request the email code from Clerk first. Only after Clerk confirms the email code request succeeds, open the verification modal saying the user has received an email and should enter the verification code.

The code should be 6 digits, use the number pad, keep the modal above the keyboard, and automatically trigger submission when the sixth digit is entered. Keep the modal open until Clerk confirms the code is verified and the session is finalized. On successful verification, navigate to the home route (/). If the code is invalid or expired, show an error message in the modal and allow the user to retry without closing the modal.

@prompt_material/03-auth-screen.png