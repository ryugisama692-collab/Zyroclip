# ZyroClip

Personal-first AI video clipping app. This repository is public so friends can use and contribute to their own deployments.

## Current status
The responsive web interface and Cloudflare API starter are being built. Real cloud transcoding is not active yet: it requires private object storage, a job queue, an FFmpeg compute service, and an AI transcription/highlight service. The API deliberately returns a clear 503 instead of pretending a clip was rendered.

## Pipeline
1. Upload a video or submit a permitted source URL.
2. Store the source in private object storage.
3. Queue a processing job.
4. A cloud worker transcribes, selects highlights, and renders clips with FFmpeg.
5. Return downloadable clips.

## Preview
Open `index.html` in a browser. Upload and URL submission require a deployed API.

## Cloudflare
See `worker/worker.js` and `worker/wrangler.toml`. Configure a private R2 bucket named `zyroclip-private` before enabling uploads. The Cloudflare Worker handles API requests, not heavy video transcoding.

## Responsible use and costs
- Only process videos you own or have permission to use.
- YouTube URL ingestion must respect YouTube's terms and source permissions.
- Cloud transcoding, storage, and AI inference can incur charges.
