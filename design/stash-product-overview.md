# Stash Product Overview

**Status:** Draft  
**Initial release:** MVP  
**Initial mountain:** Mammoth Mountain  
**Last updated:** October 24, 2026

## Product Summary

Stash is a cross-platform mobile community app for snowboarders and skiers to discover, save, and share interesting locations on mountain maps, organize with groups of riders, and find each other on the mountain.

A **stash** is a persistent location on a mountain worth knowing, remembering, or sharing. It might represent a powder area, tree run, cliff, jump, viewpoint, landmark, or another interesting place.

A **group** is a persistent collection of riders who want to share locations and organize with each other.

A **meetup** is a temporary location and time where riders intend to regroup. Meetups may be shared between individual riders or associated with a group, without requiring every group member to participate.

The initial MVP focuses on the public Stash experience at **Mammoth Mountain**, while establishing a foundation for Groups and Meetups shortly afterward.

Stash is not intended to provide navigation, terrain assessment, mountain-safety guidance, or official resort operating information.

---

## Product Promise

Help riders discover and share places worth riding, organize with their crew, and find each other on the mountain.

---

## Primary Users

- Riders exploring Mammoth who want to discover interesting places.
- Riders familiar with Mammoth who want to contribute useful locations to the community.
- Riders who want to save locations they want to remember.
- Groups of friends who regularly ski or snowboard together.
- Riders who want to find friends and regroup while on the mountain.
- Stash creators who need to update or remove their contributions.

Stash will initially be tested with a small group of friends using both iPhone and Android devices, but the product is intended to be publicly accessible and shareable from the beginning.

Early users should be able to invite or share Stash with additional riders as the community grows.

---

## Core Product Concepts

### Stashes

A Stash represents persistent geographic knowledge.

Examples include:

- Powder areas
- Tree runs
- Jumps
- Cliffs
- Viewpoints
- Landmarks
- Interesting terrain
- Other places worth remembering or sharing

Long term, Stashes should support multiple visibility levels:

- **Public** — visible to the Stash community
- **Private** — visible only to the creator
- **Group** — visible only to members of a selected group

The MVP begins with **Public Stashes**.

### Groups

Groups represent persistent collections of riders.

Groups should eventually allow riders to:

- Create a group
- Invite or add riders
- Join groups
- View group members
- Share Group Stashes
- Organize riding days
- Share Meetups
- Find participating group members while riding

Groups are a core product concept and should be introduced early after the initial Public Stash experience is functional.

### Meetups

Meetups represent temporary social intent rather than persistent geographic knowledge.

A Meetup should eventually contain concepts such as:

- Location
- Creator
- Time
- Participants
- Optional Group association
- Expiration

A Meetup may be created:

- Between individual riders
- For selected friends
- Within a Group

Creating a Meetup inside a Group does not imply that every Group member is participating.

Meetups should remain separate from the Stash model.

---

## Core Product Loops

### Discover → Locate → Inspect → Contribute

1. Open the mountain map.
2. See your current location.
3. Discover public Stashes.
4. Tap a Stash to understand what it represents.
5. Create a new Stash.
6. Publish it for other riders to discover.
7. Manage Stashes previously contributed.

This is the primary MVP loop.

### Create Group → Invite Riders → Share → Ride Together

1. Create or join a Group.
2. Invite riders.
3. Share Group-specific Stashes and information.
4. Use the Group while riding together.

Groups are an early post-MVP priority and one of the primary long-term product loops.

### Create Meetup → Share → Locate → Regroup

1. Create a temporary Meetup.
2. Choose a location and time.
3. Share it with relevant riders or a Group.
4. Riders understand the Meetup location relative to themselves.
5. Participating riders regroup and continue riding.

Meetups are an early product direction but are not required for the initial Public Stash MVP.

---

## Product Principles

### Build for the Mountain

Stash should be designed around how riders actually use phones while skiing and snowboarding.

Interactions should account for:

- Limited attention
- Outdoor conditions
- Gloves
- Short interaction windows
- Inconsistent cellular service

The map should remain the center of the experience.

### Show Value Before Requiring an Account

Anyone should be able to browse Mammoth and view Public Stashes without creating an account.

Authentication should be introduced when identity is required, such as:

- Publishing a Stash
- Managing a Stash
- Creating or joining Groups
- Participating in social functionality

### Location Is Core to the Experience

Stash is a mobile product because physical location on the mountain matters.

When permission is granted, Stash should display the rider's GPS position relative to:

- Mountain terrain
- Trails
- Lifts
- Stashes

Location functionality should remain intentionally limited during the MVP.

Stash does not initially provide turn-by-turn navigation or route guidance.

### Keep Contribution Lightweight

Creating a Stash should require only enough information for another rider to understand it.

The initial Stash model should prioritize:

- Location
- Name
- Type
- Optional description

Additional content should be introduced when actual usage demonstrates a need.

### Be Honest About What Stash Knows

Stashes are community-submitted locations.

Stash does not guarantee:

- Access
- Accuracy
- Safety
- Current conditions
- Terrain difficulty
- Resort operating status

Community information should not be presented as official resort guidance.

### Begin Narrow and Useful

The first release supports one mountain:

**Mammoth Mountain**

The product should prove that its core map and community experience is useful before expanding to additional mountains.

### Build Toward Unreliable Connectivity

Cellular service can be unreliable on the mountain.

Full offline functionality is not required for the initial MVP.

However, architectural decisions should avoid making future offline functionality unnecessarily difficult.

Future offline capabilities may include:

- Cached mountain maps
- Cached Stashes
- Downloadable mountain data
- GPS positioning without connectivity
- Offline Stash creation
- Synchronization when connectivity returns

### Anticipate Visibility Without Exposing Unfinished Features

The long-term Stash model should support:

- Public Stashes
- Private Stashes
- Group Stashes

The initial MVP should expose only Public publishing rather than showing disabled visibility options.

---

# MVP Scope

## Included

### Platform

- Cross-platform mobile application
- iOS support
- Android support

### Mountain Map

- Mammoth Mountain map
- Useful Mammoth trail and lift representation
- Map pan and zoom
- Device location permission
- Current rider GPS position
- My Location control

### Public Stashes

- Browse Public Stashes without an account
- Seeded Public Mammoth Stashes
- Community-created Public Stashes
- Display Stashes at geographic coordinates
- Tap a Stash marker
- View basic Stash information

### Stash Creation

- Account creation and authentication when contributing
- Create a Public Stash
- Select a location on the map
- Required Stash name
- Required Stash type
- Optional short description
- Publish the Stash
- Display the newly published Stash on the map

### Basic Ownership

- Associate a Stash with its creator
- View Stashes created by the current user
- Edit basic Stash information
- Delete a Stash with confirmation

### Community Basics

- Lightweight creator display name
- Basic Report Stash experience
- Simple operational review/removal process
- Loading, empty, error, and success states for primary flows

---

## Explicitly Deferred From Initial MVP

- Private Stashes
- Group Stashes
- Group creation
- Group membership
- Group invitations
- Live friend location sharing
- Meetups
- Background location tracking
- Navigation and directions
- Nearby-Stash recommendations
- Full offline maps
- Offline Stash creation
- Offline synchronization
- Additional mountains
- Photos and video
- Difficulty ratings
- Moving a published pin
- Bookmarks and favorites
- Comments
- Ratings and likes
- Social feeds
- Rich user profiles
- Public friend discovery
- Route recording
- Ride statistics
- Weather and snow reports
- Live lift and trail status
- Advanced search
- Advanced filtering
- Recommendations
- Hazard ratings
- Dangerous/Sketchy labels
- Sophisticated moderation tooling

---

## Confirmed MVP Product Decisions

| Decision | MVP Direction |
| --- | --- |
| Product type | Public mobile community platform |
| Platform | Cross-platform mobile |
| iOS | Yes |
| Android | Yes |
| Initial mountain | Mammoth Mountain |
| Primary experience | Mountain map |
| Browse without account | Yes |
| Device GPS | Yes |
| My Location | Yes |
| Public Stashes | Yes |
| Stash visibility | Public only |
| Authentication | Required for contribution and management |
| Stash name | Required |
| Stash type | Required |
| Stash description | Optional |
| Creator identity | Lightweight display name |
| Seeded content | Yes |
| Edit own Stash | Yes |
| Delete own Stash | Yes |
| Reporting | Basic flow |
| Photos | Deferred |
| Difficulty | Deferred |
| Groups | Early post-MVP |
| Group Stashes | Early post-MVP |
| Meetups | Early post-MVP |
| Live friend location | Early post-MVP |
| Offline maps | Early post-MVP |
| Additional mountains | Deferred |

---

## Initial Stash Types

The initial type system should remain small.

Candidate types include:

- Powder
- Trees
- Jump
- Cliff
- Viewpoint
- Landmark
- Other

A Meetup should **not** be modeled as a Stash type.

Stashes represent persistent geographic knowledge.

Meetups represent temporary social intent involving riders, location, and time.

---

# Mapping Strategy

Mapping is the largest early technical uncertainty and should be validated before significant application infrastructure is built.

The Stash map needs to combine several concepts:

**Mountain geographic data + trails/lifts + GPS + Stashes**

The initial mapping approach must demonstrate that Stash can:

1. Display useful Mammoth-specific geographic information.
2. Represent Mammoth trails and lifts in a way riders understand.
3. Convert GPS coordinates into accurate map positions.
4. Display the rider's current position.
5. Display arbitrary Stash coordinates.
6. Support both iOS and Android.
7. Provide a reasonable path toward