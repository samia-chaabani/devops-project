# Plan d'issues GitHub (une issue = une branche = une PR)

| # | Issue | Branche | Contenu |
|---|---|---|---|
| 1 | API REST de base | feat/api | server.js, routes CRUD, /health |
| 2 | Tests automatisés | feat/tests | tests/api.test.js (Jest + Supertest) |
| 3 | Pipeline CI | ci/pipeline | test + npm audit |
| 4 | Dockerisation | feat/docker | Dockerfile, .dockerignore, docker-compose |
| 5 | Métriques Prometheus | feat/metrics | /metrics, histogramme, compteur |
| 6 | Logs structurés + traçage | feat/logs-tracing | logs JSON, tracing.js, X-Trace-Id |
| 7 | Dashboard Grafana + alertes | feat/dashboard | monitoring/ |
| 8 | SAST Semgrep | sec/sast | job sast |
| 9 | Déploiement Kubernetes | feat/k8s | k8s/*.yaml |
| 10 | DAST OWASP ZAP | sec/dast | job deploy-and-dast, openapi.yaml |
| 11 | Publication Docker Hub | ci/publish | job publish |
| 12 | Documentation + rapport | docs/final | README.md, REPORT.md |

## Revue entre pairs (obligatoire)
- Ouvrir au moins 1 PR et demander la revue d'un camarade (Reviewers).
- Relire au moins 1 PR d'un camarade : commentaires constructifs et respectueux
  (noté sur la qualité du feedback). Exemple : « Bonne idée d'exclure /health des logs.
  Peut-être ajouter un test pour le cas du JSON invalide ? »
