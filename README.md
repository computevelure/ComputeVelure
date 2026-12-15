# Velure Compute — adapted template / private preview

Compute Once. Build Beyond.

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

`src/project.ts`: The CA interface has been removed. The X URL uses the project-owner supplied handle @VelureCompute. No contract address is displayed. No production credentials required.

## Adaptation and validation

- Original layout, scroll-driven animation code, hero clip and parallax, auto-advancing steps, carousel, marquees, chart transitions, workflow FLIP animations, pricing card effects, flags and footer motion retained in source. All active landscape imagery has been replaced with the supplied local chromatic-reference.webp, using section-specific framing, luminance and color treatments. The loading/error background is a local CSS chromatic field; the original mountain Canvas renderer is retained in source but no longer rendered in the active website. Original template source remains unchanged.
- Logo mark extracted from the original supplied image by pixel alpha masking and cropping; no vector redrawing. Original reference assets included.
- Demo partners replaced by protocol components; testimonials replaced by proposed use cases; pricing cards adapted into Compute, Reuse and Verify capability cards. No live network metrics, customer reviews or partnerships are asserted.
- Studio supports four deterministic local tasks, an artifact inspector and actual session activity. Seeded artifacts, workflow board and policy toggles are illustrative. UI policy flags do not enforce the local resolver cache. No backend, blockchain, SDK, network settlement or actual attestations included.
- Original waitlist/CA dialog removed. Compact glass X popup links to @VelureCompute. Capability cards navigate to Studio; no price or sale UI remains.
- PASS: TypeScript syntax transpilation (all active .ts/.tsx files and Vite config); unit tests for SHA-256 identity, initial computation, repeated exact match and different-input miss; output counts.
- GitHub Actions has successfully built and deployed V2. Browser runtime, desktop/mobile rendering, visual comparison and end-to-end interactions have not been independently verified. Subsequent revisions require their own build and deployment checks.

## Attribution

The supplied root README identifies the template as MIT, author Kedhareswer Naidu (https://kedhar.pages.dev), demo https://kedhar-components.pages.dev/#summit-teams-template. No separate LICENSE file or full copyright notice was supplied. Original README files and source are retained. See NOTICE.md; verify the original license/copyright notice and Unsplash photo terms before public release.

## V2.2 visual adaptation

The hero, protocol, Studio, capability ribbon, use cases, final CTA and footer use the owner-supplied chromatic image rather than remote landscape photos. Existing GSAP selectors, image reveal transitions, layouts and interaction components are retained. No new dependencies.
