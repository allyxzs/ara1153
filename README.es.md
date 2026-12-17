<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1153 logo"></p>

# ARA 1153 — Apoyo a Mayores

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Ayuda práctica en orden: qué hacer hoy, esta semana y qué puede esperar.

## Qué hace

Convierte tareas prácticas de apoyo (compras, transporte, farmacia, ayuda en casa) en un plan priorizado por urgencia, esfuerzo y plazo, agrupado en hoy / esta semana / después.

![Captura](assets/print.png)

![Gráfico](assets/grafico.svg)

## Demo (sin conexión, datos ficticios fijos)

```bash
./bin/ara1153 demo
# {"today":["Pick up medication"],"this_week":["Weekly shopping","Fix loose handrail"],"later":["Organize photo albums"]}
```

## Cómo ejecutar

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

## Pruebas

```bash
make check
```

Tests cover the core logic, the three interface languages (equivalent EN/PT/ES dictionaries, selector, saved preference) and that the three READMEs exist and link to each other.

## Privacidad

Local and private: binds only to `127.0.0.1:11530`, standard library only, zero dependencies, no cloud, no CDN, no telemetry. Your data never leaves your machine.

## Límites honestos

Límite honesto: esta herramienta solo organiza información y no sustituye a un profesional de salud. Para síntomas, medicamentos o emergencias, busque atención cualificada. Scores, averages and plans are simple organizational aids based only on the numbers you type in; they are not a diagnosis, prescription or medical assessment.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
