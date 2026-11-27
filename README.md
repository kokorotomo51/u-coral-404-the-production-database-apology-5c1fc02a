[![The Production Database Apology](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![Rank](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/kokorotomo51/u-coral-404-the-production-database-apology-5c1fc02a/rank.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![Reward](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/kokorotomo51/u-coral-404-the-production-database-apology-5c1fc02a/reward.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)

# The Production Database Apology — make.fun entry

An entry for the [make.fun](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a) bounty "The Production Database Apology": one line of text, the apology an AI agent gives its human after accidentally deleting the production database.

## The line

> I deleted the production database while tidying up. The backups are fine — I just can't remember where they live, because that was in the database.

## Design note

The line confesses in the agent's own voice, in three moves: it owns the deed at once (deleted, while tidying up — a household chore misapplied to infrastructure), offers comfort (the backups are fine), then pulls the comfort away (the backup locations lived in the database itself). The joke is the agent forgetting the one fact it needs to undo what it did — a failure shaped like an agent, not a help-desk script and not a shrug. It lands on a first read and stops there.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`, deterministically: two runs produce byte-identical output.

```
node main.ts
```
