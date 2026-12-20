# Automation playbook (Τσεπάκι Instagram)

Instructions for the scheduled Claude sessions. The plan lives in `store/plan-30-days.md`.
Rules that always apply:
- **Never publish, reply, hide or delete anything without the owner's explicit OK in the same session.** Prepare, show, notify, wait.
- Instagram account: tsepaki.app (Windsor connector `instagram`, account id 17841423749508968).
- Voice: `store/reels/tools/tts.py` (the ElevenLabs key is injected by the proxy; never ask for it in chat).
- Captions: max 5 hashtags, in English. Never write that the voices are AI. Never show the Pro price.
- End card: until Google Play production access is approved and the app is live, "Σύντομα στο Google Play · Σύντομα και στο App Store" (no date). After launch, "Τώρα στο Google Play · Σύντομα και στο App Store". The launch reel (★) goes in the first slot after the app is actually live on Google Play: check the Play listing first.
- Reply in Greek, to the owner in the plural (polite form).
- Commit and push work to branch `main-wlhxsp` only.

## Job 1: Monday report (Mondays 10:10 Athens)
1. Windsor `get_data` (instagram), `date_preset` last_29dT, per-reel fields: date, timestamp, media_id, media_permalink, media_caption, media_reach, media_views, media_like_count, media_comments_count, media_saved, media_shares, media_reel_skip_rate, media_reel_avg_watch_time. Also daily account fields: date, reach, views, accounts_engaged, likes, saves, shares, total_interactions. Also followers_count.
2. Save `store/reels/insights/posts-<date>.csv` and `account-daily-<date>.csv` (same format as the existing files).
3. Write `store/reels/insights/report-<date>.md` following section 5 of the plan. Compare with the previous report.
4. Commit, push, send a push notification with the 3 key numbers, and show the report in chat.

## Job 2: Evening comments (daily 21:40 Athens)
1. Windsor `get_data`: comments of the last 3 days (comment_id, comment_text, comment_username, comment_timestamp, comment_parent_id, media_id). DMs cannot be read: Instagram does not give Windsor the messaging permission, so do not try.
2. Ignore what our own account wrote and what was already answered (check `store/automation/inbox-log.md`).
3. If nothing is new: stop quietly, with no notification.
4. If something is new: draft replies with the table in section 6 of the plan, show them as a numbered list, and send a push notification: "N νέα σχόλια: οι απαντήσεις περιμένουν το ΟΚ σας".
5. Only after an OK: send them with `reply_to_comment`, then log them in `inbox-log.md`.

## Job 3: Sunday drafts (Sundays 21:40 Athens)
From 20/12: **2 reels a week** (Wednesday 21:00, Sunday 12:00 Athens) in the **new visual style** (`store/reels/style-v2.md`). Google Play launch moved to about mid-January 2027: say «Σύντομα στο Google Play», no date. Never show the Pro price.
1. Take the next 2 reels of the week from section 4 of the plan.
2. Write scenes as `store/reels/engine/reelNN.js` (`reel18.js` is the reference), generate the voice with tts.py (one take), render, mix, and save `store/reels/post-NN.mp4` + `cover-NN.jpg` + a caption in `store/reels/week-<n>.md`.
3. Check frames and audio levels. Commit and push (the raw.githubusercontent URL is used for publishing).
4. Send a push notification "Τα 2 reels της εβδομάδας είναι έτοιμα για έγκριση" and show them.
5. After one OK for the week: create 2 one-shot scheduled tasks at the plan's times, each publishing one approved reel with `create_video_post` (share_to_feed true, cover_url = the jpg). On a timeout, never retry: check `get_action_history` first.
