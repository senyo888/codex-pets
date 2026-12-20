<div align="center">

# Aetherbite

**The Bio-Digital Systems Tinkerer**

<img src="preview.gif?v=a3774afdaa8a" alt="Aetherbite's cinematic idle animation" width="240">

*Humidity Intelligence's cinematic dimensional systems tinkerer, with crystalline wings, layered articulated armour, and expressive motion.*

[**Install Aetherbite**](https://senyo888.github.io/codex-pets/install/aetherbite/) · [**Adopt in ChatGPT**](https://chatgpt.com/s/sharepet_6b27af15f4848191921ac76ccc7d38b6)

</div>

[View the static idle preview](preview.png)

## Personality

Aetherbite is energetic, resolute, and inventive. It brings a compact but dimensional presence to systems work while keeping the same practical instinct: observe carefully, explain the change, and improve the smallest useful thing first.

Its silver-and-copper frame, crystalline cyan wings, dark luminous visor, and Humidity Intelligence chest crest preserve the established identity while adding clearer depth and material separation.

## Design and motion

Aetherbite now uses cinematic dimensional spritework without changing its recognizable silhouette or state semantics.

- overlapping armour plates, recessed joints, bevels, and ambient occlusion create readable front-to-back body depth;
- polished silver, aged copper, dark visor glass, and restrained cyan emission separate the materials cleanly;
- translucent faceted wings change overlap through coherent yaw and pitch parallax;
- the helmet and visor turn together above a steady torso and wings, making each diagonal easier to read;
- directional travel retains an alternating articulated gait, while running remains focused systems work rather than literal locomotion;
- waiting, review, failure, wave, and jump states remain distinct and explainable at pet size.

## Package

| Property | Value |
| --- | --- |
| Pet id | `aetherbite` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `7b1c464eddea0761a1a6256be0c8a9af1b77fe5b0fc5c0503106942e50764a81` |

The package contains the exact validated spritesheet and its matching `pet.json`. No rescaling, recompression, or post-validation sprite editing was applied before publication.

## Install

Use the button above, or open this URI with the Codex desktop app:

```text
codex://pets/install?name=Aetherbite&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Faetherbite%2Fspritesheet.webp&description=Aetherbite%20is%20Humidity%20Intelligence%27s%20bio-digital%20systems%20tinkerer%2C%20shaped%20through%20cinematic%20dimensional%20spritework%20with%20crystalline%20wings%2C%20layered%20articulated%20armour%2C%20and%20expressive%20motion.&spriteVersionNumber=2
```

Then select Aetherbite in **Settings → Pets** and use `/pet` to wake or tuck it away.

## Validation

The helmet tips upward through the last diagonal before returning to the straight-up pose. Each leftward stride mirrors its rightward counterpart to keep the hands, feet and wings inside the frame.

- The v2 atlas has 74 distinct poses and 14 transparent unused cells. It passed structural checks with no errors, warnings or hidden RGB residue.
- Three independent reviewers each scored **28/28** on 14 blind direction pairs. All 16 looks passed the labelled review, including the turn back to up.
- The gaps between the wings and helmet stay open. The visor drops and the crest rises just below each side view while the legs and wings stay steady.

[Read the validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Aetherbite animation contact sheet](qa/contact-sheet.png)

</details>

<details>
<summary><strong>View the 16-direction QA sheet</strong></summary>

![Aetherbite look-direction QA](qa/look-directions.png)

</details>

## Attribution

Aetherbite is created and maintained by **Senyo** and published under [CC BY 4.0](../../LICENSE). If you remix or redistribute it, retain attribution and link back to this repository.
