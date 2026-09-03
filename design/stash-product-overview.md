# Stash Product Overview

**Status:** Draft  
**Initial release:** MVP  
**Initial mountain:** Mammoth Mountain  
**Last updated:** August 11, 2026

## Product summary

Stash is a mobile app for snowboarders and skiers to discover and contribute interesting locations on mountain maps.

A **stash** is a saved point on a mountain. It might represent a powder area, tree run, cliff, jump, viewpoint, meetup location, or another place worth knowing about.

The MVP is a community map of **public stashes at Mammoth Mountain**. It is not intended to be a navigation or mountain-safety application.

## Product promise

Help riders explore interesting places at Mammoth and share useful public locations with the community.

## Primary users

- Riders exploring Mammoth who want to discover interesting places
- Riders familiar with Mammoth who want to contribute public locations
- Stash creators who need to correct or remove their submissions

## Core product loop

**Discover → inspect → contribute → manage**

1. Discover public locations on the Mammoth map.
2. Inspect a stash to understand what it is.
3. Contribute a new public stash.
4. Manage stashes previously contributed.

## Product principles

### Show value before requiring an account

Anyone can browse Mammoth and view public stashes. Authentication is introduced when an account is necessary for an action such as publishing or managing content.

### Keep contribution lightweight

Creating a stash should require only enough information for the location to be understandable: a map position, name, and type. A description is optional.

### Age restriction

- Contributors must be 18 years or older to create, edit, or delete stashes. Require an age confirmation during account creation and consider lightweight verification where appropriate to comply with applicable laws and platform policies.

### Be honest about what Stash knows

Stashes are community-submitted locations. Stash does not guarantee access, accuracy, safety, current conditions, or terrain difficulty.

### Begin narrow and useful

The MVP supports one mountain and one visibility level. Seeded public content will prevent the initial experience from being an empty map.

### Anticipate future visibility without exposing unfinished features

Private and group stashes are part of the long-term concept, but the MVP presents public publishing directly rather than showing disabled or nonfunctional visibility choices.

## MVP scope

### Included

- Mammoth Mountain map
- Public browsing without an account
- Seeded public Mammoth stashes
- Community-created public stashes
- Map pan and zoom
- Tap a marker to preview and view a stash
- Account creation, login, and logout
- Manual map-based pin placement
- Required stash name and type
- Optional stash description
- Public publishing
- Lightweight creator display name
- A list of the current user's stashes
- Editing a stash's name, type, and description
- Deleting a stash with confirmation
- A basic Report Stash experience and operational review process
- Loading, empty, error, and success states for primary flows

### Explicitly deferred

- Device location services
- Live rider position and a My Location control
- Nearby-stash suggestions
- Navigation or directions
- Difficulty ratings
- Photos and video
- Moving a pin after publication
- Private stashes
- Riding groups and group-only stashes
- Bookmarks or saved stashes
- Additional mountains
- Offline maps or stash access
- Offline stash creation and synchronization
- Comments, ratings, likes, and social feeds
- Rich profiles and friend discovery
- Route recording or drawn geographic areas
- Weather, snow reports, and lift or trail status
- Advanced search, filtering, and recommendations
- Dangerous/sketchy label and hazard flagging

## Confirmed product decisions

| Decision | MVP direction |
| --- | --- |
| Browse without an account | Yes |
| Authentication required | Contribution and management actions; exact reporting rule remains open |
| Supported mountain | Mammoth Mountain only |
| Visibility | Public only |
| Stash name | Required |
| Stash type | Required |
| Stash description | Optional |
| Creator identity | Lightweight display name; no full profile system |
| Move a published pin | Deferred |
| Difficulty | Deferred |
| Photos | Deferred |
| Device location services | Deferred |
| Reporting | Design a basic flow and simple operational process |
| Launch content | Seed researched public Mammoth hot spots |

## Seeded launch content

The initial map will be populated with researched, publicly known Mammoth locations. Candidate categories include recognizable viewpoints, terrain-park areas, well-known bowls or tree areas, meetup points, and useful landmarks.

Seeded content should:

- Be based on information appropriate for public sharing
- Avoid exposing genuinely secret or locally sensitive locations
- Be clearly owned and maintainable by Stash administrators
- Follow the same user-facing detail format as community submissions
- Be presented as informational content rather than official Mammoth guidance

The public attribution and exact administrative ownership model remain open decisions.

## Safety and trust

Recommended product language:

> Stashes are community-submitted locations, not guarantees of access, safety, conditions, or terrain difficulty.

This message should be introduced without overwhelming the experience. Candidate placements include first-use onboarding, the publishing flow, stash details, and an About or Safety screen.

Public user-generated locations need a path for reporting inaccurate, unsafe, duplicate, or inappropriate content. The MVP may use a manual review process, but ownership and resolution rules must be defined before launch.

### Security and sensitive locations

If specific areas are private, sensitive, or raise safety/privacy concerns, Stash will adopt conservative defaults and security controls: restrict visibility for flagged locations, require admin approval for publishing or removing sensitive points, support rapid reporting and takedown, consider geofence-based blurring or coarse location display, log access for abuse investigations, rate-limit submissions, and require stronger verification for elevated actions. Enforce data minimization and clear disclosure of how location data is used.

## MVP success experience

The MVP is product-complete when a new user can:

1. Open the app and understand its purpose.
2. Explore a populated Mammoth map without registering.
3. Tap a marker and understand the associated stash.
4. Create an account when they choose to contribute.
5. Manually place and publish a public stash with minimal required information.
6. Return later to edit its information or delete it.
7. Report problematic public content through a clear, lightweight experience.

## Product risks

### Content quality

Incorrect or low-value locations could reduce trust. Seeding quality content and defining a basic reporting process are launch requirements.

### Safety expectations

Map presentation may make community information feel authoritative. Copy and interaction design must avoid presenting Stash as navigation, terrain assessment, or a guarantee of safety.

### Creation accuracy

Without device location, creators must place pins manually. The placement interaction must make precise selection understandable on a phone.

### Early density

One mountain keeps the scope manageable, but a sparse map may still feel unfinished. The seed-content plan should define enough variety and coverage to make exploration useful.

## Future product direction

Future versions may introduce private personal stashes, riding groups, group-only stashes, saved stashes, additional mountains, offline access, sharing, richer content, and device location. These ideas should inform extensibility but must not add visible complexity to the MVP.

Dangerous/Sketchy Label (future): Consider a lightweight hazard flagging system where contributors or viewers can mark a stash as "Dangerous" or "Sketchy." Label behaviors to consider:

- User-facing: show a prominent visual label and short hover/preview note explaining why it was flagged (e.g., avalanche terrain, private property, hazardous drop). Allow viewers to filter out flagged stashes.
- Moderation: require a simple report reason when flagging, aggregate flags to prompt admin review, and allow admins to add or remove hazard labels after verification.
- Safety-first display: for high-risk flags, display coarse location (blurred or offset) and require additional confirmation before revealing precise coordinates.
- Trust signals: show flag counts and whether a label is community-flagged, moderator-confirmed, or admin-applied.

This feature is explicitly deferred for the MVP but should be considered early in roadmap planning because it affects safety, moderation workload, and legal exposure.

## Related documents

- [Primary User Flows](./stash-user-flows.md)
- [Decisions and Roadmap](./stash-decisions-and-roadmap.md)
