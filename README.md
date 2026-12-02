# SentinelForge

> A futuristic, defensive-only security operations dashboard built as a learning project.

![Status](https://img.shields.io/badge/status-learning%20project-49d9e8?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-5ce0ac?style=flat-square)
![No dependencies](https://img.shields.io/badge/dependencies-none-a78bfa?style=flat-square)

**SentinelForge** is a responsive SOC-style dashboard concept for exploring how security telemetry can be presented to analysts. It includes an event stream, severity distribution, asset posture indicators, and simple client-side filtering.

All displayed events and metrics are **fictional sample data**. The project does not connect to a network, scan hosts, collect telemetry, or perform security actions.

## Preview

Open `index.html` in a browser. No build step, package manager, API key, or backend is required.

## Features

- Responsive dark command-center interface
- Light/dark theme toggle
- Searchable event stream with severity filtering
- Sample severity distribution and asset-health indicators
- Live local clock
- Accessible labels and semantic page structure
- Zero runtime dependencies

## Quick start

```bash
git clone https://github.com/YOUR_USERNAME/sentinelforge.git
cd sentinelforge
```

Open `index.html` directly, or start a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
sentinelforge/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── index.html
├── styles.css
├── app.js
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

## Roadmap

- [ ] Add unit tests for event filtering
- [ ] Add import/export for analyst-created notes
- [ ] Add a documented JSON schema for event records
- [ ] Add optional adapters for authorised, user-owned log sources
- [ ] Add keyboard navigation and expanded accessibility testing
- [ ] Publish a deployment preview with GitHub Pages

## Design principles

1. **Defensive by default:** the demo is designed for learning, monitoring concepts, and incident triage.
2. **Honest telemetry:** sample data is labelled; no simulated metric is presented as a real-world result.
3. **Human context matters:** an alert is a signal to investigate, not proof of malicious activity.
4. **Small and inspectable:** plain HTML, CSS, and JavaScript keep the code easy to understand.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Please read [SECURITY.md](SECURITY.md). Do not submit real secrets, personal data, or sensitive production logs as examples.

## License

MIT — see [LICENSE](LICENSE).
