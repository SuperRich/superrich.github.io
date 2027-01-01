---
layout: post
title: "Building an AI Presenter with Skydive"
date: 2027-01-01 18:00:00 +0000
categories: dev
---

I've been building apps during Christmas. I've given this a go today using Skydive and Astra 6.3's persistent mode. It's an AI presenter I've called TakeOne. I want to see how close I can get to HeyGen: something that looks and sounds like me and can deliver a video lesson.

Here's a still and a short example from the current test.

e.<img width="885" height="1187" alt="Screenshot 2027-01-01 at 18 04 21" src="https://github.com/user-attachments/assets/8ebeaad6-26ba-4479-b562-b0d5396b5011" />



<video controls width="480" src="https://github.com/user-attachments/assets/899d2eee-c139-4afe-a27e-30ee42407acd"></video>



That looks like me, but the voice is just not quite right. It sounds a bit Scottish rather than Geordie, and it's too polished. It misses the "you know" and "like" I naturally say. The shoulders are stiff as well, which makes the avatar look robotic.

I chose distilling an LLM as the test lesson. It came out too technical. I want to go back to basics and try something closer to ten minutes rather than half an hour.

## How I've been trying it

TakeOne is separate from HeyGen. The app uses Python, FastAPI and JavaScript; I've been working with my recordings, a portrait and motion references. I haven't settled on one combination. For voice I've tried Qwen3-TTS, Pocket TTS, ZipVoice and Chatterbox Turbo. For the presenter I've tried Ditto, Anipixa and a fitted 3D presenter.

There are a few ways to check the voice. Whisper and other speech recognition comparisons help check the words. Speaker embeddings compare the generated voice with my recording. They can't tell me whether it actually sounds like me, though. I still have to listen.

I've also tried MuseTalk and custom phonetic timing for lip sync, with FFmpeg bringing audio and video together. Different tests used different combinations.

## RunPod

RunPod did work. On an RTX 4090 I used a 7.05-second recording, its matching words and a portrait to try Qwen3-TTS, VoxCPM2 and FlashHead Pro. The comparison footage stayed on the Mac. The strongest voice got three of five test lines exactly right. Facial motion ran at 8.25 fps against a 66.67 fps target, so there was still a way to go.

A later GPU voice run generated test lines and lesson passages. I brought the files back to the Mac for two independent word checks and rendered the talking-avatar frames locally. VoxCPM2 scored closer to my recorded voice, but fewer passages passed both checks. The two TakeOne previews were 54 seconds for Qwen and 23 seconds for VoxCPM2.

I also compared a local CPU test. A two-minute Pocket TTS and custom-presenter render took about 67 seconds. Speed is useful, but it doesn't fix the voice or the movement.

## Looking at HeyGen

I used [morluto/rea](https://github.com/morluto/rea), a reverse-engineering repo, to look at publicly accessible parts of HeyGen's client, including engine selection and request settings. It isn't a copy of HeyGen's architecture, and it didn't reveal private models or weights. It isn't the renderer behind TakeOne either.

I'm just trying this over Christmas. HeyGen quality is the aim, not where I've got to. For now the voice and movement need more work.
