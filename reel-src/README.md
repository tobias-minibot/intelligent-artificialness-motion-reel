# Reel source
assets/reel.<hash>.js is built from main.jsx (React 18.3.1 bundled, production build):
  npm i react@18.3.1 react-dom@18.3.1 esbuild
  npx esbuild main.jsx --bundle --minify --format=iife --jsx=transform --target=es2019 --define:process.env.NODE_ENV='"production"' --outfile=assets/reel.js
then rename with a content hash and update the script tag in index.html.
