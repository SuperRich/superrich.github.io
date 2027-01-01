---
layout: post
title: "Building an AI Presenter with Skydive"
date: 2027-01-01 18:00:00 +0000
categories: dev
---

I've been building apps during Christmas. I've given this a go today using Skydive and Astra 6.3's persistent mode. It's an AI presenter I've called TakeOne. I want to see how close I can get to HeyGen: something that looks and sounds like me and can deliver a video lesson.

Here's a still and a short example from the current test.

<div class="presenter-media">
  <img width="885" height="1187" alt="TakeOne AI presenter" src="/assets/Screenshot%202027-01-01%20at%2018.04.21.png" />
  <video controls playsinline preload="metadata" aria-label="TakeOne voice and animation test" width="480" src="/assets/Rich%20-%20Newcastle%20voice%20test.mp4">
    <track kind="captions" srclang="en" label="English" src="/assets/takeone-en.vtt" default>
  </video>
</div>

That looks like me, but the voice is just not quite right. It sounds a bit Scottish rather than Geordie, and it's too polished. It misses the "you know" I naturally say and the "like" I sometimes put at the end of a sentence. The shoulders are stiff as well, which makes the avatar look robotic.

I chose distilling an LLM as the test lesson. It came out too technical. I want to go back to basics and try something closer to ten minutes rather than half an hour.

## How I've been trying it

I'm running TakeOne on my Mac and using RunPod, a cloud GPU service, for some tests. TakeOne is separate from HeyGen. The app uses Python, FastAPI and JavaScript; I've been working with my recordings, a portrait and motion references. I haven't settled on one combination. For voice I've tried Qwen3-TTS, Pocket TTS, ZipVoice and Chatterbox Turbo. For the presenter I've tried Ditto, Anipixa and a fitted 3D presenter.

There are a few ways to check the voice. Whisper and other speech recognition comparisons help check the words. Speaker embeddings compare the generated voice with my recording. They can't tell me whether it actually sounds like me, though. I still have to listen.

I've also tried MuseTalk and custom phonetic timing for lip sync, with FFmpeg bringing audio and video together. Different tests used different combinations.

## RunPod

For one test I used a RunPod RTX 4090 GPU with a 7.05-second voice recording, its matching words and a portrait. I tried Qwen3-TTS and VoxCPM2 for the voice and FlashHead Pro for animation. The strongest voice got three of five test lines exactly right. Facial motion ran at 8.25 frames per second against a 66.67 fps target, so there was still a way to go.

A later RunPod voice run generated speech for test lines and lesson passages. I brought the audio back to my Mac, checked the words with two independent speech-recognition tools and rendered the talking-avatar frames locally. VoxCPM2 scored closer to my recorded voice, but fewer passages passed both word checks. The two TakeOne previews were 54 seconds for Qwen and 23 seconds for VoxCPM2.

I also tested a two-minute render on my Mac's CPU, using Pocket TTS and a custom presenter. It took about 67 seconds. Speed is useful, but it doesn't fix the voice or the movement.

## Looking at HeyGen

I used [morluto/rea](https://github.com/morluto/rea), a reverse-engineering repo, to look at publicly accessible parts of HeyGen's client, including engine selection and request settings. It isn't a copy of HeyGen's architecture, and it didn't reveal private models or weights. It isn't the renderer behind TakeOne either.

I'm just trying this over Christmas. HeyGen quality is the aim, not where I've got to. For now the voice and movement need more work.
