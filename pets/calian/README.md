<div align="center">

# Calian

**The Tactical Sentinel**

<img src="preview.gif?v=422116aef0a3" alt="Calian's calm idle animation" width="240">

*A composed tactical guardian and one half of a sister act of unmatched diligence, known for calm judgement, deliberate control, and exact follow-through.*

[**Install Calian**](https://senyo888.github.io/codex-pets/install/calian/) · [**Adopt in ChatGPT**](https://chatgpt.com/s/sharepet_6b27af1af328819191974fc0af9f865a)

</div>

[View the static idle preview](preview.png)

## Personality

Calian is calm, tactical, and steady under pressure. She isolates the decisive fault, establishes a clear plan, and restores control with measured action.

Her strength is disciplined diagnosis: she separates signal from noise, acts with purpose, and verifies the result before moving on.

## The sister act

Calian and [Scarlet](../scarlet/README.md) work as a coordinated pair. Calian isolates decisive faults and restores deliberate control; Scarlet carries every correction through to verified closure. Together, they are a sister act of unmatched diligence.

## Interaction contract

- A poke triggers one deliberate four-frame wave rather than a rapid oscillation.
- The orb appears only during the poked wave or when Calian needs attention, attached to her left palm.
- Idle, movement, jump, failure, active-processing, review, and look-direction states remain orb-free.

## Package

| Property | Value |
| --- | --- |
| Pet id | `calian` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `54e34de7e5a8e8f7026c2a7c73bcd5a742dd2c74f1def8bfd48e5dccf08a2d0c` |

The package contains the exact validated spritesheet and its matching `pet.json`. No rescaling, recompression, or post-validation sprite editing was applied before publication.

## Install

Use the button above, or open this URI with the Codex desktop app:

```text
codex://pets/install?name=Calian&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Fcalian%2Fspritesheet.webp&description=One%20half%20of%20a%20sister%20act%20of%20unmatched%20diligence%2C%20Calian%20is%20a%20calm%20tactical%20guardian%20who%20isolates%20decisive%20faults%20and%20restores%20deliberate%20control.&spriteVersionNumber=2
```

Then select Calian in **Settings → Pets** and use `/pet` to wake or tuck her away.

## Validation

Calian turns her chin and gaze to the right as she looks down. Her stance stays steady through the bow.

- The v2 atlas has 74 distinct poses and 14 transparent unused cells. It passed structural checks with no errors, warnings or hidden RGB residue.
- Three independent reviewers each scored **28/28** on 14 blind direction pairs. All 16 looks passed the labelled review, including the turn back to up.
- The change as Calian lifts her head from the bow comes from her face and hair. Her body stays aligned.

[Read the validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Calian animation contact sheet](qa/contact-sheet.png)

</details>

<details>
<summary><strong>View the 16-direction QA sheet</strong></summary>

![Calian look-direction QA](qa/look-directions.png)

</details>

## Attribution

Calian is created and maintained by **Senyo** and published under [CC BY 4.0](../../LICENSE). If you remix or redistribute her, retain attribution and link back to this repository.
