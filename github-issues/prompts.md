# Issue Workflow Prompts

In Codex, type `$`, select `stash-issue`, and enter an action. For example:

```text
$stash-issue start 42
$stash-issue resume
$stash-issue squad 42
$stash-issue verify
```

You can also copy the full prompt for your current stage and replace `<number>` with the GitHub issue number where it appears.

## Start and Define an Issue

```text
Start GitHub issue #<number>. Read the ticket, acceptance criteria, and relevant product docs. Create or update its file in github-issues/ and mark it as the current issue.

Record the goal, scope, dependencies, and what would count as passing each acceptance criterion. Flag any decision that materially affects the expected behavior. Stop before editing app code so I can review the spec.
```

## Resume and Implement

```text
Resume the current issue from github-issues/README.md. Read its progress file and check it against the GitHub ticket and working tree.

Continue from the recorded next action. If the spec is clear, implement it within the agreed scope. Verify each acceptance criterion you can and update the issue file with results, remaining checks, and the next action.
```

## Use Squad for a Complex Issue

```text
Use Squad on GitHub issue #<number>. Have Product clarify the requirements and QA independently identify edge cases and verification gaps. Run those reviews in parallel, then consolidate the findings in the issue file.

Once the spec is clear, hand it to Mobile for implementation. Have QA review the result against the acceptance criteria. Record the evidence and any checks that still need a device.
```

## Verify and Prepare to Close

```text
Review the current issue against every acceptance criterion. Record the evidence for each one, including which checks ran on real devices or simulators and which are still pending.

Update the local issue file and draft a short GitHub closeout comment. Leave the GitHub ticket open for my review.
```
