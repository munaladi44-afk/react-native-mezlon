Read AGENTS.md first and follow it strictly.

Implement the Lessons screen exactly as shown in the attached design. Use the selected language from Zustand + AsyncStorage and display the matching units/lessons from the hardcoded learning data.

Allow users to select/open any lesson (no locking logic for now). The minimum lesson count requirement (at least 2 lessons per language) should be satisfied in the fixture content defined in 06-content-system.md, not extended at runtime in this UI.

Use assets from the assets folder and for each lesson selection use its respective image. If any image is missing, use a suitable placeholder from Unsplash or Picsum.

Each lesson card should still visually indicate status (completed, in progress, etc.) based on local state or mock data.

@prompt_material/06-lesson-screen.png