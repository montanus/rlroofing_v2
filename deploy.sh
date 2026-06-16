#!/bin/bash
set -e

echo "Deploying RL Spencer Roofing to Cloud Run..."

gcloud run deploy rl-spencer \
  --source . \
  --region us-east1 \
  --allow-unauthenticated \
  --port 8080 \
  --project olgadance-218922

echo "Deployment complete!"
