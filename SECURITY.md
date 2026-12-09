# Security policy

## Supported versions

Security fixes are currently intended for the latest code on the default `main` branch. No separate long-term-support branches are maintained.

## Reporting a vulnerability

Please do not disclose exploitable vulnerabilities in a public issue or pull request.

Use GitHub's **Report a vulnerability** flow in the repository's Security tab if private vulnerability reporting is enabled. If it is unavailable, contact the repository owner through the GitHub profile and request a private disclosure channel before sharing technical details.

Include, where possible:

- A concise description and impact.
- Affected commit, version, or deployment.
- Reproduction steps or a minimal proof of concept.
- Any suggested mitigation.

Please allow reasonable time for investigation and a coordinated fix before public disclosure.

## Sensitive data

Do not submit passwords, access tokens, private training datasets, personal data, or other secrets in issues, pull requests, test fixtures, or screenshots. Although the model workflow runs in the browser, the deployed site and upstream model hosting still involve network requests.
