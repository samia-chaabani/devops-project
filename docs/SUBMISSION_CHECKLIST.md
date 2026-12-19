# Checklist de dépôt

## 1. Dépôt GitHub (public ou prof invité)
- [ ] Code : server.js (<150 lignes), tracing.js, tests/
- [ ] Dockerfile, docker-compose.yml, k8s/, monitoring/
- [ ] .github/workflows/ci.yml, README.md, REPORT.md, openapi.yaml
- [ ] Issues fermées, ≥ 1 PR par tâche, ≥ 1 revue donnée et 1 reçue (captures)

## 2. Pipeline CI/CD vert
- [ ] Secrets : DOCKERHUB_USERNAME, DOCKERHUB_TOKEN
- [ ] Capture d'une exécution verte (test → sast → deploy-and-dast → publish)

## 3. Image Docker publiée
- [ ] https://hub.docker.com/r/<user>/devops-project (tags latest + SHA)

## 4. Service déployé en local
- [ ] kubectl get pods (2/2 Running) + capture de curl /api/tasks

## 5. Preuves d'observabilité (docs/evidence/)
- [ ] metrics-sample.txt (déjà fourni) + capture Prometheus
- [ ] Capture du dashboard Grafana (lancer ./scripts/load.sh)
- [ ] logs-and-traces-sample.txt (déjà fourni) + kubectl logs

## 6. Preuves de sécurité
- [ ] Artefact sast-semgrep-report
- [ ] Artefact dast-zap-and-evidence (zap-report.html)

## 7. Rapport final (1–2 pages) + présentation (~10 min)
- [ ] Compléter REPORT.md (nom, liens, résumés SAST/DAST, captures) → exporter en PDF
- [ ] Slides : architecture, CI/CD, observabilité, sécurité, K8s, démo, leçons
