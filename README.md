# TensorTrainer (Danamam)

[![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00DC82?style=flat-square&logo=nuxt.js&logoColor=white)](https://nuxt.com/)
[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?style=flat-square&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-4-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![Universal Sentence Encoder](https://img.shields.io/badge/Universal_Sentence_Encoder-512D-4285F4?style=flat-square)](https://github.com/tensorflow/tfjs-models/tree/master/universal-sentence-encoder)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![CI](https://github.com/alihd-tech/TensorTrainer/actions/workflows/ci.yml/badge.svg)](https://github.com/alihd-tech/TensorTrainer/actions/workflows/ci.yml)

**TensorTrainer** is a browser-based experiment for building a small, personal question-and-answer assistant from examples you provide. The application, also branded as **Danamam**, uses sentence embeddings and a lightweight TensorFlow.js classifier to select one of your trained answers.

[Live demo](https://tensortrainer.vercel.app/) · [Architecture](./docs/architecture.md) · [Model export format](./docs/model-export.md) · [Roadmap](./docs/roadmap.md)

![TensorTrainer application screenshot](./public/screenshot.jpeg)

## What it does

1. Add question-and-answer examples to a local training set in the browser.
2. Encode each question into a 512-dimensional vector with the Universal Sentence Encoder.
3. Train a small neural-network classifier to map question vectors to distinct answer strings.
4. Enter a message and receive the answer associated with the classifier's highest-scoring class.
5. Export the classifier architecture, learned weights, answer labels, and metadata as JSON.

The application does **not** generate new language. It performs answer classification: every response is selected from the answer texts present in the training set.

## Features

- Browser-side question-and-answer dataset entry and review.
- Semantic question embeddings using the Universal Sentence Encoder.
- A TensorFlow.js dense classifier with ReLU, dropout, and softmax layers.
- In-browser training with a fixed 100-epoch run and a 20% validation split.
- Chat against the trained classifier, with conversation history held in the current page session.
- JSON export of the classifier architecture, weights, ordered answer labels, and metadata.
- No application API key or custom inference backend is required.

### Current scope and limitations

The current UI intentionally has a small feature set. It supports adding and viewing training pairs, but it does not yet provide pair editing or deletion, dataset persistence, chat-history clearing, model import, or a built-in model-export loader.

Training requires **at least two valid question-and-answer pairs and at least two distinct answer texts**. Distinct answer strings become classifier classes; repeated answer strings share one class. This is only a minimum technical requirement, not a recommendation for a reliable dataset. Very small, imbalanced, or repetitive datasets can produce weak predictions.

The classifier returns the highest-scoring known answer. There is no confidence threshold, abstention response, or open-ended generation.

## How the system works

```mermaid
flowchart TD
    A["User enters question / answer pairs"] --> B["Question text"]
    B --> C["Universal Sentence Encoder"]
    C --> D["512-dimensional question embeddings"]
    A --> E["Distinct answer strings"]
    E --> F["Class labels"]
    D --> G["TensorFlow.js classifier"]
    F --> G
    G --> H["Trained dense network"]
    I["User chat message"] --> C
    H --> J["Highest-scoring class"]
    J --> K["Matching trained answer"]
    H --> L["JSON export"]
    E --> L
```

The classifier is a small sequential network:

```text
512-dimensional embedding
          |
Dense(128, ReLU)
          |
Dropout(0.2)
          |
Dense(number of unique answers, Softmax)
```

For a deeper explanation of the runtime flow, data boundaries, and current architectural constraints, see [docs/architecture.md](./docs/architecture.md).

## Data handling and network requirements

- Embedding, classifier training, and prediction are performed in the browser by TensorFlow.js.
- The Universal Sentence Encoder is loaded by the application at runtime. The first load therefore requires network access to retrieve the pretrained model assets from their upstream hosting location.
- The application code does not send the training examples to a custom application backend or remote inference API.
- The exported JSON is downloaded by the browser to the user's device.
- This is not a formal privacy or security guarantee. The hosting provider, browser, network, and upstream model host may process ordinary request metadata. Review those services' policies before using sensitive data.

## Technology stack

| Area | Technology |
|---|---|
| Application framework | [Nuxt 3](https://nuxt.com/) |
| UI framework | [Vue 3](https://vuejs.org/) |
| Components and styling | [Nuxt UI 2](https://ui.nuxt.com/), Tailwind CSS |
| Embeddings | [Universal Sentence Encoder](https://github.com/tensorflow/tfjs-models/tree/master/universal-sentence-encoder) |
| Model training and inference | [TensorFlow.js](https://www.tensorflow.org/js) |
| State integration | [Pinia](https://pinia.vuejs.org/) |

## Requirements

- Node.js 20 or newer.
- pnpm 10.9.0 (the repository's package-manager version).
- A modern browser with JavaScript enabled.
- Internet access on first use to download the pretrained sentence encoder.

Training and inference run on the client device. Runtime and memory requirements depend on the browser, hardware, and dataset size.

## Installation

```bash
git clone https://github.com/alihd-tech/TensorTrainer.git
cd TensorTrainer
corepack enable
corepack prepare pnpm@10.9.0 --activate
pnpm install
```

## Development

Start the local development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The current application experience is implemented in `app.vue`. Nuxt configuration is in `nuxt.config.ts`.

## Tests and production build

Run the unit tests:

```bash
pnpm test
```

Build the production application:

```bash
pnpm build
pnpm preview
```

The GitHub Actions workflow runs the unit tests and Nuxt production build for pushes and pull requests targeting `main`.

## Exported model

The **Download The Blackbox** action downloads `danamam-model.json`. It contains:

| Field | Description |
|---|---|
| `architecture` | TensorFlow.js model topology returned by `model.toJSON()`. |
| `weights` | Named model weight tensors serialized as numeric arrays. |
| `answers` | Ordered unique answer strings; array position maps to classifier output index. |
| `metadata.created` | ISO-8601 export timestamp. |
| `metadata.trainingPairs` | Number of question-and-answer pairs used for training. |

The export does not include the Universal Sentence Encoder assets, the original question dataset, or an import/inference loader. A compatible application must load the same encoder, reconstruct the TensorFlow.js model, restore the weights, and preserve the answer-index ordering.

See [docs/model-export.md](./docs/model-export.md) for the format and integration notes.

## Repository layout

```text
.
├── app.vue                       # Main trainer and chat interface
├── assets/css/main.css           # Tailwind CSS entry point
├── docs/
│   ├── architecture.md           # System architecture and data flow
│   ├── model-export.md           # Export schema and compatibility notes
│   └── roadmap.md                # Proposed project direction
├── public/
│   ├── logo.svg
│   └── screenshot.jpeg
├── tests/
│   └── training.test.js          # Training validation unit tests
├── utils/
│   └── training.js               # Pure training-data validation helpers
├── nuxt.config.ts
├── package.json
├── THIRD_PARTY_NOTICES.md
└── LICENSE
```

## Roadmap

The roadmap is a set of proposed directions, not a release commitment:

- Improve dataset management with editing, deletion, persistence, and import.
- Add model import and a versioned, documented export/import contract.
- Add evaluation metrics, confidence thresholds, and an explicit unknown-answer path.
- Improve training lifecycle controls, error reporting, and memory management.

See [docs/roadmap.md](./docs/roadmap.md).

## Contributing

Bug reports, documentation improvements, and focused pull requests are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a change.

## Security

Please do not publish secrets, private datasets, or sensitive training examples in issues or pull requests. See [SECURITY.md](./SECURITY.md) for responsible disclosure guidance.

## License

TensorTrainer's original source code and documentation are released under the [MIT License](./LICENSE). Third-party dependencies and pretrained model assets remain subject to their respective licenses and terms; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
