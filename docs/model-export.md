# Model export format

## Purpose

The current **Download The Blackbox** action downloads a JSON snapshot named `danamam-model.json`. It is intended for backup, inspection, and experimentation with a compatible custom loader.

**Importing this file is not implemented in the application.** The export is not a self-contained executable model package.

## Shape

The current export has this structure:

```json
{
  "architecture": {},
  "weights": [
    {
      "name": "dense_Dense1/kernel",
      "data": [0.12, -0.34]
    }
  ],
  "answers": [
    "First trained answer",
    "Second trained answer"
  ],
  "metadata": {
    "created": "2026-01-01T00:00:00.000Z",
    "trainingPairs": 12
  }
}
```

The values above are illustrative. Actual architecture and weight names, tensor lengths, and numeric values are produced by TensorFlow.js.

## Fields

| Field | Meaning |
|---|---|
| `architecture` | Result of `model.toJSON()`, describing the TensorFlow.js model topology and configuration. |
| `weights` | Array of model weight names and flattened numeric values. |
| `answers` | Ordered answer vocabulary. Index `i` corresponds to output class `i`. |
| `metadata.created` | Export creation time in ISO-8601 format. |
| `metadata.trainingPairs` | Number of training pairs used for the current model. |

## Requirements for a future loader

A compatible loader must:

1. Load a compatible version of TensorFlow.js.
2. Load the same compatible Universal Sentence Encoder model and preprocessing behavior.
3. Reconstruct the classifier from the saved topology.
4. Restore each weight tensor with the correct name, shape, dtype, and ordering.
5. Preserve the `answers` array exactly. Reordering it changes the meaning of classifier output indices.

The current export does not include enough information to recreate the complete runtime by itself. In particular, it does not include encoder weights, vocabulary assets, original questions, or an import routine.

## Compatibility and safety

The format currently has no explicit schema version or compatibility guarantee. Treat exports as application-generated data, validate them before use in a custom loader, and do not load untrusted JSON as executable code.
