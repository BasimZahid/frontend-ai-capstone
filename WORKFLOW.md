# FE-12 AI-Assisted Development Workflow

## Correctness

Round 1 produced a working settings form with name, email, and phone fields, required-field validation, email format validation, and a success message. Round 2 separated the form into `src/components/SettingsForm.tsx` and expanded the form model to include a bio field. The Round 2 implementation also added a Vitest configuration, making automated verification part of the workflow.

## Accessibility

Round 1 already included useful accessibility features such as labels connected to inputs with `htmlFor`, `aria-invalid`, `aria-describedby`, and a `role="status"` success message. This showed that vague AI-generated code can still produce some accessible behavior, but accessibility should still be explicitly specified and reviewed rather than assumed.

## Edge Cases

Round 1 handled empty name, email, and phone fields and rejected emails that did not match its basic email pattern. Round 2 required a more deliberate review of the form behavior and validation rather than accepting the generated implementation without verification. Future prompts should explicitly define empty values, invalid formats, validation feedback, and submit-state behavior.

## Review Effort

Round 1 was faster to generate because it used a single vague prompt and the output was accepted immediately. However, this required more manual inspection to understand whether the implementation met the requirements. Round 2 took more planning and specification up front, but the resulting structure was easier to review because the form logic was separated into its own component and testing infrastructure was added.

## AI Mistake

One important lesson was that AI output should not be treated as correct simply because the application runs. The generated implementation still needed to be inspected against the actual requirements, especially validation, accessibility, edge cases, and tests. The Git diff also showed that Round 1 already contained accessibility behavior, so it would be incorrect to claim that Round 2 introduced accessibility from scratch.

## Lessons

For future AI-assisted development, I will use precise prompts with file references, requirements, constraints, expected behavior, and a verification step. I will use a plan/explore/implement workflow for non-trivial changes, require relevant tests, and review the resulting diff before considering a feature complete. I will also maintain project-specific Cursor rules based on mistakes and lessons discovered during development.