CloudSystemProject V2

Node-js applicatie : Lijst waar je taken kan toevoegen

Het project gebruikt 3 GitHub Actions-workflows:

- `ci.yml`: bouwen, testen en scannen.
- `publish.yml`: images bouwen en publiceren.
- `deploy.yml`: een gekozen versie installeren op de Azure VPS.

Met Grafana Cloud en Alloy monitor ik mijn VPS en containers. Caddy zorgt voor HTTPS. De applicatie draait zonder rootrechten.

De databasescan is tijdelijk niet-blokkerend vanwege kwetsbaarheden in de MongoDB-image.

Ik heb ai gebruikt voor hulp bij het schrijven van code, het configureren van Docker en de pipelines. Ai werd ook gebruikt voor error handling met de CI-pipelines.
