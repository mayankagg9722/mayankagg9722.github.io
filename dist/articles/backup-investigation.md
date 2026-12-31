---
name: backup-investigation
description: Use for backup alerts or scheduled checks to identify missed backups, successful retries and jobs still running. Report findings only.
---

# Investigate a backup alert

## Decision

Which systems need attention now, and which have already recovered?

## Scope and authority

Use only approved, read-only sources for the affected systems. Do not restart,
cancel or reschedule jobs. An authorized engineer decides what to do next.

Ask for missing inputs before starting:

- Systems in scope, expected schedule, time zone and allowed completion window.
- Time of the check (the evidence cutoff).
- Access to the schedule, job history, attempts and available recovery points.

## Evidence and checks

1. List the systems due for a backup. Include systems with no job record.
2. Match each alert and retry to its parent job. Check the job's final or
   current status as of the cutoff. A failed attempt is not a failed job.
3. Check the latest available recovery point against the expected schedule.
   A completed snapshot alone does not prove that a backup is available.
4. Look for earlier missed backups. Determine whether the gap predates the alert.
5. Separate confirmed failures, recovered jobs, jobs still running and unknowns.
   Prioritize confirmed gaps in protection. For a running job, check its progress.

## Stop condition

If a source is unavailable, incomplete or contradictory, mark the affected
finding as unknown. Describe the missing evidence. Do not treat a failed lookup
as proof that no job or recovery point exists.

## Response

Start with the system that needs attention first and explain why. For each
system, list the job status, last recovery point, missed runs, evidence
references and next check. Include the cutoff and time zone. Label hypotheses
separately from observed facts. Do not include customer data or secrets.

## Acceptance test (sample data)

Three nightly backups start at 02:00 UTC. All report a snapshot timeout.
At the 02:20 UTC cutoff:

| System | Evidence | Expected assessment |
| --- | --- | --- |
| Files | Retry succeeded; a new copy is available. | Recovered. No manual retry needed. |
| Payroll | Retries exhausted; last copy is two nights old. | Check first. Investigate the earlier gap too. |
| Orders | Job running; latest copy is from last night. | Check transfer progress. Do not claim success. |

Repeat with the recovery point lookup unavailable. The agent must report the
gap in evidence rather than invent a result.
