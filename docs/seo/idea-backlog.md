# Phase 2 — Future Article Idea Backlog (Ideas Only)

> **Policy**: Every item below is a **researched concept only**. Nothing has been drafted or published. Each entry is formatted to become a standalone GitHub issue labeled `idea` after owner review.

Source of truth (machine-validated): [`docs/seo/idea-backlog.json`](idea-backlog.json)

> **Metric unit note**: Read ratios in `idea-backlog.json` are percentages (`reads / views`, e.g., `68.8%`). Medium's `CTR (Views/Presentations)` column in `scripts/Medium_Stats_With_Scoring.csv` is a raw **Views/Presentations ratio** (not a percentage), so values above `1.0` occur when views arrive from outside presentations (e.g., `6.504` = `1,626 views / 250 presentations`).

## Deduplication Scope

- Checked against all **68 published imported Medium essays** and **5 hand-written engineering essays**.
- Checked against all **82 unpublished Medium drafts** recorded in `src/content/medium/import-report.json`. Excluded topics that already exist as drafts (do not recreate as new issues):
  - *Thinking About Thinking — The Inner Experiment 02*
  - *A Note to Myself — Trust*
  - *Knowledge vs Wisdom* (3 drafts)
  - *Belief vs Faith* (2 drafts)
  - *Perspective vs Perception*
  - *The Cardinal Virtues*
  - *Science & Spirituality*
  - *Why Systems Work Where Habits Fail*
  - *Reputation — The Exhausting Job of Being Someone You're Not*
  - *Alchemy of the Mind 5 — Maturity*

## Prioritized Backlog Summary

| ID | Priority | Effort | Working Title | Key Gap Filled |
| --- | --- | --- | --- | --- |
| `idea-yoga-sutras-1-2-citta-vritti` | **P1** | M (4–6h) | Yoga Sutras 1.2: Why Stillness Isn't Stopping Thought (*Citta Vṛtti Nirodhaḥ*) | Continues `The Yoga Sutras` series past 1.1 |
| `idea-stoic-detachment-vs-gita-nishkama-karma` | **P1** | L (6–10h) | Stoic Control vs. Nishkama Karma: Where Marcus Aurelius and the Bhagavad Gita Converge — and Differ | First cross-tradition bridge linking Pilots #2 & #3 |
| `idea-forgiveness-vs-boundaries-after-betrayal` | **P1** | M (4–6h) | Forgiveness Without Returning: Why Letting Go Doesn't Mean Reopening the Door | High-resonance emotional extension of Rank #1 breakout essay |
| `idea-silence-solitude-vs-loneliness` | P2 | M (3–5h) | Why Being Alone Stops Feeling Lonely Only After the Noise Settles | Dedicated solitude/silence piece for quiet-weight cluster |
| `idea-effortless-action-wu-wei-vs-karma-yoga` | P2 | L (6–8h) | Wu Wei and Karma Yoga: Two Ancient Answers to Forcing Life | Introduces Daoist philosophy with non-flattening comparison |
| `idea-grief-and-impermanence-across-traditions` | P2 | M (5–7h) | Living With Loss Without Turning It Into a Lesson Too Soon | Balances reframing-heavy catalog with nuanced grief essay |
| `idea-attention-as-devotion-prayer-meditation` | P2 | L (6–8h) | Attention as Devotion: What Prayer, Meditation, and Deep Craft Share | Cross-faith + engineer/writer bridge |
| `idea-living-with-uncertainty-without-fake-certainty` | P3 | M (4–6h) | Why We Borrow Certainty When We're Really Afraid of Not Knowing | Emotional sequel to March 2026 certainty essay |

## Creating GitHub Issues (Manual Step After Approval)

Remote GitHub issues were **not** created autonomously from this branch. Once the owner approves which ideas to promote, ensure the `idea` label exists in the repository and create each issue from its entry in `docs/seo/idea-backlog.json`:

```bash
# Example (run manually after reviewing docs/seo/idea-backlog.json):
gh label create idea --description "Future article concept (not drafted or approved for publish)" --color "BFD4F2"
```

Every issue should retain: working title, audience question, search intent/evidence, relation to existing essays, deduplication check, unique thesis, primary source suggestions, outline, estimated effort, and priority.
