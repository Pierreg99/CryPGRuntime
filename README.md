<div align="center">
<img src="assets/banner.svg" alt="CryPG Runtime" width="100%">

[![Contract](assets/contract.svg)](docs/PORTABLE-IR.md) [![DE](assets/de.svg)](masterclass/de/README.md) [![EN](assets/en.svg)](masterclass/en/README.md)
</div>


<!-- crypg-cockpit:start -->
## Project cockpit / Projektzentrale

[![ROADMAP – Roadmap](assets/cockpit/roadmap.svg)](docs/cockpit/ROADMAP.md) [![PROGRESS – Fortschritt](assets/cockpit/progress.svg)](docs/cockpit/PROGRESS.md) [![PLAN – Plan](assets/cockpit/plan.svg)](docs/cockpit/PLAN.md) 

[![HANDOFF – Aufgabenübergabe](assets/cockpit/handoff.svg)](docs/cockpit/HANDOFF.md) [![HANDOVER – Betriebsübergabe](assets/cockpit/handover.svg)](docs/cockpit/HANDOVER.md) [![SCRIPTS – Skripte](assets/cockpit/scripts.svg)](docs/cockpit/SCRIPTS.md) 

[ROADMAP / Roadmap](docs/cockpit/ROADMAP.md) · [PROGRESS / Fortschritt](docs/cockpit/PROGRESS.md) · [PLAN / Plan](docs/cockpit/PLAN.md) · [HANDOFF / Aufgabenübergabe](docs/cockpit/HANDOFF.md) · [HANDOVER / Betriebsübergabe](docs/cockpit/HANDOVER.md) · [SCRIPTS / Skripte](docs/cockpit/SCRIPTS.md)

<!-- crypg-cockpit:end -->

# CryPGRuntime

Experimental portable IR validation and bounded four-opcode interpreter; **not a general VM, production runtime or sandbox**. Independent public proposal v0.1.0. No external dependencies. Node 22+.

```sh
node --test tests/*.test.mjs
```

[Architecture and ABI proposal](docs/PORTABLE-IR.md) · [Acceptance evidence](docs/EVIDENCE-W01.md)

[Wave 02: bounded execution profile](docs/EXECUTION-W02.md)

Deutsch: Begrenzte Ausführung ohne Host-I/O; keine OS-Sandbox. English: bounded execution without host I/O; no OS sandbox.
