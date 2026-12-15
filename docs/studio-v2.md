# Velure Studio V2 — Local computation

The browser executes four deterministic workloads: text analysis, line normalization, case-insensitive whitespace-token frequency, and a two-stage normalization/frequency workflow. The latter can reuse independently cached stage artifacts.

Open Studio → Artifact Explorer → Run local task. Choose a workload, enter text, and resolve. Repeat the exact input and workload to see reuse. The artifact inspector shows the complete task identity, input/output SHA-256, serialized output, resolution duration, and workflow dependencies. Check integrity recomputes the output digest; this is not a proof of computation correctness.

Resolution Activity records top-level successful requests in the current page session, with actual hit rate and request history. The chart shows cumulative request counts over the selected last-N request window, padded with zeroes. No network telemetry is collected. Input and cached outputs stay in page memory and reset on reload. No backend, remote execution, token payment, independent verification, or on-chain settlement is implemented. The sample workflow board, policy controls, and economic illustrations remain demonstrations and do not control the local resolver.

Identity: SHA-256 of a serialized task namespace, version, task name and input digest. Output: SHA-256 of the exact serialized result. Timing includes local lookup/hash overhead; it is not an externally validated performance benchmark. Workflow dependency modes describe the original artifact creation, not a repeated workflow's current execution.

Related reference engine: https://github.com/computevelure/velure-core (separate early implementation).
