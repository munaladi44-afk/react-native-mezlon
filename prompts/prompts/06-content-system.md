Read AGENTS.md first and follow it strictly.

Create the learning content system using hardcoded TypeScript data. Add `types/learning.ts`, `data/languages.ts`, `data/units.ts`, and `data/lessons.ts`. Define supported languages, units, lessons, activities, vocabulary, phrases, lesson goals, and AI teacher prompts for future audio-based Vision Agent lessons. Include a small beginner-friendly sample dataset for a few languages and keep it simple, typed, and easy to extend. Ensure that each language in the dataset has at least 2 lessons defined.

In `types/learning.ts`, export the following shared learning-data contract for reuse across prompt sites 07, 10, and 11:
- Language ID type (e.g., 'es' | 'fr' | 'de' | ...)
- Unit ID and Lesson ID types (stable string IDs like 'unit-1', 'lesson-1')
- LessonStatus enum or union type with values: 'locked', 'available', 'in_progress', 'completed'
- Progress shape interface with lessonId, status, completedAt (optional), and score (optional)
- Current lesson selector rule: the first lesson with status 'available' or 'in_progress' in the selected language
- Today plan rule: up to 3 lessons from the selected language that are 'available' or 'in_progress'
- Selected language value: stored as a Language ID string
- Progress storage: keyed by lessonId with LessonStatus

Ensure the language-to-unit-to-lesson relationships use these stable IDs, and that consuming screens (07, 10, 11) resolve lessons and statuses consistently via the shared interfaces.