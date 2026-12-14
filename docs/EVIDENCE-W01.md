# Wave 01 evidence
Base f7ec3d8663113c29ce6837e6d45a2a9d4900681b. The exact validator function body was directly exercised in the authoring JavaScript execution environment: 18 positive/negative cases matched expected acceptance. Committed Node test harness authored, not yet executed in a Node process or CI. No VM, ABI implementation, isolation or integration claim. No workflow added to avoid triggering additional jobs.

## Local Node acceptance
Node v22.16.0, command node --test tests/contract.test.mjs: 18 tests, 18 passed, 0 failed, 0 skipped. Source and tests reconstructed from the authored content and checked against the GitHub blobs before running: src/contract.mjs 6e3951cddba4eeab723640e673c9e7e1de1b727e; tests/contract.test.mjs ffa98b449bfaff86b0f32b3e7ecb67d5f9ef5755. Tested code commit b3e72decc99aabb5bf2beec00ee4ae92af1471b2. This supersedes the earlier Node NOT_RUN note, but does not establish CI or cross-repository acceptance.
