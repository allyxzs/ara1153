<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1153 logo"></p>

# ARA 1153 — Senior Support

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Practical help, ordered: what to do today, this week, and what can wait.

## What it does

Turns practical support tasks (shopping, transport, pharmacy, home help) into a prioritized plan using urgency, effort and days until due, grouped into today / this week / later.

![Screenshot](assets/print.png)

![Chart](assets/grafico.svg)

## Demo (offline, fixed fictional data)

```bash
./bin/ara1153 demo
# {"today":["Pick up medication"],"this_week":["Weekly shopping","Fix loose handrail"],"later":["Organize photo albums"]}
```

## Run

```bash
./bin/ara1153 serve          # http://127.0.0.1:11530
./bin/ara1153 support exemplo/apoio.json
./bin/ara1153 grafico assets/grafico.svg
./bin/ara1153 --version
```

The web interface is trilingual (EN default, PT, ES) with a visible selector; the choice is saved in localStorage.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1153","porta":11530}`
- `GET /api/demo`
- `POST /api/support` with the JSON shape of `exemplo/apoio.json`

## Tests

```bash
make check
```

Tests cover the core logic, the three interface languages (equivalent EN/PT/ES dictionaries, selector, saved preference) and that the three READMEs exist and link to each other.

## Privacy

Local and private: binds only to `127.0.0.1:11530`, standard library only, zero dependencies, no cloud, no CDN, no telemetry. Your data never leaves your machine.

## Honest limits

Honest limit: this tool organizes information only and does not replace a health professional. For symptoms, medication or emergencies, seek qualified care. Scores, averages and plans are simple organizational aids based only on the numbers you type in; they are not a diagnosis, prescription or medical assessment.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
