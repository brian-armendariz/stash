# Issue Tracking

Keep one progress file per GitHub issue in this folder. Name it `issue-<number>.md`, such as `issue-42.md`. Use the milestone field to record its milestone when assigned. The file path stays the same if the milestone changes.

Use the [issue workflow prompts](prompts.md) to start, resume, delegate, or verify a ticket.

## Current Issue

No active issue recorded.

When starting or switching issues, replace the status above with a relative link to that issue's file. Restore “No active issue recorded.” when there is no active issue.

## Issue File Template

Copy this template into the issue's file. Update the phase, verification, blockers, and next action as work progresses. Append dated checkpoints for significant decisions, phase changes, and handoffs. Keep completed files for their history.

```markdown
# Issue #N — Title

- GitHub issue: <link>
- Milestone: <name or link, if assigned>
- Phase: Define | Specify | Implement | Verify | Complete
- Branch or PR: <if applicable>
- Last updated: YYYY-MM-DD
- Goal and scope: <desired outcome, boundaries, and dependencies>
- Working spec: <expected behavior and relevant edge cases, or link to the spec>
- Verification: <each acceptance criterion, its check, and result or pending status>
- Open decisions or blockers: <what needs resolution, or none>
- Next action: <the concrete step to take when resuming, or none if complete>

## Checkpoints

- YYYY-MM-DD — <decision, result, or change in phase and any supporting link>
```
