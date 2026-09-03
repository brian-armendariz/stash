# Stash Decisions and Roadmap

**Status:** Living document  
**Last updated:** August 11, 2026

This document records product decisions, unresolved questions, and future ideas. It is intentionally separate from engineering architecture and implementation planning.

## How to use this document

- Move a question from **Open decisions** to **Decision log** when resolved.
- Record the reason, not only the outcome.
- Add newly discovered ideas to **Future backlog** rather than expanding the MVP automatically.
- Revisit a deferred feature only when user evidence or an MVP limitation justifies it.
- Treat dates as decision dates, not delivery commitments.

## Decision log

| Date | Area | Decision | Reason / implication |
| --- | --- | --- | --- |
| 2026-08-11 | Initial market | Start with Mammoth Mountain only | Keeps content, map behavior, and product learning focused. |
| 2026-08-11 | Public access | Anyone can browse without an account | Users can experience the core value before being asked to register. |
| 2026-08-11 | Visibility | MVP supports public stashes only | Private and group visibility would add product complexity before the public discovery loop is validated. |
| 2026-08-11 | Required content | Name and type are required; description is optional | Provides enough context while keeping contribution lightweight. |
| 2026-08-11 | Published location | Creators cannot move a published pin | Avoids high-impact accidental changes and simplifies the first management experience. Delete and recreate is the temporary remedy. |
| 2026-08-11 | Difficulty | Defer difficulty | A community difficulty label may imply a safety assessment and is not required for the first discovery loop. |
| 2026-08-11 | Media | Defer photos and videos | Media adds upload, storage, moderation, and mountain-connectivity scope. |
| 2026-08-11 | Creator identity | Use a lightweight display name without a full profile | Supports understandable attribution without turning the MVP into a social network. |
| 2026-08-11 | Trust | Design a basic Report Stash experience | Public user-generated locations require a way to flag unsafe, inaccurate, duplicate, or abusive content. |
| 2026-08-11 | Initial content | Seed researched public Mammoth hot spots | Prevents an empty-map launch and establishes examples of useful contributions. |

| 2026-08-16 | Authentication & Display-name | Email magic-link (passwordless) for MVP; collect display name at signup | Chosen for low friction on mobile and reduced password handling; social logins deferred. Display name collected at signup to ensure attribution without a full profile.
| 2026-08-11 | Device location | Defer location services and live rider positioning | Not required for public map discovery or manual stash placement; deserves a later, dedicated experience. |

## Open decisions

### P0 — Resolve before finalizing the MVP product specification

The authentication method and display-name collection decisions were resolved on 2026-08-16 (see Decision log): use email magic-link for MVP and collect display name at signup.

#### Initial stash taxonomy

**Question:** Which types are available when creating a stash?

Starting candidate set:

- Powder
- Trees
- Cliff
- Jump
- Viewpoint
- Meetup
- Other

The final set should be mutually understandable, useful for browsing, and small enough to scan quickly.

#### Published deletion semantics

**Question:** What does Delete mean from the creator's perspective and operationally?

Candidate directions:

- Permanently delete immediately
- Remove publicly while retaining a recoverable internal record

The user-facing experience can still say the public stash will be removed even if operational recovery is retained.

#### Published deletion semantics, reporting access, and seeded content ownership (resolved)

Decisions (2026-08-16):

- Deletion semantics: When deleting a published stash, the creator may choose between permanently deleting the stash immediately or removing it from public view while retaining a recoverable internal record (soft-delete). The UI should present a clear choice with confirmation and explain recovery policies.
- Reporting and access: Reports will be collected through the app and viewable by an administrator account. Reporters do not need an account to submit a report (to reduce friction), but authenticated reports may provide stronger abuse signals. Reports should be routed to an admin moderation queue for review and action; reviewer actions include hide, mark resolved, request more info, and escalate.
- Seeded content: Seeded entries will be labeled **Added by Stash**. Only administrators may edit or delete seeded content; research sources and review dates should be tracked internally (e.g., in an admin dashboard or metadata store). Do not create fake community identities for seeded content.

#### Manual pin-placement interaction

**Question:** How does a creator select an exact map location?

Candidate directions:

- Tap the map to place or move a pin
- Move the map beneath a fixed center pin

A centered pin may offer better precision on a phone, while tapping may be more immediately familiar. This should be evaluated with low-fidelity interaction mockups.

### P1 — Resolve before public launch

#### Safety-language placement

Decide where the community-submitted disclaimer appears and how often it should be repeated without making the app feel alarmist.

#### Seed-content launch target

Define an initial target for the number, variety, and map coverage of researched Mammoth stashes. The target should serve a useful experience, not an arbitrary metric.

#### Duplicate handling

Decide whether MVP creation merely permits nearby duplicates, warns the creator about nearby stashes, or relies entirely on reporting and manual review.

#### Content limits

Set product-level expectations for name and description length, supported text, and inappropriate content. Exact enforcement belongs to later engineering work.

#### Date presentation

Decide whether stash details show created date, last-updated date, both, or neither. Dates should help users assess information without suggesting current mountain conditions.

## Explicit MVP non-goals

- Live navigation or route guidance
- Safety certification or terrain verification
- Device location or rider tracking
- Private personal storage
- Group coordination
- Social networking
- Real-time mountain conditions
- Comprehensive coverage of every mountain
- Offline-first operation
- Rich media creation
- Reputation or gamification systems

## Future backlog

These ideas are intentionally uncommitted and unordered.

### Visibility and social

- Private stashes
- Riding groups
- Group-only stashes
- Sharing with friends
- Public creator profiles
- Comments, likes, ratings, and reputation

### Discovery

- Additional mountains
- Stash filters
- Search
- Bookmarks or saved stashes
- Personalized recommendations
- Nearby stashes

### Maps and location

- Device location permission
- Live rider position
- My Location control
- Create from current location
- Navigation or directions
- Route recording
- Multi-point routes or geographic areas

### Offline

- Offline mountain maps
- Offline stash access
- Offline stash creation
- Conflict handling and later synchronization

### Rich content

- Photos and videos
- Difficulty labels
- Tags
- Current-condition reports
- Visit history

### Moderation and operations

- In-app moderation dashboard
- Creator notifications
- Appeals
- Duplicate merging
- Automated trust signals
- User-facing version or edit history

## Research and validation starters

These are product-learning activities, not engineering tasks.

### Seed-content research

- Identify publicly documented Mammoth hot spots suitable for launch.
- Capture the public source, proposed name, type, location confidence, and a short neutral description.
- Exclude locations that are secret, sensitive, or irresponsible to publicize.
- Review seeded content with riders familiar with Mammoth.

### Low-fidelity interaction tests

- Compare tap-to-place with move-map-under-pin placement.
- Test whether users understand public browsing without an account.
- Test whether the transition from Create Stash to authentication preserves intent.
- Test whether users understand that Stash is informational rather than navigation.
- Test whether name, type, and optional description feel sufficient to understand a stash.

### Content taxonomy review

- Ask Mammoth riders to categorize several representative locations.
- Look for categories that overlap or need explanation.
- Prefer a smaller comprehensible taxonomy over exhaustive terrain labels.

## Readiness gates

### Ready to create product epics when

- P0 decisions are resolved.
- Each primary flow has an agreed happy path and MVP boundary.
- Supporting reporting behavior has an owner and operational destination.
- The seed-content approach and quality bar are documented.

### Ready to begin public launch planning when

- P1 launch decisions are resolved.
- Seeded content has been researched and reviewed.
- Safety and reporting copy is approved.
- The complete browse, view, create, manage, and report experience has been validated at a product level.

## Suggested future planning artifacts

Create these only after the product decisions above are stable:

- MVP epics organized by user outcome
- Per-flow acceptance criteria
- Screen inventory and low-fidelity wireframes
- Content and moderation operations guide
- Seeded Mammoth stash catalog
- Launch learning plan and success measures

## Related documents

- [Product Overview](./stash-product-overview.md)
- [Primary User Flows](./stash-user-flows.md)
