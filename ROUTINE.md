# Weekly run

You are unattended. Do not ask questions. If a step fails, stop, post nothing,
and notify the owner with the step and the exact reason.

1. **Setup.** `npm install --no-fund --no-audit`. Make sure
   `ELEVENLABS_API_KEY` is set (environment or `.env`).
2. **Pick 3 tools.** Read the header of `src/episode.ts`. Search the web for AI
   tools launched in the last 3 weeks. Skip anything in `HISTORY.md` or in the
   last 15 Buffer posts. Open each maker's own announcement and confirm the
   launch date, what it does, who can use it and the price. If a claim is only
   on a news site, leave it out or attribute it. If fewer than 3 tools can be
   confirmed, stop and say so.
3. **Write the episode.** Edit only `src/episode.ts`: DATE, TOOLS, MEDIA, LINES,
   HOOK_MEDIA, YT_TITLE, BLURBS. Use official press images or video.
4. **Look.** `bash run.sh stills`, then open `out/contact-sheet.png`. Check for
   cropped names, text over text, blank media, and pictures that do not match
   the tool. Fix and repeat. This costs nothing while the words are unchanged.
5. **Render.** `bash run.sh`. Target length 36 to 45 seconds.
6. **Post through Buffer** (organization "My Organization"). Do not use Make.
   - Check `list_posts` for the last 7 days and everything scheduled. If this
     episode is already there, stop.
   - `upload_asset` with `file` (name and exact size of `out/upload.mp4`), then
     one PUT of the file to the URL it returns. Wait until the asset is ready.
   - `list_channels`, then `create_post` once for EVERY connected channel, `mode: addToQueue`,
     `schedulingType: automatic`, not a draft:
     - YouTube: text `out/youtube.txt`, title `out/yt_title.txt`, type `short`,
       categoryId `28`, `isAiGenerated: true`, not made for kids.
     - Instagram: text `out/instagram.txt`, type `reel`, `shouldShareToFeed: true`,
       `isAiGenerated: true`.
     - TikTok: text `out/tiktok.txt`, `isAiGenerated: true`.
     - LinkedIn: text `out/linkedin.txt`.
   - If a call errors or times out, check `list_posts` before trying again, so
     nothing is posted twice.
   - Confirm every post with `list_posts` and note their status and due times.
7. **Record.** Add the date and the 3 tools to `HISTORY.md`, commit it with
   `src/episode.ts` and `src/timing.json`, and push.
8. **Report.** Tools and source links, length, each post's status and time, and
   ElevenLabs characters left.
