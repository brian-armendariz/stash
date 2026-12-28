# Work Routing

| Work Type | Route To | Examples |
|---|---|---|
| Define and specify | Product | Rider goals, acceptance criteria, and beta and field-test feedback |
| Review technical design | Architect | New subsystems or meaningful changes to APIs, persisted data, sync, shared component boundaries, or native dependencies |
| Design and implement mobile changes | Mobile | Screen and interaction design, accessibility, Expo and React Native features, and on-device data |
| Build and release the mobile app | Mobile | EAS builds and signing, TestFlight and Google Play beta distribution, and authorized app updates |
| Implement and deploy backend changes | Backend | APIs, remote persistence, migrations, service reliability, and authorized service deployments |
| Implement features across the app and backend | Full Stack | End-to-end features, API integration, and sync when in scope. Can take single-layer work when assigned |
| Verify and review | QA | Independent acceptance checks, usability checks, and iOS and Android release smoke tests |

Follow the issue lifecycle in `AGENTS.md`. The coordinator updates the working issue and its checkpoints in `github-issues/`. Use Squad memory for team decisions and lessons that apply across issues.

Parallelize independent work with distinct owners. When one task depends on another, pass the completed spec or evidence to the next owner. Update or close GitHub issues when explicitly requested.

Assign one accountable implementation owner per issue. For cross-stack features, Full Stack can bring in Backend for systems-heavy work or Mobile for platform-specific work with clearly defined ownership.

Ask Architect for a short recommendation before implementing a change with a meaningful design decision. The recommendation should identify the simplest design that meets the spec, justify any new components or dependencies, and identify what can be deferred.

For a mobile release, Mobile prepares the candidate build, QA verifies it against the release criteria, and Mobile handles authorized distribution. Product uses tester observations and QA findings to prioritize follow-ups linked to the originating issue.
