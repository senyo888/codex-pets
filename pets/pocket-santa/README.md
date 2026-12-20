<div align="center">

# Pocket Santa

**Midnight courier**

<img src="preview.gif?v=1cb8159ac23c" alt="Pocket Santa looking from side to side with a green parcel peeking out of his burgundy sack" width="240">

*A little vinyl Santa with a heavy gift sack, a cheerful wave and a determined waddle.*

[**Install Pocket Santa**](https://senyo888.github.io/codex-pets/install/pocket-santa/) · [**Adopt in ChatGPT**](https://chatgpt.com/s/sharepet_6b27b515af448191906908df297f49a3)

</div>

[View the static idle preview](preview.png?v=3114808a0e58)

## Personality

**The last parcel**

Pocket Santa has one stop left. He checks the top of the sack, looks the
other way and checks again. The little green parcel has your name on it.

While you work, he taps a mitten against his brass buckle. When it’s time
to review, he strokes his beard. He takes even the smallest change as
seriously as a letter sent to the North Pole.

## Package

| Property | Value |
| --- | --- |
| Pet id | `pocket-santa` |
| Sprite contract | v2 |
| Atlas | `1536 × 2288` WebP |
| Cell size | `192 × 208` |
| Animation rows | 9 standard + 2 look-direction rows |
| SHA-256 | `ee6397c56d8d05bdbe9d39701789303109e33e4cfb84eda295a855fd674d3b48` |

The [manifest](pet.json) and [spritesheet](spritesheet.webp) form the desktop
package. The first six cells make up the 6.6-second idle loop. The seventh
cell holds the neutral pose. The final two rows contain 16 looks in clockwise
order, starting straight up.

The five frames in the jumping row show Santa reaching across with his
right mitten, lifting the parcel and offering it to you. His left mitten
keeps hold of the sack and both boots stay planted. Codex controls when
the reaction plays and when Santa returns to idle.

## Install

Use the installer above or open this link in the Codex desktop app.

```text
codex://pets/install?name=Pocket%20Santa&imageUrl=https%3A%2F%2Fraw.githubusercontent.com%2Fsenyo888%2Fcodex-pets%2Fmain%2Fpets%2Fpocket-santa%2Fspritesheet.webp&description=A%20little%20vinyl%20Santa%20with%20a%20heavy%20gift%20sack%2C%20a%20cheerful%20wave%20and%20a%20determined%20waddle.&spriteVersionNumber=2
```

Choose Pocket Santa in **Settings → Pets**. Use `/pet` to wake him or tuck him away.

## Validation

- The desktop v2 atlas has 74 distinct poses and 14 transparent cells.
  The atlas check found no errors, warnings or residual colour in transparent pixels.
- Three independent reviewers agreed on all 28 blind direction judgements.
  The 45° and 67.5° looks are close, especially at small sizes.
- The two largest changes in the clockwise sweep occur as Santa looks
  straight down and straight up. His boots and buckle stay in place.
- The idle and gift animations were checked on light and dark backgrounds
  at 96 px. Native pointer tracking remains unverified.

[Read the validation summary](qa/validation-summary.json)

<details>
<summary><strong>View all animation cells</strong></summary>

![Pocket Santa’s nine animation rows, neutral pose and 16 looks](qa/contact-sheet.png)

</details>

<details>
<summary><strong>Compare the look directions</strong></summary>

![Pocket Santa looking straight ahead, then clockwise from up](qa/look-directions.png)

</details>

## Attribution

Codex created Pocket Santa with an original 3D rig and AI-assisted animation poses.
Credit [Pocket Santa by Senyo](https://github.com/senyo888/codex-pets/tree/main/pets/pocket-santa)
under [CC BY 4.0](../../LICENSE).
