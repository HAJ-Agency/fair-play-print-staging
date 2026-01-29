#!/bin/bash

source .env.bash

echo "Do you want to deploy? [Y, n]"

read ANSWER

if [[ $ANSWER == "Y" || $ANSWER == "y" ]]; then
  echo "Removing dist folder."

  rm -r dist

  echo "Running build script."

  npm run build

  echo "Updating index.html."

  scp -r ./dist/index.html $DEPLOY_SOURCE_INDEX

  echo "Updating assets folder."

  rsync -avz --progress ./dist/assets/ $DEPLOY_SOURCE_ASSETS

  echo "Deployed succesfully!"
else
  echo "Stopping deploy."
fi
