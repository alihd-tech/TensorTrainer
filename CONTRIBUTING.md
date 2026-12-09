# Contributing

Thanks for considering a contribution to TensorTrainer.

## Before opening a change

- Search existing issues and pull requests for related work.
- For substantial changes, open an issue first to discuss scope and expected behavior.
- Do not include private datasets, credentials, API keys, or personal information in commits, fixtures, screenshots, or issues.

## Development setup

Requirements: Node.js 20+ and pnpm 10.9.0.

```bash
corepack enable
corepack prepare pnpm@10.9.0 --activate
pnpm install
pnpm dev
```

## Validation

Run the unit tests and production build before submitting:

```bash
pnpm test
pnpm build
```

If a change affects training behavior, add or update tests for dataset validation, answer vocabulary, class-index mapping, or other relevant pure logic.

## Pull requests

- Keep changes focused and explain the user-visible or technical reason.
- Update the README and relevant documentation when behavior changes.
- Include tests for bug fixes and new behavior where practical.
- Describe manual verification steps and any limitations.
- Do not claim a check passed unless it has actually run.

## Commit style

Use concise, imperative commit messages. Prefixes such as `docs:`, `fix:`, `feat:`, `test:`, and `chore:` are encouraged.

## Licensing

By intentionally submitting a contribution for inclusion, you agree that the contribution is provided under the repository's MIT License, unless a separate written agreement says otherwise. Keep third-party code and attribution notices clearly identified.
