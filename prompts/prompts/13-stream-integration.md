Read AGENTS.md first and follow it strictly.

Use the installed GetStream agent skills and the Stream docs to implement Stream audio call setup for the selected lesson flow. When a user taps a lesson, keep the existing Audio Lesson screen UI and add the ability to start, join, mute/unmute, and end an audio-only Stream call.

Use Expo API routes for Stream token generation and call creation. Do not expose Stream secrets in the Expo app. In the Expo API route handlers, authenticate the Clerk session server-side before doing any Stream work. Derive the Stream user ID from the verified Clerk session, ignoring any user ID coming from the mobile request body or query parameters. Use the authenticated Clerk user ID, selected lesson, and selected language when creating the call/session.

Preserve the existing UI and lesson data. Add clear loading, joined, error, muted, connecting, ended states and user info on audio ui.