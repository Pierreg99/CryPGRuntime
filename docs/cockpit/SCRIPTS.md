# Scripts / Skriptverzeichnis

Inventory from pinned source tree plus the new read-only cockpit audit. Includes script directories, workflow definitions, common scripting-language source files and build manifests; not every listed file is a standalone executable. Existing scripts are linked, not copied or run. DE: Vor Ausführung Voraussetzungen und Auswirkungen prüfen. No provider, deployment, release or hardware command is authorized by this list.

- [`scripts/check_cockpit.py`](../../scripts/check_cockpit.py)
- [`src/contract.mjs`](../../src/contract.mjs)
- [`src/executor.mjs`](../../src/executor.mjs)
- [`tests/contract.test.mjs`](../../tests/contract.test.mjs)
- [`tests/executor.test.mjs`](../../tests/executor.test.mjs)

Audit: `python3 scripts/check_cockpit.py`.
