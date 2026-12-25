<picture>
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/chrahul99/chrahul99/main/art/rahul-mobile.svg">
  <img width="100%" src="https://raw.githubusercontent.com/chrahul99/chrahul99/main/art/rahul.svg" alt="Rahul Cherukuri — AI engineer and XR developer. An RC monogram and a three-dimensional knot drawn in ASCII.">
</picture>

<p align="center">
  <a href="https://rahulcherukuriportfolio.vercel.app/"><strong>3D portfolio</strong></a> ·
  <a href="https://www.linkedin.com/in/rahul-cherukuri-a5580a19b/"><strong>LinkedIn</strong></a> ·
  <a href="https://www.behance.net/Rahul-cherukuri"><strong>Behance</strong></a>
</p>

I build interactive 3D experiences in **Unity** and developer tools in **Python** and **TypeScript**. I like making hidden details visible, from the layout beneath a roof to the failed attempts behind a successful AI request.

## Live demos

<p align="center">
  <a href="https://buildlens-webar.vercel.app/"><img width="49%" src="https://raw.githubusercontent.com/chrahul99/chrahul99/main/art/buildlens.svg" alt="Launch BuildLens AR, an interactive house drawn here in ASCII"></a>
  <a href="https://gateway-doctor.vercel.app/"><img width="49%" src="https://raw.githubusercontent.com/chrahul99/chrahul99/main/art/gateway.svg" alt="Launch Gateway Doctor, illustrated with an ASCII signal"></a>
</p>

**[BuildLens AR](https://buildlens-webar.vercel.app/)** lets you lift the roof, separate floors and measure rooms. Scan the [printed plan](https://buildlens-webar.vercel.app/House-01.pdf) or explore in 3D without a camera. [Unity source](https://github.com/chrahul99/BuildLens-AR-Augmented-Reality)

**[Gateway Doctor](https://gateway-doctor.vercel.app/)** shows which AI provider answered, which attempts failed and what the request cost. Try eight scenarios without an API key. [TypeScript source](https://github.com/chrahul99/gateway-doctor)

<details>
<summary><strong>How the ASCII artwork works</strong></summary>

The knot is a tube wrapped around a trefoil curve. A depth buffer picks the visible surface at each character position. The direction of the light determines which characters appear, from dots in shadow to `@` in the highlights.

I projected a stack of 3D blocks onto the grid for the house and layered sine waves for the signal. [See the drawing code](https://github.com/chrahul99/chrahul99/blob/main/tools/draw.mjs) or regenerate all four SVGs with `node tools/draw.mjs`.

</details>
