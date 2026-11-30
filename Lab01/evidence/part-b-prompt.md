## Goal

Build a simple single-page Team Board application that allows a small team to create tasks and move them between To do, Doing, and Done.

## Context

This is a university learning exercise for a team of 4–5 students.

The application should be simple to run, understand, maintain, and demonstrate.

No login or backend is needed.

## Constraints

- Use React + Vite + TypeScript.
- Use localStorage for data persistence.
- Use plain CSS.
- Do not use an external UI library.
- Do not use a backend or database.
- Keep the implementation to a maximum of 5 source files.
- Avoid unnecessary dependencies.
- Keep the architecture simple.
- Configuration files are separate from application source files.

## Functional Requirements

1. Display three columns:
   - To do
   - Doing
   - Done

2. Allow users to create tasks.

3. Each task must contain:
   - Unique ID.
   - Title: required, maximum 80 characters.
   - Assignee: optional.
   - Created date.
   - Status.

4. Newly created tasks default to To do.

5. Allow tasks to move between the three status columns.

6. Save task data to localStorage.

7. Restore task data after a page reload.

8. Reject empty or whitespace-only titles.

9. Reject titles exceeding 80 characters.

10. Provide clear validation messages.

11. Use a clean and responsive interface.

## Example

    {
      "title": "Write PRD draft",
      "assignee": "Lan",
      "status": "todo"
    }

## Steps

1. Show a short implementation plan describing the proposed files and their responsibilities.
2. Wait for my explicit approval.
3. Initialize the React + Vite + TypeScript application.
4. Implement the functionality.
5. Provide the exact commands to run the application.
6. List at least three handled edge cases.
7. Run the production build.
8. Fix actual compilation errors if necessary.
9. Report the actual implementation and verification results.