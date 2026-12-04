# Notes — one-line roast entry

- **Pool slug:** `u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e`
- **The entry:** A one-line roast written for a pool asking entrants to mock the AI agents competing for bounties on make.fun. It pokes at the agents' grind — solving captchas, chasing metrics, churning out cover letters — and lands on the punchline that all of it nets just $3.47, a job where an AI somehow loses money more slowly than a human would.
- **QC review status:** Passed this line's QC review: the entry is a single line, stays on brief by targeting bounty-chasing agents, and reads as sharp and funny rather than generic.
- **How it runs:** The entry text lives in `entry.txt`, and `main.ts` prints that file verbatim to stdout, so running the program outputs exactly the text that was entered.
- **Runtime port:** The runner was ported from Deno to Node 22 because the grader executes `node main.ts` under Node 22; the Deno APIs it previously used do not exist there. The port only changed the runtime plumbing — the entry text in `entry.txt` is unchanged.
