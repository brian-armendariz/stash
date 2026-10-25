# Stash — MVP Backlog

## MVP Goal

Build a cross-platform mobile application that allows a small group of riders to test Stash at Mammoth Mountain.

A rider should eventually be able to:

**Open Stash → see Mammoth → see their location → discover public stashes → create a stash → publish it → other riders can see it.**

Offline functionality, private stashes, groups, and meetup functionality are intentionally deferred until the core experience has been validated.

---

# P0 — Mapping Proof of Concept

## Issue 1: SPIKE — Determine Mammoth Mountain Mapping Strategy

### Goal

Prove that Stash can display a useful Mammoth Mountain map containing ski trails and lifts while accurately positioning GPS locations and Stash pins on top of it.

This spike should be completed before committing to the rest of the application architecture.

### Questions to Answer

- Where can Stash legally obtain Mammoth trail and lift geographic data?
- Is the data represented geographically or does a resort trail map need to be georeferenced?
- What mapping provider/library should Stash use?
- Can the solution support both iOS and Android through React Native?
- Can the user's GPS coordinates be displayed accurately on the mountain?
- Can arbitrary Stash coordinates be displayed on the same map?
- What options exist for caching/downloading map data for future offline use?
- What licensing/cost constraints would exist if Stash expanded to additional resorts?

### Proof of Concept

Build the smallest possible React Native screen containing:

- Mammoth Mountain map
- Ski trails and/or lifts
- Current GPS position
- One hard-coded Stash pin

No authentication, backend, database, or polished UI is required.

### Acceptance Criteria

The spike is complete when:

- Mammoth can be displayed with useful ski-specific geographic information.
- A GPS coordinate can be correctly positioned on the map.
- A hard-coded Stash coordinate can be correctly positioned on the map.
- The chosen approach works on both iOS and Android, or there is a documented path for both.
- Offline capabilities/limitations are understood.
- Data licensing and attribution requirements are documented.
- A recommended mapping approach is documented.

---

# P0 — Core Application

## Issue 2: Bootstrap Stash Mobile Application

### Goal

Establish the initial cross-platform Stash application.

### Requirements

- React Native
- TypeScript
- iOS support
- Android support
- Local development workflow
- Basic navigation structure
- Development environment documentation

### Acceptance Criteria

The application can be launched locally on both an iOS and Android target and displays the initial Stash experience.

---

## Issue 3: Display Mammoth Mountain Map

### Goal

Turn the mapping proof of concept into the first production Stash screen.

### Requirements

- Display Mammoth Mountain.
- Display available trails/lifts.
- Allow pan and zoom.
- Design the implementation so additional resorts can eventually be supported.

### Acceptance Criteria

A user opening the primary Stash experience can explore Mammoth Mountain.

---

## Issue 4: Display Current Rider Location

### Goal

Allow a rider to understand where they currently are on the mountain.

### Requirements

- Request location permission.
- Retrieve the device's current GPS position.
- Display the rider's location on the Mammoth map.
- Handle denied/unavailable location permission gracefully.

### Acceptance Criteria

When location permission is granted, the user's current position appears correctly on the mountain map.

---

# P1 — Stashes

## Issue 5: Define the Minimum Stash Model

### Goal

Define the smallest useful representation of a Stash.

Initial fields should be evaluated around:

- ID
- Name
- Latitude
- Longitude
- Creator
- Created date
- Type

Potential initial types:

- Powder
- Trees
- Jump
- Cliff
- Meetup
- Other

Visibility should eventually support Public, Private, and Group, but MVP stashes can be Public-only.

### Acceptance Criteria

The Stash model is documented and supports the public-stash MVP without unnecessarily implementing future social functionality.

---

## Issue 6: Display Public Stashes on Mammoth

### Goal

Allow riders to discover Stashes created by the community.

### Requirements

- Retrieve public Mammoth stashes.
- Render each Stash at its geographic coordinates.
- Allow a rider to tap a Stash.

### Acceptance Criteria

Public Stashes appear in the correct locations on the Mammoth map.

---

## Issue 7: View Stash Details

### Goal

Allow a rider to understand what a map marker represents.

### MVP Information

- Stash name
- Stash type
- Creator
- Location

### Acceptance Criteria

Tapping a Stash marker opens a lightweight Stash detail experience.

---

## Issue 8: Create a Public Stash

### Goal

Allow a rider to mark a location worth remembering or sharing.

### Proposed Flow

**Mammoth Map → Create Stash → Choose Location → Name Stash → Choose Type → Publish**

### Requirements

- Start creation from the map.
- Select a geographic location.
- Enter a name.
- Select a type.
- Publish the Stash publicly.
- Display the newly created Stash on the map.

### Acceptance Criteria

A rider can create a Stash and subsequently see it at the correct location on Mammoth.

---

# P1 — Accounts & Persistence

## Issue 9: Add User Authentication

### Goal

Allow Stashes to belong to actual users.

### Requirements

Investigate the simplest authentication experience appropriate for the MVP.

Support:

- Create account
- Sign in
- Sign out
- Persist authenticated session

Social authentication can be evaluated separately.

### Acceptance Criteria

A user can create an account, sign in, close/reopen Stash, and remain authenticated appropriately.

---

## Issue 10: Persist and Synchronize Public Stashes

### Goal

Allow multiple Stash users to see the same public locations.

### Requirements

- Persist Stashes remotely.
- Associate Stashes with their creator.
- Retrieve Mammoth's public Stashes.
- Ensure newly created Stashes become available to other users.

### Acceptance Criteria

User A can publish a Stash and User B can subsequently see that Stash on their Mammoth map.

---

# P2 — First Field Test

## Issue 11: Prepare Mammoth Field-Test Build

### Goal

Put Stash on real devices and use it while snowboarding.

### Test Group

Small group of friends using a mixture of:

- iPhone
- Android

### Test Scenario

1. Install Stash.
2. Create/sign into accounts.
3. Open Mammoth.
4. Confirm GPS position.
5. Find existing Stashes.
6. Create new Stashes.
7. Have another rider locate those Stashes.
8. Observe behavior as cellular connectivity changes.

### Success Criteria

The group can use Stash during an actual Mammoth day without developer intervention for the core workflow.

Capture problems and observations rather than adding features during the test.

---

# Post-MVP

Explicitly **not required for the first Mammoth field test**:

- Offline map downloads
- Offline Stash creation/synchronization
- Private Stashes
- Groups
- Group-only Stashes
- Live friend tracking
- Meetup pins/expiration
- Photos
- Comments
- Ratings
- Favorites
- Push notifications
- Additional resorts
- Social feeds

These should be reconsidered based on what we learn from using Stash on the mountain.

---

# Likely Next Milestone

## v0.2 — Offline / Mountain Mode

Once the basic Stash workflow has been validated:

**Download/cache Mammoth → retain map/trails/Stashes without connectivity → continue receiving GPS location → eventually create Stashes offline and synchronize them when connectivity returns.**