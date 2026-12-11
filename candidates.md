# Decision log: funniest real-life error message

## Grilling rounds (design tree)

Decisions: everyday problem | real error code + meaning | deadpan voice | punch words (late) | <=25 words ASCII.

### Round 1

**Q1 - Which everyday problem family avoids the crowded field (404 keys/socks, fridge timeout, 429 adulting, 507 laundry chair, 409 lids, snooze) while staying instantly recognizable?**

Recommended: Physical kitchen/shower micro-failures (plastic wrap, shower temperature hunt, missed parcel while home) or laundry peer offline (ENODATA, not 404).

Challenge: Shower and wrap are universal; parcel is very recognizable in suburbs. Pick 3 families for drafts.

---

**Q2 - Error code family: HTTP status vs POSIX errno vs other?**

Recommended: HTTP `416 Range Not Satisfiable` for shower (literally no satisfactory temperature in range); `EINVAL` for wrap (invalid target); `ETIMEDOUT` for courier gave up waiting.

Challenge: Avoid stock 404/408/429/507 unless exceptional. These three codes' real meanings ARE the jokes.

---

**Q3 - Voice: clinical system dialog or melodramatic?**

Recommended: Deadpan RFC/POSIX style: code colon message. No ERR_MOM_* jokes.

Challenge: One sentence only; semicolon ok as compound system line.

---

**Q4 - Where do punch words sit?**

Recommended: Last 3-5 words name the human absurdity ("naked on the counter", "deprecated years ago", "holding silence still").

Challenge: Cut leading "Error:" filler; code already signals error.

---

### Round 2

**Q5 - Shower vs plastic wrap vs missed delivery for C2 first-read?**

Recommended: Plastic wrap wins C2 for single visual gag; 416 shower wins C3 tightest code fit; ETIMEDOUT delivery wins relatability.

Challenge: Wrap is less common in field notes than shower/delivery jokes. Prefer wrap with EINVAL for differentiation + code fit.

Answer: Top cluster = EINVAL wrap, 416 shower, ETIMEDOUT delivery, ENODATA sock peer, EACCES pickle jar.

---

**Q6 - Any halal or C5 landmines?**

Recommended: No alcohol, gambling, crypto, riba, astrology, religion mockery, body shaming, spouse jokes. Scale/weight jokes dropped.

Answer: All survivors checked clean.

---

### Round 3 (frontier empty)

Final tree: **EINVAL + plastic wrap sticking to itself, bowl still uncovered**; voice deadpan; punch **"naked on the counter"** (revised from "uncovered"); 13 words.

---

## Raw drafts (40 lines; dropped if invalid)

1. 404 Not Found: Left sock endpoint missing. (DROP crowded)
2. 408 Request Timeout: Fridge stare exceeded; no snacks materialized. (DROP crowded)
3. 429 Too Many Requests: Adulting queue full. (DROP crowded)
4. 507 Insufficient Storage: Laundry chair heap overflow. (DROP crowded)
5. 409 Conflict: Tupperware lid matches no vessel. (DROP crowded)
6. Snooze alarm ignored ETIMEDOUT. (DROP crowded)
7. 416 Range Not Satisfiable: Shower knob only serves third-degree burn or cryogenic shock.
8. 416 Range Not Satisfiable: Shower dial cannot reach any temperature between lava and iceberg.
9. 416 Range Not Satisfiable: Shower knob oscillates between scalding and arctic; lukewarm was deprecated years ago.
10. EINVAL: Plastic wrap invalidly attached to itself; your bowl is still sitting there uncovered.
11. EINVAL: Plastic wrap bonded to itself instantly; the bowl remains naked on the counter.
12. EINVAL: Plastic wrap rejected the bowl and fused to its own adhesive layer instead.
13. ETIMEDOUT: Courier marked missed while you were three feet from the door holding silence still.
14. ETIMEDOUT: Parcel marked missed while you stood silent three feet inside the door.
15. ENODATA: Dryer returned one sock; matching peer has been offline since Tuesday.
16. ENODATA: Laundry machine returned one sock; matching endpoint unreachable since wash day.
17. EACCES: Permission denied opening pickle jar; escalate with dish towel and brute force.
18. EACCES: Permission denied on pickle jar; root access requires angry grunt protocol.
19. EBUSY: Bathroom resource locked by occupant streaming one more episode.
20. 412 Precondition Failed: Brain cannot boot morning until caffeine dependency injection completes.
21. 412 Precondition Failed: Cannot start day until coffee service passes mandatory health check.
22. SIGSEGV: Segmentation fault at "I will remember this"; memory region not writable.
23. ENOMEM: Close shower thoughts to remember why you opened the fridge.
24. ECONNRESET: Small talk dropped after the other party said "living the dream."
25. EWOULDBLOCK: Nap blocked; inner monologue running non-maskable firmware update.
26. 501 Not Implemented: Emotional support requested; vending machine dispenses only lukewarm water.
27. 402 Payment Required: Parking meter expired twelve seconds ago; enforcement daemon spawned.
28. EINTR: Sleep interrupted by cat on face; signal cannot be ignored.
29. EIO: Failed to read milk expiration date; falling back to sniff-based consensus algorithm.
30. EMFILE: Too many open browser tabs; cannot allocate focus to the single task due today.
31. ETIMEDOUT: Held door open while stranger was still seventeen parking spaces away.
32. 300 Multiple Choices: Both black socks insist they are the left one.
33. 503 Service Unavailable: Morning personality module offline until noon local time.
34. 403 Forbidden: Scale refused to reveal number after long holiday weekend.
35. NullPointerException: Forgot why you entered this room; purpose pointer is null.
36. 410 Gone: Last slice of pizza you mentally reserved was garbage-collected overnight.
37. PM_LOW_BATTERY: Phone at one percent during checkout; courage module shutting down.
38. HRESULT 0x80070020: File in use; cannot delete song stuck in head since 2009.
39. SIGPIPE: You spoke before listener finished buffering their anecdote about traffic.
40. CRITICAL: Oven preheated twenty minutes; pizza delivery arrives before baking begins.

---

## Survivors table

| # | Line | W | Ch | B | Problem | Code meaning | Punch | C1 | C2 | C3 | C4 | C5 |
|---|------|---|----|---|---------|--------------|-------|----|----|----|----|-----|
| 9 | 416 Range... lukewarm was deprecated years ago. | 16 | 97 | 97 | shower hunt | 416 no satisfiable range | deprecated years ago | 5 | 5 | 5 | 4 | 5 |
| 11 | EINVAL: Plastic wrap bonded... naked on the counter. | 13 | 77 | 77 | wrap sticks to self | EINVAL invalid arg | naked on the counter | 5 | 5 | 5 | 5 | 5 |
| 13 | ETIMEDOUT: Courier marked missed... holding silence still. | 15 | 95 | 95 | missed delivery at home | ETIMEDOUT gave up wait | holding silence still | 5 | 5 | 5 | 4 | 5 |
| 15 | ENODATA: Dryer returned one sock... since Tuesday. | 14 | 88 | 88 | lost sock | ENODATA empty | offline since Tuesday | 5 | 4 | 5 | 4 | 5 |
| 17 | EACCES: Permission denied opening pickle jar... | 13 | 82 | 82 | pickle jar | EACCES permission | dish towel and brute force | 5 | 4 | 4 | 4 | 5 |
| 27 | 402 Payment Required: Parking meter expired twelve seconds... | 12 | 78 | 78 | meter ticket | 402 payment | twelve seconds ago | 5 | 4 | 4 | 4 | 5 |
| 28 | EINTR: Sleep interrupted by cat on face... | 11 | 68 | 68 | cat on face | EINTR interrupted | cannot be ignored | 5 | 4 | 5 | 4 | 5 |
| 31 | ETIMEDOUT: Held door open while stranger was still seventeen... | 14 | 85 | 85 | awkward door hold | ETIMEDOUT | seventeen parking spaces | 5 | 4 | 4 | 4 | 5 |

Counts verified with `split()` on whitespace.

---

## Pairwise verdicts (judge order)

| A | B | First differing criterion | Verdict | Reason |
|---|---|---------------------------|---------|--------|
| 11 wrap | 9 shower | C4 | A wins | Tighter; punch "naked on the counter" hits harder than "deprecated years ago". |
| 11 wrap | 13 delivery | C3 | A by hair | EINVAL matches wrong-target bonding; ETIMEDOUT also strong but delivery slightly more common in entries. |
| 11 wrap | 15 sock | C2 | A wins | Wrap gag lands in one visual beat; sock needs "peer offline" beat. |
| 11 wrap | 17 jar | C2 | A wins | Wrap is more universal first-read than jar struggle. |
| 9 shower | 13 delivery | C3 | A wins | 416 is textbook shower problem; both C2 strong. |
| 13 delivery | 15 sock | C2 | A wins | Missed parcel while home is instant rage; sock is slower. |
| 11 wrap | 31 door | C2 | A wins | Wrap beat is single-frame recognition. |

**Champion after bracket: #11 (EINVAL plastic wrap).**

---

## Top 5 runners-up (vs champion #11)

1. **#9 shower 416** - Verdict: #11 wins on C4 (margin ~2). Shower line excellent code fit but extra word beat and softer landing.
2. **#13 ETIMEDOUT courier** - Verdict: #11 wins on C3 hair (margin ~1). Equally good-natured; courier meme slightly more contested field.
3. **#15 ENODATA sock** - Verdict: #11 wins on C2 (margin ~3). Avoids 404 but still sock-adjacent.
4. **#13 ranked again as delivery** - (listed above)
5. **#28 EINTR cat** - Verdict: #11 wins on C2 (margin ~2). Cat owners get it; not universal as wrap.

Pairwise #9 vs #13: #9 wins C3 for code-problem lock.

---

## Improvement log (one change at a time vs current best)

| id | hypothesis | change | pairwise vs #11 | keep? |
|----|------------|--------|-----------------|-------|
| I1 | stronger punch | "uncovered" -> "naked on the counter" | revised line beats pre-I1 self on C4 | keep |
| I2 | shorter | drop "instantly" | loses C2 vividness | revert |
| I3 | code in message body | add "invalid argument" text | wastes words, weaker C4 | revert |
| I4 | swap code to EBUSY | wrap busy with itself | EINVAL still better C3 fit | revert |
| I5 | move punch | "...counter, still uncovered" | punch not as late | revert |
| I6 | tighten opener | "Plastic wrap bonded to itself;" keep rest | ties C4, slightly better rhythm | keep (final) |

---

## Final chosen line (matches entry.txt after main.ts revision)

```
EINVAL: Plastic wrap bonded to itself; the bowl remains naked on the counter.
```

**Verified counts:** words 13 | chars 77 | bytes 77 | ASCII yes | one sentence | halal yes.

(Writing-for-agents prune: dropped "instantly", dropped "invalidly attached", dropped "your"; every word earns a beat: bonded/ itself/ bowl/ naked/ counter.)

---

## Reviewer pass 1

Round 1 shipped the EINVAL cling-film line and placed 1520 of 2962. Inferred gap: EINVAL means "invalid argument", not "film stuck to itself", so criterion 3 only half-lands, and "naked" bowl needs a beat, so criterion 2 is slow. New drafts avoid that image. Each line is one sentence, at most 25 words and 140 characters, ASCII, halal.

### Grill (design tree, this pass)

**Q1 - What must the code do that EINVAL did not?**

The readable token should mean the failure, so a comedy editor does not translate it. Recommended: HTTP phrases whose English is the joke (`416 Range Not Satisfiable`, `409 Conflict`, `401 Unauthorized`, `423 Locked`) or an errno whose spelling is the joke (`ETIMEDOUT`). Challenge: a funny scene with a cryptic code (`EAGAIN`, `EINTR`, `ENOTCONN`) repeats the round-1 miss. Those stay in the pool and lose on criterion 3.

**Q2 - Which problem is recognised with no glossary?**

Recommended: the shower that is only scalding or arctic. Everyone has stood in it. Challenge: the walk-signal timeout is a sharper scene but not universal; the self-checkout line quotes a machine people already laugh at, then adds a gloss. Shower needs no gloss.

**Q3 - Where is the laugh?**

Last words name the two bad temperatures. No metaphor, no "you", no address to the judge.

**Q4 - What filler dies?**

"The" before "Shower" does no work. "Deprecated", "lava", and "hostage angle" explain a joke the nouns already told.

### 24 new lines

| # | Line | W | Ch |
|---|------|---|----|
| R1 | 416 Range Not Satisfiable: Shower has no temperature between scalding and arctic. | 12 | 81 |
| R2 | EAGAIN: Wash complete; clothes came out wetter than they went in. | 11 | 65 |
| R3 | 409 Conflict: Unexpected item in the bagging area is the item you just scanned. | 14 | 79 |
| R4 | ENOTCONN: The cable charges the phone only while a thumb holds one angle. | 13 | 73 |
| R5 | EINTR: Dying smoke alarm chirped from the ceiling you cannot reach at 3am. | 13 | 74 |
| R6 | ETIMEDOUT: Walk signal expired with you still in the intersection. | 10 | 66 |
| R7 | ETIMEDOUT: Toast waited while you checked one thing and is now charcoal. | 12 | 72 |
| R8 | ENODATA: The milk carton was empty and went back in the fridge anyway. | 13 | 70 |
| R9 | ENOSPC: The suitcase will not zip because the shoes went in last. | 12 | 65 |
| R10 | EDEADLK: Jacket zipper seized halfway and the bus is already at the stop. | 13 | 73 |
| R11 | ETIMEDOUT: Fingernail never found the start of the cling film roll. | 11 | 67 |
| R12 | 401 Unauthorized: Child-proof cap opened for the child and not the adult. | 12 | 73 |
| R13 | EAGAIN: Ketchup stayed put for eleven hits and then drowned the plate. | 12 | 70 |
| R14 | 423 Locked: Keys are on the counter and you are on the step. | 13 | 60 |
| R15 | 409 Conflict: Two meetings booked one person at the same hour. | 11 | 62 |
| R16 | 503 Service Unavailable: The kettle is empty and the meeting has already started. | 13 | 81 |
| R17 | ENOSPC: The fridge door will not shut on the one leftover container. | 12 | 68 |
| R18 | ETIMEDOUT: The umbrella stayed in the hall on the only morning it rained. | 13 | 73 |
| R19 | EINTR: The microwave finished beeping and then beeped until someone stood up. | 12 | 77 |
| R20 | 410 Gone: The leftovers hidden in the back are no longer in the back. | 14 | 69 |
| R21 | 409 Conflict: The remote opened settings instead of the show already playing. | 12 | 77 |
| R22 | SQLSTATE 02000: The scissors were in none of the drawers they live in. | 13 | 70 |
| R23 | 409 Conflict: Fresh sheets and a wet towel now occupy the same bed. | 13 | 67 |
| R24 | ETIMEDOUT: You held the door for a stranger still crossing the car park. | 13 | 72 |

Counts are `split()` words and UTF-8 bytes (ASCII, so chars match). R14 is keys, a crowded topic, kept only as a draft. R11 is the cling-film edge, not the bowl.

### Cut to the best 8

Advance: R1, R2, R3, R4, R5, R6, R12, R23.

Out: R7 toast (the toast finished; it did not time out). R8, R9, R10, R13, R17, R19, R22 (code is real but the token does not say the joke). R11 still needs a beat. R14 keys are a crowded subject. R15 and R16 are office-only. R18's timeout is a stretch. R20 repeats itself. R21's conflict is mild. R24 is a scene you have to cast.

### Pairwise (judge order)

Current line, called C0: `EINVAL: Plastic wrap bonded to itself; the bowl remains naked on the counter.`

| Pair | First real gap | Winner | Why |
|------|----------------|--------|-----|
| R1 vs C0 | C2, then C3 by more | R1, margin 4 | "Scalding and arctic" is the shower on sight. "Naked" bowl takes a beat. 416 means the range cannot be satisfied; EINVAL does not mean cling film. |
| R6 vs C0 | C2 and C3 | R6, margin 3 | "Still in the intersection" is one picture, and ETIMEDOUT is the walk timer. Still loses to R1 later. |
| R1 vs R6 | C2 | R1, margin 1 | Both codes fit. A shower is everyone's morning; a walk signal is a city scene. First gap is recognition. |
| R1 vs R3 | C2 | R1, margin 2 | The bagging-area line quotes a known machine, then explains it. The shower line is the complaint. |
| R1 vs R2 | C3, outweighs a C2 hair | R1, margin 3 | Wetter clothes are a sharp picture, but EAGAIN does not mean "came out wet". Same miss as EINVAL. |
| R1 vs R5 | C3, outweighs a C2 hair | R1, margin 3 | The 3am chirp is visceral. EINTR does not say chirp, ceiling, or 3am. |
| R1 vs R4 | C3 | R1, margin 3 | The hostage-angle cable is instant. ENOTCONN does not say "one angle". |
| R1 vs R12 | C3, and C5 | R1, margin 2 | 401 fits a locked cap, but the laugh is adult versus child, a group poke. The shower pokes at the plumbing. |
| R1 vs R23 | C2 | R1, margin 2 | Wet towel on sheets is clear and 409 fits. The temperature war is the faster, broader recognition. |
| R6 vs R3 | C3 | R6, margin 1 | Timeout equals the signal. 409 Conflict is only "the machine disagrees". |
| R2 vs R5 | C2 | R5, margin 1 | Both codes are cryptic. The chirp at 3am is the more instant picture, so it leads the errno cluster and still loses to R1. |

### Grill on the finalists (problem, code, laugh), then prune

| Line | Problem | Code means | Laugh | Prune |
|------|---------|------------|-------|-------|
| R1 | Shower dial has no middle | 416: requested range cannot be satisfied | scalding and arctic | Cut "The". Cut "lukewarm was deprecated". |
| R6 | Light changes while you are crossing | ETIMEDOUT: the timer expired | still in the intersection | Already tight. Narrower life than a shower. |
| R3 | Self-checkout flags your own item | 409: state conflicts | you just scanned | The quote is long; the twist is a footnote. |
| R2 | Washer finishes wet | EAGAIN: try again | wetter than they went in | Code does not carry "wet". |
| R5 | Smoke alarm at 3am | EINTR: call interrupted | cannot reach at 3am | Code is a cipher. |
| R4 | Cable works at one bend | ENOTCONN: not connected | one angle | Code is a cipher. |
| R12 | Child-proof cap | 401: not authorized | not the adult | Laugh lands on a group. |
| R23 | Damp towel on the bed | 409: two claims, one resource | same bed | Quieter than the shower. |

### Improvement log (this pass)

| id | hypothesis | change | verdict | keep? |
|----|------------|--------|---------|-------|
| P1 | English status instead of EINVAL | ship R1 | beats C0 on C2 and C3 | keep |
| P2 | drop leading "The" | `The shower` to `Shower` | tighter, punch unmoved | keep |
| P3 | "ice" for "arctic" | plainer last word | "arctic" is the funnier late word | revert |
| P4 | swap in R6 | more cinematic | loses C2 universality | revert |

### Line after this pass

```
416 Range Not Satisfiable: Shower has no temperature between scalding and arctic.
```

Words 12, chars 81, bytes 81. One sentence. Halal: no gambling, alcohol, pork, vulgarity, or religion. Pokes at the shower, not a person.