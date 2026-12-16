# Wave 02 — bounded execution profile (draft)
Independent public implementation of the four existing portable IR instructions. This is a straight-line interpreter, not a general VM or OS sandbox. `executeArtifact(text, options)` requires the existing structural validator plus exact compact JSON in specified field order (format, version, instructions; op then value). Re-serialization equality rejects duplicate keys, alternate escapes, extra whitespace and reordered fields. This is a restrictive execution profile, not a general canonical JSON/signing standard. No authentication or native ABI.

Host policy: fuel 1..1024 including halt; allowEmit defaults false and must be boolean; maxOutputBytes 0..4096 counts decimal ASCII plus one newline per line. Checked signed i64 addition. No host stdout, filesystem, network, processes or callbacks. Output is returned only after successful halt, so errors never expose partial output through this API. Trusted host must enforce byte/decode limits before providing strings and must decide whether to display returned output. Not isolation against untrusted native code.

## Evidence
Base 7768a4ffd49b2dfd1083c828d56c892bcf20e2ef; unchanged validator blob 6e3951cddba4eeab723640e673c9e7e1de1b727e. 21 direct JavaScript function cases passed in the authoring execution environment using the exact baseline validator body and the new executor body. Node test harness authored, not yet executed at initial commit. Existing 18 Node tests remain unchanged; full regression not yet executed. No Rust/Python compatibility, FFI, CI or release acceptance.

```sh
node --test tests/*.test.mjs
```

## Local Node acceptance (supersedes initial NOT_RUN)
Node v22.16.0: `node --test tests/*.test.mjs`: 39 passed, 0 failed, 0 skipped (18 historical + 21 new). Code revision 16a8f16703c4d37d8944b11579db3339e22f084b. Local reconstructed files were verified with git hash-object against fetched remote blob IDs: contract.mjs 6e3951cddba4eeab723640e673c9e7e1de1b727e; executor.mjs 46664dcc2331ca181427c007c4a1abf2235b52ba; contract.test.mjs ffa98b449bfaff86b0f32b3e7ecb67d5f9ef5755; executor.test.mjs 2cb7c43290648438ccf149090cb8da3518a1f539. No hosted CI or cross-language compatibility claim.
