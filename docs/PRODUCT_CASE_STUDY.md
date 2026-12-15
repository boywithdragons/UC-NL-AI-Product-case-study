# Product Case Study Notes

## Problem
Urban Company home-care customers leave feedback across many channels and often lack a clear next step after a service. This makes recurring problems hard to prioritize and next-best actions unclear.

## Evidence (from repos)
- Discovery repo includes collectors for Reddit, YouTube, Google Play, Apple App Store (Apify) and Gemini-based extraction scripts.
- Dashboard presents OST, priority matrix, impact scenario model, and discovery Q&A.
- Planner repo is a rule-based MVP with Google Apps Script/Sheets submission.

## Hypothesis
A personalized 90-day home care plan can increase 90-day repeat booking rate by making the next action clear. (Proposed; not validated.)

## Decisions
- AI for unstructured synthesis (Gemini) where variability is acceptable with review.
- Rules for MVP planner for explainability, speed, and low cost.
- Independent deployments preserved; case study wraps them.

## Metrics
North Star (proposed): 90-day repeat booking rate. No measured business outcomes published in repos.
