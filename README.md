# Scrappy Ops - Application Source

This repository contains the source code for the Scrappy Ops application.

## Development
- npm install: Install project dependencies.
- npm start: Launch the development server.
- npm build: Create a production-ready bundle.

## Deployment Pipeline
1. Code changes are merged into the main branch.
2. CI process builds a new container image.
3. The image is pushed to the container registry.
4. The CI process updates the image reference in the scrappy-ops-gitops repository.
