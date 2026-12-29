# Project workflow

## Completion requirement

For each completed task, validate the changes, commit the task's files, and push
the current working branch to its configured remote. Committing and pushing are
part of completing the work unless the user explicitly requests local-only work.

- Review the diff and run checks appropriate to the change before committing.
- Stage only files and changes belonging to the task. Preserve unrelated edits.
- Keep CSS in `css/` files and JavaScript in `js/` files; do not add inline styles
  or scripts to HTML pages.
- Use a descriptive commit message and a normal push. Do not force-push or
  rewrite unrelated history.
- Verify that the push succeeded, then report the branch and commit hash.
- If validation, committing, or pushing fails, explain the blocker and the actual
  state of the work; do not report it as pushed.
