# Requirements, workflow and traceability

A1 was a two-person academic design project. My allocated modelling work focused on intake to medical clearance, ownership and temperament assessment, public listing requirements and lifecycle behaviour; the overall submission and shared design are team work. A2 was my individual implementation and reflection.

| Area | A1 design intent | A2 evidence / implementation scope |
|---|---|---|
| Intake | Capture animal details and maintain shelter ID | Animal intake form and submission shown in recording |
| Health | Document findings; assess, treat, reassess, clear | Veterinary clearance and record interface |
| Ownership and behaviour | Check ownership clearance and suitability before adoption | Design-level requirements; not all integrations are established in prototype |
| Public listings | Only eligible animals appear publicly | Current status relationship and filtered cards |
| Adoption | Capture household information and reasons for applying | Adoption application form |
| Review | Retain suitability, reference and pet-compatibility checks | Application status relationship and approval workflow described in individual reflection |
| Access control | Roles and their operational duties | Permission-denied frame and reflection on dashboard access restrictions |

The A1 conceptual workflow distinguishes health, ownership and temperament reviews and exception branches. The prototype's five configured labels (Not Fit, Pre-Listing, Current, Adopted and Removed) are a simpler implementation vocabulary, not the same as every conceptual A1 state.

## Data and rule decisions from my reflection

- **Reference data alignment:** link maintained Home Type records to profiles; Active filters limit new selections without removing historical selections.
- **Role-aware dashboards:** adoption metrics and pending applications are visible only to Staff and Administrator; the Animal Control Officer cannot retrieve application data. Page visibility does not override record-level data restrictions.
- **Approval rule preservation:** use the related Application Status record, restrict new selections to Active records, and preserve suitability, reference and compatibility checks in the approval branch.
- **Testing:** compare builder and end-user views and test separate personas. Screenshots document historical preview behaviour only, not an independent security audit.

## Scope

The offline demo illustrates selected rules with fictional data; it is new portfolio code, not an export of Softr or a reproduction of the original full app. The joint EA model and team submission are kept private pending co-author sharing permission.
