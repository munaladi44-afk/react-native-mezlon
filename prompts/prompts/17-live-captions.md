Read AGENTS.md first and follow it strictly.

Use the installed skills for stream and vision agents and implement realtime live captions in the Audio Lesson screen for both the AI teacher's speech and the user's speech, as they happen. Display a clear notice before speech processing starts informing users that captions are active.

Treat all captions (both AI teacher and user speech) as transient by default: never log or persist caption data, and clear all captions when the call ends. Ensure the caption lifecycle in the Audio Lesson caption state enforces these privacy rules throughout the session.