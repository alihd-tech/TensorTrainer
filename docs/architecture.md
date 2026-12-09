# Architecture

## Overview

TensorTrainer (Danamam) is a client-side text-classification experiment. The browser loads a pretrained sentence encoder, trains a small classifier from user-provided question-and-answer examples, and selects a known answer at inference time.

```mermaid
flowchart TD
    UI["Nuxt / Vue interface"] --> PAIRS["In-memory Q&A pairs"]
    PAIRS --> Q["Question strings"]
    Q --> USE["Universal Sentence Encoder"]
    USE --> EMB["512-dimensional embeddings"]
    PAIRS --> ANSWERS["Distinct answer strings"]
    ANSWERS --> LABELS["Class indices"]
    EMB --> TRAIN["TensorFlow.js training"]
    LABELS --> TRAIN
    TRAIN --> MODEL["Dense classifier"]
    CHAT["Chat input"] --> USE
    EMB --> PREDICT["Classifier prediction"]
    MODEL --> PREDICT
    PREDICT --> ARGMAX["Highest-scoring class"]
    ANSWERS --> RESPONSE["Selected answer text"]
    ARGMAX --> RESPONSE
    MODEL --> EXPORT["JSON export"]
    ANSWERS --> EXPORT
```

## Runtime components

| Component | Responsibility | Current implementation |
|---|---|---|
| UI | Collect pairs, start training, accept chat input, display responses | `app.vue` |
| Encoder | Convert question text into semantic vectors | `@tensorflow-models/universal-sentence-encoder` |
| Training helpers | Validate pair count and answer vocabulary; map answers to class indices | `utils/training.js` |
| Classifier | Learn the mapping from question vectors to answer classes | TensorFlow.js Sequential model |
| Export | Serialize topology, weights, labels, and metadata | `exportModel()` in `app.vue` |

## Training flow

1. The user adds question-and-answer pairs. The current UI stores them in Vue component state.
2. The readiness check ignores blank entries and requires at least two valid pairs.
3. The answer vocabulary is built from distinct, trimmed answer strings. Matching is exact and case-sensitive.
4. The encoder converts each question into a 512-dimensional embedding.
5. The classifier is created with the following layers:

   ```text
   Dense(128, activation: relu, inputShape: [512])
   Dropout(rate: 0.2)
   Dense(numberOfUniqueAnswers, activation: softmax)
   ```

6. The model is compiled with the Adam optimizer and categorical cross-entropy loss, then trained for 100 epochs with a 20% validation split.
7. The ordered answer vocabulary is retained alongside the model so output indices can be converted back into answer strings.

## Inference flow

1. The user submits a message.
2. The same encoder converts it into a 512-dimensional vector.
3. The classifier produces a score for each answer class.
4. The application selects the index with the largest score and returns the corresponding string from the saved answer vocabulary.

This is closed-set classification. The current implementation does not generate text, apply a confidence threshold, or return an unknown-answer fallback.

## Data and network boundaries

- Pair entry, embeddings, model fitting, and prediction are handled in the browser.
- The application does not implement a custom API for uploading training examples or performing remote inference.
- The pretrained encoder is loaded at runtime through the Universal Sentence Encoder package. The first load needs network access to the upstream model assets.
- The JSON export is initiated as a browser download.
- Vue state is in-memory. The current application does not persist training pairs or chat history across reloads.

The absence of an application inference backend should not be interpreted as a complete privacy guarantee. Hosting, browser, network, and upstream model services can still process ordinary request metadata.

## Export boundary

The JSON export contains the classifier topology, classifier weights, ordered answer strings, and basic metadata. It does not contain the pretrained encoder, the original question dataset, or an application loader. See [model-export.md](./model-export.md).

## Current constraints

- Minimum of two valid pairs and two distinct answer classes.
- The minimum is a guard against a one-class classifier, not a recommended dataset size.
- Training uses a fixed epoch count and validation split.
- Pair management is limited to adding and viewing examples.
- No built-in import, persistence, evaluation dashboard, confidence threshold, or unknown-answer behavior exists yet.
- Encoder initialization and model operations depend on browser resources and upstream model availability.

## Design direction

The architecture is intentionally small. Future work should separate dataset management, encoder lifecycle, training/evaluation, model serialization, and inference into independently testable modules before adding more advanced model types or remote execution.
