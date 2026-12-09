# Roadmap

This document describes possible development directions. It is not a release schedule or a promise that every item will be implemented.

## Near term: complete the core workflow

- [ ] Edit and delete training pairs before training.
- [ ] Persist datasets locally with explicit user controls.
- [ ] Add clear chat history and a visible reset/retrain flow.
- [ ] Surface encoder-loading, training, and export errors in the interface.
- [ ] Dispose temporary TensorFlow.js tensors consistently and measure memory use.
- [ ] Add a practical dataset-size and class-balance guide.

## Model lifecycle

- [ ] Define a versioned export schema.
- [ ] Implement import and inference-only loading for compatible exports.
- [ ] Validate model topology, tensor shapes, and answer vocabulary on import.
- [ ] Include encoder identity and version metadata without bundling large encoder assets.
- [ ] Support dataset backup and restore independently of model weights.

## Model quality

- [ ] Report training and validation metrics in the UI.
- [ ] Add a reproducible evaluation split and per-class diagnostics.
- [ ] Add a configurable confidence threshold and unknown-answer response.
- [ ] Evaluate class imbalance and duplicate/near-duplicate questions.
- [ ] Compare alternative lightweight classifiers and embedding models.

## Performance and maintainability

- [ ] Separate encoder, training, inference, and serialization services from the page component.
- [ ] Evaluate Web Workers for long-running work and responsive UI updates.
- [ ] Add cancellation and progress reporting for model operations.
- [ ] Test supported browser and TensorFlow.js backend combinations.
- [ ] Add benchmark fixtures for representative dataset sizes.

## Project governance

- [x] Document the current architecture and limitations.
- [x] Add unit tests for training-data readiness and class-index mapping.
- [x] Add automated test and production-build checks.
- [x] Document project and third-party licensing.
