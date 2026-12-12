# LinkedIn post: Tsepaki (personal profile)

Image: `linkedin-tsepaki.png` (1200×1500, 4:5)

---

I built a subscription-tracking app. The more useful lesson came afterwards, when the data showed me what my marketing was doing wrong.

Tsepaki is a bilingual (Greek/English) Android app that tracks your subscriptions and reminds you before every charge. It launches on Google Play on 19 December.

Building it was the part I expected:
• An on-device SQLite data model (12 versioned migrations, amounts stored as integer cents)
• Spending analytics: monthly and yearly totals, history by category, money saved
• A rules-based savings engine and a price catalog of 40+ services
• No bank connection, no account, no tracking

The marketing analytics was the part I didn't expect.

In the first month I posted 17 Instagram Reels, about 5,300 views in total. Then I pulled every Reel's metrics through the Windsor.ai API and looked for what separated the best Reels from the rest.

The clearest signal was the first 3 seconds.

→ My 2 best Reels had a 41–45% 3-second skip rate and reached ~11x more people than the median Reel.
→ Every Reel where 70% or more of viewers swiped away in the first 3 seconds stayed under 135 accounts.
→ 17 Reels, 0 comments. Asking questions in captions didn't start conversations. Saves came from only 3 Reels, all opening with a concrete pain point: a hidden charge, or €52 for a console nobody plays.

So I turned the findings into rules and KPIs:
• Skip rate under 50%
• Average watch time over 9 seconds
• Saves per 1,000 reach above 3

Then I automated the routine with AI agents (Claude Code) and scheduled tasks:
• Every Monday: metrics exported to CSV and a weekly KPI report
• Every evening: new comments and DMs triaged, with replies drafted
• Every Sunday: next week's Reels rendered by a small video pipeline (Playwright, FFmpeg, a text-to-speech API)

Nothing gets published or answered without my approval. The automation does the repetitive work, and I make the decisions.

My biggest takeaway as an aspiring Data Analyst: you don't need big data to make data-driven decisions. 17 rows were enough to change how I work, once I asked the right question.

If you've worked with a small dataset like this, which metric turned out to matter more than you expected?

#DataAnalytics #DataAnalyst #MarketingAnalytics #Automation #ProductDevelopment

---

First comment (links go here, not in the post): the app's Instagram @tsepaki.app, and the Google Play link once it is live.
