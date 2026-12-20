## ADDED Requirements

### Requirement: Recoverable controls
Controls SHALL recover without reopening the match.
#### Scenario: Missing release
- **WHEN** a finger leaves or loses capture with another finger held
- **THEN** the next pad touch moves the unit and unrelated actions remain independent

### Requirement: Passive form
The Dragon super form SHALL activate through its second skill.
#### Scenario: Threshold crossing
- **WHEN** skill conditions become true
- **THEN** enter the correct form automatically, stagger nearby opponents once and reject manual switches

### Requirement: Contact feedback
Melee SHALL show its sweep and allow reactions according to the hit.
#### Scenario: Whip free aim
- **WHEN** aiming away from lock
- **THEN** render and collide along the aimed direction with longer hit stun on contact

### Requirement: PVP stages
Released rooms SHALL list only verified versus stages.
#### Scenario: Random pick
- **WHEN** a player starts a random match
- **THEN** the picked terrain comes from the verified pool
