# Phishing simulation

## Purpose

Simulation measures behavior and gives employees safe practice. It is not a tool to catch and punish people. The program should publish this purpose and hold to it, since employee trust in the exercise determines whether reporting increases or declines.

## Design a simulation program

| Element | Guidance |
|---|---|
| Frequency | At least monthly for most staff, more often for high-risk tiers, spaced so that each person receives a mix of difficulty levels |
| Scheduling | Stagger send times and recipients so employees cannot warn each other, and avoid sending the same template to everyone at once |
| Difficulty | Rate each template for difficulty using a consistent rubric, such as the NIST Phish Scale, which considers cues in the message and the alignment of the lure with the recipient's work context |
| Themes | Credential harvesting, malicious attachments, malicious links, QR codes, business email compromise, help desk impersonation, and collaboration platform notifications |
| Channels | Email first, then SMS, voice, collaboration platforms, and QR codes as the program matures |
| Targeting | Align templates to role, for example invoices to finance and candidate resumes to recruiting |
| Reporting | Treat a report as the correct outcome. Track report rate and time to report alongside click rate |

## Boundaries

Agree a list of prohibited pretexts with legal, HR, and the steering committee. Common exclusions are bonuses and salary changes, layoffs, health or benefits issues, family emergencies, and any message that exploits fear about personal safety. Do not use real employee data from sensitive systems in templates. Avoid simulations during major internal events or incident response periods. Notify the SOC and help desk before each wave so they can recognize simulated traffic and respond appropriately.

## Technical setup

Allowlist simulation sending infrastructure in the email security gateway, so messages reach inboxes, and configure the report button to recognize simulated phish and acknowledge the reporter. Use dedicated domains that resemble realistic lookalikes but are not used for any other purpose. Landing pages should show a brief educational message immediately after a click, with a link to short training, and should never collect real credentials. If credentials are captured as part of the exercise, store only the fact that a submission occurred.

## Interpreting results

Click rate on its own is misleading. A decline can reflect easier templates, and a rise can reflect harder ones. Interpret results through difficulty-adjusted click rate, report rate, time to report, and credential submission rate. Look at the share of people who both click and report, since these employees recognized the issue after the fact and should be encouraged. A mature program expects the report rate to exceed the click rate over time.

## What not to do

Avoid public leaderboards and department rankings. Avoid sending the same template repeatedly to a user who has just failed. Avoid trick templates designed to maximize clicks without teaching anything. Avoid reporting individual results to managers beyond what the policy allows. Avoid running simulation without a corresponding way to report and a reply to reporters.
