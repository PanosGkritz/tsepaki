# LinkedIn post: Tsepaki, the whole journey (personal profile)

Image: `linkedin-tsepaki-journey.png` (1200×1500, 4:5)

---

A month ago Tsepaki was an empty project folder. On 19 December it launches on Google Play.

It started with a simple annoyance: subscriptions you forget about until the charge hits your card. Free trials that quietly turn into payments. Prices that go up without anyone noticing.

So I built Tsepaki, a bilingual (Greek/English) Android app that tracks your subscriptions and reminds you before every charge.

𝗛𝗼𝘄 𝗜 𝗯𝘂𝗶𝗹𝘁 𝗶𝘁
• React Native, Expo and TypeScript, with Claude Code as my AI pair-programmer
• An on-device SQLite database (12 versioned migrations, amounts stored as integer cents)
• Spending analytics: monthly and yearly totals, history by category, money saved, a yearly recap
• A rules-based savings engine and a price catalog of 40+ services with Greek plans and prices
• Privacy by design: no bank connection, no account, no tracking
• About 12,000 lines of TypeScript and 68 commits, then a closed beta with 15 testers

Working with AI didn't mean "press a button and get an app". I still had to decide the data model, the product logic and what to cut, and test everything on a real phone. What changed was speed: one person could ship in weeks what used to take a small team months.

𝗪𝗵𝗮𝘁 𝘄𝗲 𝗯𝘂𝗶𝗹𝘁 𝗻𝗲𝘅𝘁: 𝗮 𝗺𝗮𝗿𝗸𝗲𝘁𝗶𝗻𝗴 𝘀𝘆𝘀𝘁𝗲𝗺
Building the app turned out to be half the work. People also need to hear about it, so I started an Instagram account and posted 17 Reels in the first month (~5,300 views).

Then I did what a Data Analyst would do: I pulled every Reel's metrics through the Windsor.ai API and looked for patterns.
→ The first 3 seconds decided everything. My 2 best Reels had a 41–45% skip rate and reached ~11x more people than the median Reel.
→ Questions in captions brought 0 comments. Saves came from Reels that opened with a concrete problem.

With Claude, I turned those findings into KPIs and an automated workflow:
• Every Monday: metrics exported to CSV and a weekly KPI report
• Every evening: new comments and DMs triaged, with replies drafted
• Every Sunday: next week's Reels produced by a small video pipeline (Playwright, FFmpeg, a text-to-speech API)

Nothing gets published or answered without my approval. The automation does the repetitive work, and I make the decisions.

𝗪𝗵𝗮𝘁 𝗜 𝘁𝗼𝗼𝗸 𝗮𝘄𝗮𝘆
1. AI amplifies judgement; it doesn't replace it.
2. You don't need big data to make data-driven decisions. 17 rows were enough to change how I work.
3. Shipping is the start. Measuring is what tells you what to do next.

If you've built something with AI tools recently, what surprised you most: the speed, or how much judgement it still needed?

#DataAnalytics #AI #MobileDevelopment #Automation #ProductDevelopment

---

First comment (links go here, not in the post): the app's Instagram @tsepaki.app, and the Google Play link once it is live.
