# Issue Workflow Prompts

In Codex, type `$`, select `stash-issue`, and enter an action. For example:

```text
$stash-issue start 42
$stash-issue resume
$stash-issue squad 42
$stash-issue verify
```

You can also copy the full prompt for your current stage and replace `<number>` with the GitHub issue number where it appears.

Every action uses the Squad coordinator. The action determines which phase to run and where to stop. Follow [Squad routing](../.squad/routing.md) for technical design review and implementation ownership.

## Start and Define an Issue

```text
Have Squad start GitHub issue #<number>. Read the ticket, acceptance criteria, and relevant product docs. Create or update its file in github-issues/ and mark it as the current issue.

Have Product define the scope and QA independently review edge cases and verification gaps in parallel. Record the goal, scope, dependencies, and what would count as passing each acceptance criterion. Flag any decision that materially affects the expected behavior. Stop before editing app code so I can review the spec.
```

## Resume and Implement

```text
Have Squad resume the current issue from github-issues/README.md. Read its progress file and check it against the GitHub ticket and working tree.

Continue from the recorded next action. Route open spec questions to Product, assign implementation according to Squad routing when the spec is clear, and route acceptance verification to QA. Update the issue file with results, remaining checks, and the next action.
```

## Run an Issue Through Squad

```text
Use Squad on GitHub issue #<number>. Have Product clarify the requirements and QA independently identify edge cases and verification gaps. Run those reviews in parallel, then consolidate the findings in the issue file.

Once the spec is clear, assign the implementation owner according to Squad routing. Have QA review the result against the acceptance criteria. Record the evidence and any checks that still need a device.
```

## Verify and Prepare to Close

```text
Have Squad route verification of the current issue to QA. Review every acceptance criterion and record the evidence for each one, including which checks ran on real devices or simulators and which are still pending.

Update the local issue file and draft a short GitHub closeout comment. Leave the GitHub ticket open for my review.
```
