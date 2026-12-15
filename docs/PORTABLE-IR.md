# Portable IR contract 0.1.0 — draft

A new independent public proposal; not the existing Rust instruction representation or any other language bytecode. No compatibility or runtime execution claim. UTF-8 JSON text, at most 65,536 JavaScript UTF-16 code units; exact top-level fields format (crypg.portable-ir), version (0.1.0), instructions (1..1024). Host must bound input bytes before decoding. Duplicate JSON object keys follow JSON.parse last-value behavior; canonical encoding and signing are deliberately excluded pending a strict parser. Never authenticate using this validator alone.

| Opcode | Fields | Stack effect |
|---|---|---|
| const_i64 | op, value (canonical decimal string, signed 64-bit) | +1 |
| add_i64 | op | -1 (requires two) |
| emit_i64 | op | -1 (requires one) |
| halt | op | requires empty stack, final instruction |

Stack maximum 64. Unknown fields/opcodes, versions, invalid literals, missing halt, underflow and trailing instructions fail. No guest execution, I/O, arithmetic evaluation or sandbox is implemented. A future executor must check addition overflow and mediate emit through a host grant. Structural validation does not certify value safety. No jumps, functions, pointers, imports or binary format yet.

## ABI boundary
No runtime native ABI is exported in this wave. The proposed adapter boundary accepts UTF-8 bytes with an explicit length and returns a versioned status/result; ownership, allocation, calling convention, panic containment and status codes require a separate ADR and tests before FFI. Existing public wrapper ABI is not modified. No claims of interoperability.

## Acceptance
Run node --test tests/contract.test.mjs on Node 22+. Future producers must emit the same envelope and pass positive/negative vectors; executors must separately test overflow, fuel, effects and process isolation. No dependency downloads needed.
