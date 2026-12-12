# Automation playbook (Τσεπάκι Instagram)

Instructions for the scheduled Claude sessions. The plan lives in `store/plan-30-days.md`.
Rules that always apply:
- **Never publish, reply, hide or delete anything without the owner's explicit OK in the same session.** Prepare, show, notify, wait.
- Instagram account: tsepaki.app (Windsor connector `instagram`, account id 17841423749508968).
- Voice: `store/reels/tools/tts.py` (the ElevenLabs key is injected by the proxy; never ask for it in chat).
- Captions: max 5 hashtags, in English. Never write that the voices are AI. Never show the Pro price.
- End card: before 19/12/2026 "Από 19/12 στο Google Play · Σύντομα και στο App Store"; from 19/12 "Τώρα στο Google Play · Σύντομα και στο App Store".
- Reply in Greek, to the owner in the plural (polite form).
- Commit and push work to branch `main-wlhxsp` only.

## Job 1: Monday report (Mondays 10:10 Athens)
1. Windsor `get_data` (instagram), `date_preset` last_29dT, per-reel fields: date, timestamp, media_id, media_permalink, media_caption, media_reach, media_views, media_like_count, media_comments_count, media_saved, media_shares, media_reel_skip_rate, media_reel_avg_watch_time. Also daily account fields: date, reach, views, accounts_engaged, likes, saves, shares, total_interactions. Also followers_count.
2. Save `store/reels/insights/posts-<date>.csv` and `account-daily-<date>.csv` (same format as the existing files).
3. Write `store/reels/insights/report-<date>.md` following section 5 of the plan. Compare with the previous report.
4. Commit, push, send a push notification with the 3 key numbers, and show the report in chat.

## Job 2: Evening inbox (daily 21:40 Athens)
1. Windsor `get_data`: comments of the last 3 days (comment_id, comment_text, comment_username, comment_timestamp, comment_parent_id, media_id) and messages (conversation_id, message_id, message_text, message_from_username, message_timestamp).
2. Ignore what our own account wrote and what was already answered (check `store/automation/inbox-log.md`).
3. If nothing is new: stop quietly, with no notification.
4. If something is new: draft replies with the table in section 6 of the plan, show them as a numbered list, and send a push notification: "N νέα σχόλια/DMs, οι απαντήσεις περιμένουν το ΟΚ σου".
5. Only after an OK: send them with `reply_to_comment` / `reply_to_message`, then log them in `inbox-log.md`.

## Job 3: Sunday drafts (Sundays 19:40 Athens)
1. Take the next 3 reels of the week from section 4 of the plan.
2. Write scenes as `store/reels/engine/reelNN.js` (`reel18.js` is the reference), generate the voice with tts.py (one take), render, mix, and save `store/reels/post-NN.mp4` + `cover-NN.jpg` + a caption in `store/reels/week-<n>.md`.
3. Check frames and audio levels. Commit and push (the raw.githubusercontent URL is used for publishing).
4. Send a push notification "Τα 3 reels της εβδομάδας είναι έτοιμα για έγκριση" and show them.
5. After one OK for the week: create 3 one-shot scheduled tasks at the plan's times, each publishing one approved reel with `create_video_post` (share_to_feed true, cover_url = the jpg). On a timeout, never retry: check `get_action_history` first.
