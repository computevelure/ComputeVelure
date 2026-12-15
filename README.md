# Velure Compute — Studio

Compute Once. Build Beyond.

**$VELURE token contract address:** `0x567b3cd286872b7b76e3f9c4028fb54f1f65a47b` (project-owner supplied; distinct from the undeployed artifact commitment registry).

This project adapts the supplied Summit Teams Template by Kedhareswer Naidu, not a replacement implementation. The untouched supplied component, two demos and README files are preserved under `original-template/`. The active source is `src/SummitTeamsTemplate.tsx`. React, TypeScript, GSAP and ScrollTrigger are retained; the original component uses scoped CSS and Canvas 2D procedural scenery, not WebGL or Three.js. Vite is added solely to supply the missing standalone application scaffold.

## Local development (Node 22 recommended)

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite. Test the local computation and cache by navigating to Studio > Artifact Explorer > Run local task. Enter text, resolve it, then repeat exactly; the second request reuses the in-memory output. Different input executes a new task. This uses Web Crypto SHA-256 and a deterministic word and character count, not remote execution or a cryptographic proof of correctness. The cache resets when the page reloads. Use localhost or HTTPS for Web Crypto and clipboard support.

```sh
node tests/resolver.test.cjs
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages

1. Extract this archive and upload the **contents** of `velure_compute/` to the repository root on `main`, including `.github/workflows/pages.yml`.
2. In Settings > Pages choose GitHub Actions as the source. Push to main or run the included workflow manually. It installs dependencies, runs the resolver test and type check/build, and publishes `dist` only if those steps succeed.
3. Check Actions for errors before sharing the URL. Alternatively upload the generated `dist/` contents to a compatible static hosting provider.
4. Configure a custom domain only after ownership and DNS are confirmed. The relative Vite base supports repository subpaths.

## Project configuration

`src/project.ts`: The token CA and X URL are project-owner supplied. The header CA popup displays the token address with a copy button. No production credentials required. This address is not the artifact commitment registry deployment address.

## Adaptation and validation

- Original layout, scroll-driven animation code, hero clip and parallax, auto-advancing steps, carousel, marquees, chart transitions, workflow FLIP animations, pricing card effects, flags and footer motion retained in source. All active landscape imagery has been replaced with the supplied local chromatic-reference.webp, using section-specific framing, luminance and color treatments. The loading/error background is a local CSS chromatic field; the original mountain Canvas renderer is retained in source but no longer rendered in the active website. Original template source remains unchanged.
- Logo mark extracted from the original supplied image by pixel alpha masking and cropping; no vector redrawing. Original reference assets included.
- Demo partners replaced by protocol components; testimonials replaced by proposed use cases; pricing cards adapted into Compute, Reuse and Verify capability cards. No live network metrics, customer reviews or partnerships are asserted.
- Studio supports four deterministic local tasks, an artifact inspector and actual session activity. Seeded artifacts, workflow board and policy toggles are illustrative. UI policy flags do not enforce the local resolver cache. The public Studio is browser-local; the separate engineering repositories implement local backend components. No hosted backend, on-chain integration, network settlement or actual attestations are connected to this website.
- Original waitlist dialog removed. Compact glass X popup links to @VelureCompute; the adjacent CA popup displays the token address. Capability cards navigate to Studio; no price or sale UI remains.
- PASS: TypeScript syntax transpilation (all active .ts/.tsx files and Vite config); unit tests for SHA-256 identity, initial computation, repeated exact match and different-input miss; output counts.
- GitHub Actions has successfully built and deployed V2. Browser runtime, desktop/mobile rendering, visual comparison and end-to-end interactions have not been independently verified. Subsequent revisions require their own build and deployment checks.

## Attribution

The supplied root README identifies the template as MIT, author Kedhareswer Naidu (https://kedhar.pages.dev), demo https://kedhar-components.pages.dev/#summit-teams-template. No separate LICENSE file or full copyright notice was supplied. Original README files and source are retained. See NOTICE.md; verify the original license/copyright notice and Unsplash photo terms before public release.

## V2.2 visual adaptation

The hero, protocol, Studio, capability ribbon, use cases, final CTA and footer use the owner-supplied chromatic image rather than remote landscape photos. Existing GSAP selectors, image reveal transitions, layouts and interaction components are retained. No new dependencies.

## V2.4 — Portable artifacts

[Official website](https://velurecompute.tech) · [Engineering repositories](https://github.com/computevelure)

Text analysis now produces an additional portable artifact compatible with Core 0.2.0 (pinned commit 53a9d3944e170ad5f31030e4b22758d2a515146f). The Studio's own task identity and output hash remain separate. Select a real local text-analysis result and click Export JSON. The exported record contains only schema, request identity, task, counts and output digest; it does not contain original text. It can be imported into the local artifact registry after checking the original input through Verifier. Other browser workloads are not yet portable. The website CI compares exported records against the actual pinned Node.js core.

To import from a trusted source, inside the velure-artifacts repository after installing dependencies:

```js
import { readFile } from 'node:fs/promises';
import { openRegistry } from './src/registry.mjs';
const artifact = JSON.parse(await readFile('/path/to/export.json','utf8'));
const registry = await openRegistry({directory:'.velure/artifacts'});
console.log(await registry.put(artifact));
```

Registry import validates integrity but does not prove correctness. Replay with the original input before trusting the counts. Do not export sensitive input hashes. Browser cache remains session-local. No connection to a hosted API or a deployed contract is implied.
