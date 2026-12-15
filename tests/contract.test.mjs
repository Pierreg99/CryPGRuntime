import test from 'node:test';
import assert from 'node:assert/strict';
import {validateArtifact} from '../src/contract.mjs';
const cases=[
  [
    "empty program",
    [
      {
        "op": "halt"
      }
    ],
    true
  ],
  [
    "sum",
    [
      {
        "op": "const_i64",
        "value": "20"
      },
      {
        "op": "const_i64",
        "value": "22"
      },
      {
        "op": "add_i64"
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    true
  ],
  [
    "minimum",
    [
      {
        "op": "const_i64",
        "value": "-9223372036854775808"
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    true
  ],
  [
    "maximum",
    [
      {
        "op": "const_i64",
        "value": "9223372036854775807"
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    true
  ],
  [
    "overflow literal",
    [
      {
        "op": "const_i64",
        "value": "9223372036854775808"
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "bad decimal",
    [
      {
        "op": "const_i64",
        "value": "01"
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "numeric literal",
    [
      {
        "op": "const_i64",
        "value": 1
      },
      {
        "op": "emit_i64"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "underflow",
    [
      {
        "op": "add_i64"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "unbalanced",
    [
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "unknown opcode",
    [
      {
        "op": "exec"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "after halt",
    [
      {
        "op": "halt"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "missing halt",
    [
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "emit_i64"
      }
    ],
    false
  ],
  [
    "extra field",
    [
      {
        "op": "halt",
        "x": 1
      }
    ],
    false
  ],
  [
    "stack bound",
    [
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "const_i64",
        "value": "1"
      },
      {
        "op": "halt"
      }
    ],
    false
  ],
  [
    "instruction bound",
    [
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      },
      {
        "op": "halt"
      }
    ],
    false
  ]
];
for(const [name,ops,expected] of cases) test(name,()=>{const input=JSON.stringify({format:'crypg.portable-ir',version:'0.1.0',instructions:ops}); if(expected) assert.equal(validateArtifact(input).structuralOnly,true); else assert.throws(()=>validateArtifact(input));});
for(const [name,input] of [['malformed','{'],['input limit',' '.repeat(65537)],['unknown version',JSON.stringify({format:'crypg.portable-ir',version:'9',instructions:[{op:'halt'}]})]]) test(name,()=>assert.throws(()=>validateArtifact(input)));
