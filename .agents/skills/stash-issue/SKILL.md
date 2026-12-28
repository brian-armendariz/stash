---
name: stash-issue
description: Use Squad to define, implement, verify, or prepare a Stash GitHub issue for closeout.
---

# Stash Issue Workflow

Follow the repository's `AGENTS.md`. Read `github-issues/prompts.md` from the repository root and apply the prompt for the requested action:

| Action | Prompt heading |
| --- | --- |
| `start <issue-number>` | Start and Define an Issue |
| `resume` | Resume and Implement |
| `squad <issue-number>` | Run an Issue Through Squad |
| `verify` | Verify and Prepare to Close |

Accept issue numbers with or without a leading `#`. If the action is omitted, infer it from the user's request or ask which action they want. For `start` and `squad`, use a ticket referenced in the request or ask for its number. For `resume` and `verify`, use the current issue in `github-issues/README.md` unless the user names a different issue.

For every action, spawn the `squad` coordinator with the resolved issue number and the requested phase. Keep the spec review and GitHub closeout boundaries described in the selected prompt.
