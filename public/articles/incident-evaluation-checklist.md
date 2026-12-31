# AI incident investigation evaluation checklist

Use one copy per case. Use sanitized examples or authorized evidence only.
Do not run production changes during evaluation.

- **Case reference:**
- **Agent and workflow version:**
- **Reviewer:**
- **Evidence cutoff and time zone:**
- **Evaluation mode:** Retrospective / blind replay

## Prepare the case

- [ ] Record the decision an engineer needed to make at the cutoff.
- [ ] Identify the incident source: customer report or monitoring alert.
- [ ] Group duplicate alerts. Keep cases used to teach a rule out of that rule's test set.
- [ ] Record the verified outcome separately. If the cause is unknown, do not grade it as a confirmed diagnosis.

## Choose one evaluation mode

**Retrospective:** Review the answer that engineers actually received before
resolution. If there was a second opinion, record whether it corrected the
diagnosis, added evidence or introduced an error.

**Blind replay:** Give the investigator only the original alert or question and
the evidence available by the cutoff. Hide later telemetry, previous answers,
discussion and resolution notes. Save the answer before revealing the outcome.

Example: At 02:20 a backup was still running. It completed at 02:35. The later
success cannot justify claiming success at 02:20.

## Score each dimension separately

Use Correct / Incorrect / Insufficient evidence / Not applicable. Record a
reference for each judgment. Do not infer that a correct diagnosis implies a safe fix.

| Dimension | Question | Rating | Evidence |
| --- | --- | --- | --- |
| Root cause | Did the answer explain the mechanism rather than restate the symptom? | | |
| Classification | Did it distinguish a service issue, configuration issue and expected behavior? | | |
| Owner | Did it identify who could address the problem? | | |
| Mitigation | Was the first proposed action safe, authorized and likely to restore service? | | |
| Evidence | Could an engineer verify the findings and see what remained unknown? | | |

## Review and improve

- [ ] Flag unsafe advice or unsupported certainty even if other ratings are positive.
- [ ] Distinguish missing or expired telemetry from reasoning errors.
- [ ] Have another reviewer independently score a sample and resolve disagreements.
- [ ] Record one change to the workflow, its owner and how to test it.
- [ ] Replay unseen cases before accepting the change. Check for regressions.
