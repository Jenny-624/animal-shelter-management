# UML modelling summary

Portfolio-added simplified diagrams based on the student's documented contribution and team design goals. They are not the original Enterprise Architect models, and omit full exception paths and class-model detail.

## Use-case relationships (selected actor responsibilities)

```mermaid
flowchart LR
    S[Staff] --> I([Record intake])
    S --> O([Review ownership])
    S --> B([Assess temperament])
    V[Veterinarian] --> H([Assess health and clearance])
    S --> L([Review listing])
    A[Adopter] --> P([Browse Current profiles])
    A --> Q([Submit application])
    S --> R([Review application])
```

## Intake-to-publication activity summary

```mermaid
flowchart TD
    I[Intake record] --> H[Health assessment]
    I --> O[Ownership review]
    I --> T[Temperament assessment]
    H --> J{Review outcomes}
    O --> J
    T --> J
    J -->|Treatment or behaviour work required| R[Reassess]
    R --> J
    J -->|Ownership not clear or unsuitable| X[Do not list]
    J -->|Checks passed| C[Medical clearance and listing review]
    C --> P[Available for public adoption]
```

## Interaction summary

```mermaid
sequenceDiagram
    actor Staff
    participant System
    actor Veterinarian
    Staff->>System: Record intake
    System-->>Staff: Shelter ID
    Veterinarian->>System: Record findings
    Staff->>System: Record ownership and temperament outcomes
    alt Checks passed
        Veterinarian->>System: Confirm medical clearance
        Staff->>System: Review listing
    else Further checks required
        System-->>Staff: Keep animal out of public listing
    end
```

## Selected prototype status transitions

```mermaid
stateDiagram-v2
    [*] --> NotFit
    NotFit --> PreListing: Clearance (illustrative)
    PreListing --> Current: Publish after review
    Current --> Adopted: Adoption finalised
    NotFit --> Removed: Removal
    Current --> Removed: Removal
```

These five labels are prototype configuration states; the complete A1 conceptual lifecycle contains more states and guarded branches. The diagrams are explanatory summaries, not a claim that every transition or integration was implemented.
