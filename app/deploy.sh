#!/bin/bash

source .env.bash

echo "Do you want to deploy node app? [Y, n]"

read ANSWER

if [[ $ANSWER == "Y" || $ANSWER == "y" ]]; then
  echo "Deploying..."

  echo "Updating app.js"

  scp -r app.js $DEPLOY_SOURCE_APP

  echo "App successfully deployed!"
else
  echo "Stopping deploy."
fi
