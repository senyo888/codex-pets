<div align="center">

# Bubble

**House spirit**

<img src="preview.gif?v=a550b4270ff9" alt="Bubble bobbing in the air and blinking with a smile" width="240">

*A tiny sky-blue house spirit with a windswept crest, a golden glint and a chat-bubble tail drifts along beside you.*

[**Install Bubble**](https://senyo888.github.io/codex-pets/install/floaty/) · [**Adopt in ChatGPT**](https://chatgpt.com/s/sharepet_6b1dc97960748191b95f21a1bb879ac5)

</div>

[View the static idle preview](preview.png)

## Personality

**The quiet companion**

Bubble’s idea of a perfect afternoon is doing separate things in the same
room. A quiet spot beside you and the occasional wave will do nicely.

This little house spirit does try to be discreet. Unfortunately, every
casual glance over your shoulder comes with a flick of the crest and a
great big sweep of the tail.

## Package

| Property | Value |
| --- | --- |
| Pet id | `floaty` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `2f58c7e74aec31ff3e9f7611702f8189357c04786bcf558d52c2b1c2f552fe28` |

The [manifest](pet.json) and [desktop spritesheet](spritesheet.webp) form the
complete package. The first six cells make up the 6.6-second idle preview.
The seventh cell holds a separate forward-facing pose. The last two rows
start with a look straight up and continue clockwise.

## Install

Use the installer above or open this link in the Codex desktop app.

```text
codex://pets/install?name=Bubble&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Ffloaty%2Fspritesheet.webp&description=A%20tiny%20sky-blue%20house%20spirit%20with%20a%20windswept%20crest%2C%20a%20golden%20glint%20and%20a%20chat-bubble%20tail%20drifts%20along%20beside%20you.&spriteVersionNumber=2
```

After installation, choose Bubble in **Settings → Pets**. Use `/pet` to wake
your companion or tuck them away.

## Validation

- The desktop sheet has 74 distinct poses and 14 transparent cells. The v2
  atlas check found no errors, warnings or colour residue in transparent pixels.
- Three independent reviewers agreed on all 28 horizontal and vertical gaze
  judgements across the 16 looks, including all four cardinal directions.
- The continuity check flagged gaps in seven poses. They fall between the tips
  of the crest. A flood fill confirmed that every gap opens to the background.

[Read the validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Bubble’s nine animation rows, neutral pose and 16 looks](qa/contact-sheet.png)

</details>

<details>
<summary><strong>Compare the look directions</strong></summary>

![Bubble facing forward, then looking clockwise from straight up](qa/look-directions.png)

</details>

## Attribution

**Senyo** directed Bubble’s original design. Codex drew and animated Bubble
with custom code. Credit [Bubble by Senyo](https://github.com/senyo888/codex-pets/tree/main/pets/floaty)
under [CC BY 4.0](../../LICENSE).
