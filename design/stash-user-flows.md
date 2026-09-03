# Stash Primary User Flows

**Status:** Draft  
**Scope:** Mammoth Mountain public-stash MVP  
**Last updated:** August 11, 2026

## Shared assumptions

- Everyone can browse the Mammoth map and view public stashes without an account.
- Authentication is required to create, edit, or delete a stash.
- Public is the only supported visibility level.
- Stash name and type are required; description is optional.
- Device location services are not available in the MVP.
- Users navigate the map and place stash pins manually.
- Published pin locations cannot be moved in the MVP.
- Seeded and community-created stashes appear in the same map experience.
- Stash is informational and does not provide navigation or safety guarantees.

## Flow 1: Authentication and onboarding

### User goal

Understand what Stash offers, begin exploring Mammoth, and authenticate only when an account is needed.

### Entry points

- First app launch
- User intentionally selects Sign In
- Logged-out user selects Create Stash
- Logged-out user opens My Stashes
- Logged-out user attempts another account-required action

### Happy path: first launch

1. The user opens Stash.
2. A concise introduction explains that Stash is a community map of interesting mountain locations.
3. The user selects **Explore Mammoth**.
4. The Mammoth map opens without requiring an account.

### Happy path: authenticate from a gated action

1. A logged-out user selects an account-required action.
2. Stash explains why an account is needed.
3. The user creates an account or logs in.
4. Authentication succeeds.
5. The user returns to the action they intended to complete.

### Important screens and states

- First-use introduction
- Explore Mammoth action
- Login
- Account creation
- Forgot or reset credentials, if required by the selected authentication method
- Authentication loading
- Authentication error
- Logged-out account state
- Logged-in account state
- Session-expired state

### User decisions

- Explore without an account or sign in
- Create a new account or use an existing one
- Select a public display name at the point eventually chosen for that decision
- Accept applicable terms and community expectations

### Edge cases

- Invalid or expired credentials
- Account already exists
- Network is unavailable
- User cancels authentication
- Session expires during an account-required action
- Authentication succeeds but the intended flow cannot be restored
- User has partially entered stash information before authentication is requested

### MVP

- Browse without an account
- One uncomplicated account-creation path
- Login and logout
- Authentication gates only where necessary
- Return to the intended action after successful authentication
- Lightweight display-name support

### Deferred

- Full social profile setup
- Profile photos
- Favorite mountain selection
- Rider type or skill personalization
- Friend discovery
- Group invitations
- A detailed onboarding tutorial
- Unnecessary additional authentication methods

### Product notes

- Do not require a username, profile photo, skill level, home mountain, or riding preferences merely to begin browsing.
- The exact authentication method and when the display name is collected remain open.

---

## Flow 2: Exploring Mammoth

### User goal

Discover interesting public locations at Mammoth and decide which stashes to inspect.

### Entry points

- Explore Mammoth from first-use onboarding
- Default returning-user app launch
- Return from stash details
- Return after publishing a stash

### Happy path

1. The user opens the Mammoth map at a useful mountain-wide position.
2. Seeded and community-created public stash markers load.
3. The user pans and zooms around the mountain.
4. The user taps a marker.
5. A lightweight preview shows the stash name and type.
6. The user opens the full stash details.
7. Closing details returns the user to the same map position.

### Important screens and states

- Mammoth map with public markers
- Selected-marker preview
- Map loading
- Stash-data loading
- Empty visible map area
- Initial no-content state, if seed content is unavailable
- Map-loaded/stashes-failed state
- Stashes-loaded/map-failed state
- General offline or network-error state
- Dense or overlapping markers

### User decisions

- Which part of Mammoth to explore
- Which stash to inspect
- Whether to open complete stash details
- Whether to begin creating a stash

### Edge cases

- No stashes are visible in the current map area
- Multiple stashes occupy nearly the same position
- Seeded content fails to load
- A marker references a deleted or unavailable stash
- The user is physically far from Mammoth, which does not change map behavior
- The device has no connection
- The user returns from details after the map data has changed

### MVP

- Mammoth map
- Seeded and community public markers
- Pan and zoom
- Marker selection
- Name-and-type preview
- Full details navigation
- Preserve map position after closing details
- A control that returns to a useful Mammoth-wide view if needed

### Deferred

- Device location permission
- Live rider position
- My Location or recenter-on-user controls
- Nearby stashes
- Mountain switching
- Offline maps
- Directions or route navigation
- Lift and trail status
- Weather and snow reports
- Advanced search or recommendations
- Filters until content density proves they are necessary
- Complex clustering until marker density proves it is necessary

---

## Flow 3: Creating a public stash

### User goal

Mark an interesting Mammoth location and give other riders enough information to understand it.

### Entry points

- Primary Create Stash action on the map
- Empty-state action from My Stashes
- Future entry points should return to the same creation flow

### Happy path

1. The user selects **Create Stash**.
2. If logged out, the user authenticates and returns to creation.
3. Stash enters manual location-placement mode on the Mammoth map.
4. The user pans and zooms to select a location.
5. The user confirms the pin position.
6. The user enters a required name and type and an optional description.
7. The user reviews that the stash will be publicly visible.
8. The user publishes the stash.
9. Publishing succeeds and the new stash opens on the map.

### Important screens and states

- Creation entry state
- Manual location-placement mode
- Location confirmation
- Stash information form
- Public-publishing explanation or review
- Validation errors
- Publishing progress
- Publish success
- Publish failure
- Cancel confirmation or unsaved-work warning
- Location-outside-supported-area state

### User decisions

- Exact map position
- Stash name
- Stash type
- Whether to add a description
- Whether the stash is ready to publish publicly
- Whether to discard unfinished work

### Edge cases

- The pin is outside the supported Mammoth area
- The creator chooses an inaccessible or inaccurate position
- A nearby or duplicate stash already exists
- The network disconnects before or during publication
- The user exits with unsaved information
- Name or type is missing
- Text is excessively long or inappropriate
- The creator is physically far from Mammoth; creation remains manual
- Publishing succeeds but the success view fails to load
- The session expires during creation

### MVP

- Manual map-based location selection
- Clear location confirmation
- Required name
- Required type
- Optional description
- Public visibility presented as a fixed fact, not a selector
- Basic validation and text limits
- Publish progress, success, and recoverable failure states
- Cancel and unsaved-work handling
- Prevention of obviously out-of-bounds positions

### Deferred

- Device location-based placement
- Private and group visibility controls
- Photos and videos
- Difficulty
- Multiple pins, routes, or geographic areas
- Offline drafts and synchronization
- Tags
- Condition reporting
- Automatic duplicate merging
- Editing a published pin's location

### Product notes

- The exact placement interaction remains open: tap the map or move the map beneath a fixed center pin.
- Creation should separate precise location selection from the information form.
- If a creator selects the wrong published location, the MVP remedy is to delete and recreate the stash.

---

## Flow 4: Viewing a stash

### User goal

Understand what a public location is and where it appears on the Mammoth map.

### Entry points

- Map marker preview
- My Stashes
- Publish-success state
- A future shared link

### Happy path

1. The user taps a map marker.
2. A preview identifies the stash by name and type.
3. The user opens the full details.
4. The detail view shows the name, type, optional description, map context, creator attribution, and relevant date information.
5. The user returns to the previous map position.

### Important screens and states

- Marker preview
- Full stash details
- Map context for the selected point
- Missing-description state
- Loading state
- Details-loading failure
- Deleted or unavailable stash
- Owner actions
- Non-owner actions
- Reporting entry and confirmation

### User decisions

- Whether to open complete details
- Whether to return to the map
- Whether to report the stash
- If the owner, whether to edit or delete it

### Edge cases

- The stash was deleted after its marker loaded
- Description is absent
- Creator attribution is unavailable
- A seeded stash has different ownership from community content
- The location appears inaccurate, unsafe, or misleading
- Names or descriptions approach allowed length limits
- The user has poor or no connectivity

### MVP

- Name
- Type
- Optional description
- Location in map context
- Lightweight creator attribution
- Creation or update date if it is useful and understandable
- Owner actions when applicable
- Entry to the reporting flow
- Preserve map context when closing details
- Concise community-submitted safety framing

### Deferred

- Difficulty
- Comments
- Ratings and likes
- Conditions and recent reports
- Photo galleries
- Directions
- Social profiles
- Visit history
- Bookmarks
- Rich sharing
- Similar-stash recommendations

---

## Flow 5: Viewing and managing My Stashes

### User goal

Find previously contributed stashes and correct or remove their information.

### Entry points

- My Stashes navigation item
- Owner actions on stash details
- Publish-success state

### Happy path: view and edit

1. An authenticated user opens **My Stashes**.
2. A simple list shows the user's public stashes.
3. The user selects a stash.
4. The stash details open.
5. The user selects **Edit**.
6. The user updates the name, type, or description.
7. The user saves the changes.
8. The updated public details appear.

### Happy path: delete

1. The owner selects **Delete Stash**.
2. Stash explains that the public marker will be removed.
3. The owner confirms deletion.
4. The stash disappears from My Stashes and the public map.

### Important screens and states

- My Stashes list
- No-stashes empty state
- Loading state
- Failed-to-load state
- Owner stash details
- Edit form
- Saving progress
- Save failure
- Delete confirmation
- Delete progress and failure
- Deleted or moderated stash
- Expired-session state

### User decisions

- Which stash to open
- What information to edit
- Whether to discard unsaved changes
- Whether to permanently remove a public stash

### Edge cases

- The user has no stashes
- A stash was removed through moderation
- Changes fail to save
- The stash changes on another device before saving
- The session expires
- Delete succeeds but the list or map has stale data
- The user wants to change the pin location, which is unavailable in the MVP

### MVP

- List stashes created by the authenticated user
- Useful empty state linking to Create Stash
- Open stash details
- Edit name, type, and description
- Keep the published location read-only
- Delete with explicit confirmation
- Clear loading, success, and error feedback

### Deferred

- Drafts
- Archived stashes
- Private and group sections
- View analytics
- Bulk management
- Ownership transfers
- Collaborative editing
- User-facing version history
- Restoring deleted stashes unless needed operationally

---

## Supporting flow: Reporting a stash

Reporting is a supporting trust flow rather than one of the five primary product loops, but it must be designed before public launch.

### User goal

Notify Stash that a public location is inaccurate, duplicate, unsafe or misleading, inappropriate, or otherwise problematic.

### Entry point

- Report Stash action in stash details

### Proposed happy path

1. The user selects **Report Stash**.
2. If reporting requires authentication and the user is logged out, the user authenticates and returns to the report.
3. The user chooses a reason.
4. The user optionally provides an explanation.
5. The user submits the report.
6. Stash confirms receipt without promising a specific resolution.

### Candidate reasons

- Incorrect location
- Duplicate
- Unsafe or misleading
- Inappropriate content
- Other

### Important screens and states

- Report reason selection
- Optional explanation
- Submission progress
- Submission success
- Submission failure
- Already-reported state, if needed

### MVP

- Clear reporting entry
- Small, understandable reason set
- Optional explanation
- Confirmation that the report was received
- A defined operational destination and reviewer

### Deferred

- Automatic removal
- Public report counts
- Reporter-to-creator messaging
- Appeals
- Full in-app moderation dashboard
- Reputation scoring

### Open questions

- Must a reporter be authenticated?
- Who reviews reports?
- What actions can a reviewer take?
- What constitutes resolved?
- Is the creator notified when content is changed or removed?

## Shared experience requirements

Every primary flow should account for:

- Loading without appearing frozen
- No-content states with a useful next action
- Network failure with a retry path where appropriate
- Session expiration during an authenticated action
- Clear success confirmation after a mutation
- Preservation of map context when moving between map and details
- Accessible labels, touch targets, and text contrast
- Copy that distinguishes community information from official navigation or safety guidance

## Related documents

- [Product Overview](./stash-product-overview.md)
- [Decisions and Roadmap](./stash-decisions-and-roadmap.md)
