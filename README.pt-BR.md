<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1153 logo"></p>

# ARA 1153 — Apoio de Idosos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Ajuda prática em ordem: o que fazer hoje, esta semana e o que pode esperar.

## O que faz

Transforma tarefas práticas de apoio (compras, transporte, farmácia, ajuda em casa) em um plano priorizado por urgência, esforço e prazo, agrupado em hoje / esta semana / depois.

![Print](assets/print.png)

![Gráfico](assets/grafico.svg)

## Demo (offline, dados fictícios fixos)

```bash
./bin/ara1153 demo
# {"today":["Pick up medication"],"this_week":["Weekly shopping","Fix loose handrail"],"later":["Organize photo albums"]}
```

## Como rodar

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

## Testes

```bash
make check
```

Tests cover the core logic, the three interface languages (equivalent EN/PT/ES dictionaries, selector, saved preference) and that the three READMEs exist and link to each other.

## Privacidade

Local and private: binds only to `127.0.0.1:11530`, standard library only, zero dependencies, no cloud, no CDN, no telemetry. Your data never leaves your machine.

## Limites honestos

Limite honesto: esta ferramenta só organiza informações e não substitui um profissional de saúde. Para sintomas, remédios ou emergências, procure atendimento qualificado. Scores, averages and plans are simple organizational aids based only on the numbers you type in; they are not a diagnosis, prescription or medical assessment.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
