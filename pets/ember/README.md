<div align="center">

# Ember

**Fireside fox**

<img src="preview.gif?v=1d9468cc3577" alt="Ember, a smiling orange fox with a teal scarf and a white-tipped tail" width="240">

*A little orange fox in a teal scarf keeps you company, with a fluffy tail curled close.*

[**Install Ember**](https://senyo888.github.io/codex-pets/install/ember/) · [**Adopt in ChatGPT**](https://chatgpt.com/s/sharepet_6b27b510bc88819196870d45ea1e86f0)

</div>

[View the static idle preview](preview.png?v=5816caf235a1)

## Personality

**The enthusiastic optimist**

Ember has a gift for making small victories feel enormous. Fixed a typo?
That calls for a leap into the air, eyes squeezed shut and a grin from
ear to ear.

When things go wrong, those ears droop in sympathy. Come review time,
Ember rests a paw against one cheek and gives your work the full
attention of a fox who suspects there’s a biscuit in it.

## Package

| Property | Value |
| --- | --- |
| Pet id | `ember` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `8ce0e3d81524b6e461d321319ba51d6bcfa24696439ecc9e669906dca4d52a1e` |

The [manifest](pet.json) and [spritesheet](spritesheet.webp) form the desktop
package. The first six cells make up the 6.6-second idle loop. The seventh
cell holds the neutral pose. The final two rows contain 16 looks in clockwise
order, starting straight up.

## Install

Use the installer above or open this link in the Codex desktop app.

```text
codex://pets/install?name=Ember&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Fember%2Fspritesheet.webp&description=A%20little%20orange%20fox%20in%20a%20teal%20scarf%20keeps%20you%20company%2C%20with%20a%20fluffy%20tail%20curled%20close.&spriteVersionNumber=2
```

Choose Ember in **Settings → Pets**. Use `/pet` to wake Ember or tuck the fox away.

## Validation

- The atlas has 74 occupied cells with 66 distinct images and 14 transparent
  cells. The v2 atlas check reported no errors, warnings or residual colour
  in transparent pixels.
- Three independent Codex reviewers agreed on all 28 blind direction judgements,
  including the four cardinal directions.
- The continuity check flagged the space between Ember’s ears in all 16 looks.
  A flood fill confirmed those gaps open to the background. Small enclosed
  gaps occur in some standard frames. Every pose forms a single connected shape.

[Read the validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Ember’s nine animation rows, neutral pose and 16 looks](qa/contact-sheet.png)

</details>

<details>
<summary><strong>Compare the look directions</strong></summary>

![Ember looking straight ahead, then clockwise from up](qa/look-directions.png)

</details>

## Attribution

Codex rendered Ember programmatically with a 3D rig.
Credit [Ember by Senyo](https://github.com/senyo888/codex-pets/tree/main/pets/ember)
under [CC BY 4.0](../../LICENSE).
