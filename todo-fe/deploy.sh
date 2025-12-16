# Cloud Run deployment script for Taskly

# Set your project variables
PROJECT_ID="taskly-app-project"
SERVICE_NAME="taskly"
REGION="europe-west4"

echo "Building Docker image for Taskly..."
gcloud builds submit --tag gcr.io/$PROJECT_ID/$SERVICE_NAME

echo "Deploying Taskly to Cloud Run in Netherlands..."
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$PROJECT_ID/$SERVICE_NAME \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated