#!/bin/bash
echo "Checking recording lifecycle..."

if grep -r "useVideoPlayer" src/components/video/VideoTemplate.tsx > /dev/null 2>&1; then
  echo "✓ useVideoPlayer found in VideoTemplate.tsx"
else
  echo "✗ useVideoPlayer NOT found in VideoTemplate.tsx"
  exit 1
fi

if grep -r "startRecording" src/lib/video/hooks.ts > /dev/null 2>&1; then
  echo "✓ startRecording call found in hooks.ts"
else
  echo "✗ startRecording NOT found in hooks.ts"
  exit 1
fi

if grep -r "stopRecording" src/lib/video/hooks.ts > /dev/null 2>&1; then
  echo "✓ stopRecording call found in hooks.ts"
else
  echo "✗ stopRecording NOT found in hooks.ts"
  exit 1
fi

echo "Recording lifecycle validation passed."
