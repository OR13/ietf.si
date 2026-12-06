# Contributing to ietf.si

We use [GitHub Issues](https://github.com/OR13/ietf.si/issues) to manage bugs, editorial corrections, feature proposals, and project work. Search for an existing issue and add context there, or [open a new issue](https://github.com/OR13/ietf.si/issues/new/choose).

- For a site or skill issue, include the affected URL or file and describe what you expected to happen.
- For a briefing correction, link to the briefing, identify the passage, and cite the relevant primary source with its date, version, or section when available.
- For a proposal, describe who it would help and what they would be able to do.

Report security vulnerabilities privately through [GitHub’s vulnerability reporting form](https://github.com/OR13/ietf.si/security/advisories/new). See the [security policy](SECURITY.md).

## Pull requests

Keep the change focused. Link the relevant issue when there is one, summarize the change, and list the checks you ran. [AGENTS.md](AGENTS.md) covers repository conventions, including evidence requirements and the Open Knowledge Format bundle.

Use Node.js 22 or later to build and check the project.

```sh
npm ci
npm test
```

Run `npm run preview` to inspect the built site at `http://localhost:8080`.
