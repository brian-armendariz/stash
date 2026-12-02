---
name: stash-issue
description: Run Stash's issue workflow to define a GitHub ticket, resume implementation, delegate a complex issue to Squad, or verify a ticket for closeout.
---

# Stash Issue Workflow

Follow the repository's `AGENTS.md`. Read `github-issues/prompts.md` from the repository root and apply the prompt for the requested action:

| Action | Prompt heading |
| --- | --- |
| `start <issue-number>` | Start and Define an Issue |
| `resume` | Resume and Implement |
| `squad <issue-number>` | Use Squad for a Complex Issue |
| `verify` | Verify and Prepare to Close |

Accept issue numbers with or without a leading `#`. If the action is omitted, infer it from the user's request or ask which action they want. For `start` and `squad`, use a ticket referenced in the request or ask for its number. For `resume` and `verify`, use the current issue in `github-issues/README.md` unless the user names a different issue.

Use the Squad workflow when the user requests `squad` or explicitly asks to use Squad. Keep the spec review and GitHub closeout boundaries described in the selected prompt.
