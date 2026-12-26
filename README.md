# ShelterPortal | Animal Shelter & Adoption Management System

**Jiayi Chen · University of Queensland · BISM7255 A1 & A2 · 2026**

**A1:** two-person requirements and UML modelling project. **A2:** individual Softr application prototype and reflection.

How can a shelter translate animal intake, clearance and adoption requirements into a role-based digital workflow that exposes the right records to the right users?

| UML model families in team design | Prototype role types | Configured animal statuses | Evidence views |
|:---:|:---:|:---:|:---:|
| **5** | **5** | **5** | **5** |

## 1. My contribution

- A1: contributed functional user stories and allocated use-case, activity, sequence and lifecycle modelling, focusing on animal intake, assessment, ownership clearance and public adoption eligibility.
- A2: built and refined the individual Softr prototype, configured role permissions and status filters, resolved reference-data relationships and retained the approval checks while updating application-status logic.

The team's five UML model families were use case, activity, sequence, state and class. The overall joint submission is not claimed as my sole work.

## 2. From requirements to implementation

`Intake → Assessment & clearance → Listing review → Current/public listing → Adoption`

The conceptual design also considers treatment/reassessment loops, ownership exceptions and unsuitable animals. The prototype uses five status labels: Not Fit, Pre-Listing, Current, Adopted and Removed.

[Requirements and traceability](docs/REQUIREMENTS.md) · [Selected UML modelling summaries](docs/MODELLING.md)

## 3. Original individual prototype evidence

These images are cropped directly from my original A2 recording, not recreated screenshots.

### Intake and veterinary clearance
![Animal intake form](assets/intake-form.jpg)

![Veterinary clearance queue](assets/veterinary-clearance.jpg)

### Public adoption
![Current animal listings](assets/public-listings.jpg)

![Adoption application form](assets/adoption-form.jpg)

### Role-based access
![Permission denied in Softr preview](assets/access-denied.jpg)

The permission-denied screen is evidence of a historical preview check, not a claim that all production access rules were independently audited.

## 4. Systems analysis in practice

| Design issue | Configuration decision |
|---|---|
| Inconsistent dropdown sources | Link maintained option records, filter Active choices for new submissions, retain historical selections |
| Role-specific dashboard errors | Align component visibility with underlying record-access permissions |
| Status changes and approval logic | Use related status records without dropping suitability, reference or compatibility checks |

These decisions are documented in my original individual reflection.

## 5. Interactive rule demonstration

[Download the repository](https://github.com/Jenny-624/animal-shelter-management/archive/refs/heads/main.zip), then open [demo/index.html](demo/index.html) locally. Explore roles, public listing visibility, intake, veterinary clearance and adoption approval checks using fictional animal records.

This is portfolio-added illustrative code, **not an exported version of the original Softr app** and not a production authentication system. It runs offline.

- [Rule code](demo/rules.js)
- [Automated tests](tests/rules.test.js)
- [Original evidence index](docs/EVIDENCE.md)
- [Reproduction limitations](docs/REVIEW.md)

The native joint EA model and assignment report, full recorded video and original reflection remain private; joint source release requires appropriate collaborator permission. No live service, verified deployment or production security is claimed.
