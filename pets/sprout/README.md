<div align="center">

# Sprout

**Curious seedling**

<img src="preview.gif?v=6b5524a81150" alt="Sprout's mint-green leaves lifting in a gentle idle hover" width="240">

*A mint-green seedling that greets you with a curious tilt of its leaves.*

[**Install Sprout**](https://senyo888.github.io/codex-pets/install/sprout/)

</div>

[View the static idle preview](preview.png?v=e30b7a543e32)

## Personality

Sprout says hello one leaf at a time. The first leaf lifts, the second follows
a beat later, and Sprout tips forward before bobbing back into a quiet hover.
Watch the wave for a quick blink and a smile.

Two gold glints float beside Sprout in every pose, even at rest. When Sprout
looks around, the whole face turns beneath the leaves.

## Package

| Property | Value |
| --- | --- |
| Pet id | `sprout` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `1afe0cd9d765834ffb1ef2320f3d15bae7b4f3abe6073a1166cc623fb422d7c2` |

The [manifest](pet.json) and [desktop spritesheet](spritesheet.webp) are unchanged
from the original package. The 6.6-second preview uses the six idle frames.
The separate neutral pose occupies the next cell in the first row.

## Install

Use the installer above or open this link in the Codex desktop app.

```text
codex://pets/install?name=Sprout&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Fsprout%2Fspritesheet.webp&description=A%20mint-green%20seedling%20that%20greets%20you%20with%20a%20curious%20tilt%20of%20its%20leaves.&spriteVersionNumber=2
```

Select Sprout in **Settings → Pets** and use `/pet` to wake or tuck Sprout away.

## Validation

- The v2 atlas check found 74 distinct poses, 14 fully transparent unused cells,
  zero errors, zero warnings and no RGB residue in transparent pixels.
- Independent review covered all nine animation rows and the full clockwise
  sequence of 16 looks. Three blind reviewers agreed on all 28 direction
  judgements across 14 pairs, including the four cardinal directions.
- The continuity check flagged gaps around the leaves and glints in every look.
  Flood fill at alpha thresholds 0 and 16 confirmed all gaps open to the background.
- The two gold glints are permanent character ornaments. They float on either
  side of Sprout in all 74 poses, including the neutral pose.

[Validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Sprout's nine animation rows, neutral pose and two rows of looks](qa/contact-sheet.png)

</details>

<details>
<summary><strong>View the 16 directions and face details</strong></summary>

![Sprout looking clockwise from up, with the neutral pose for comparison](qa/look-directions.png)

</details>

## Attribution

**Senyo** directed the adaptation of the original seedling artwork. Sprout was
animated and rendered in 3D with Codex.

[Sprout by Senyo](https://github.com/senyo888/codex-pets/tree/main/pets/sprout)
is licensed under [CC BY 4.0](../../LICENSE).
