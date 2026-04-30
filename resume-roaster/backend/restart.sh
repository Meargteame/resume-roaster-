#!/bin/bash

echo "🛑 Stopping any running backend processes..."
pkill -f "tsx watch" || true
pkill -f "node.*backend" || true

echo "🧹 Clearing any caches..."
rm -rf node_modules/.cache 2>/dev/null || true

echo "🔄 Starting fresh backend server..."
npm run dev
