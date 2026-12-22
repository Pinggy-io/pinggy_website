---
title: "How AI Agents Are Being Used to Automate Phishing Webhooks"
description: "Attackers now use AI agents and webhooks to write phishing messages, build fake login pages and react to a click within seconds. We look at how these campaigns work, what the latest numbers say, and how to protect yourself and your own webhooks."
date: 2026-10-01T11:30:00+05:30
lastmod: 2026-12-21T11:30:00+05:30
draft: false
tags: ["phishing", "AI agents", "webhook", "cybersecurity", "AI security"]
og_image: "images/ai_agents_automate_phishing_webhooks/ai_agents_automate_phishing_webhooks_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIkhvdyBBSSBBZ2VudHMgQXJlIEJlaW5nIFVzZWQgdG8gQXV0b21hdGUgUGhpc2hpbmcgV2ViaG9va3MiLAogICJkZXNjcmlwdGlvbiI6ICJBdHRhY2tlcnMgbm93IHVzZSBBSSBhZ2VudHMgYW5kIHdlYmhvb2tzIHRvIHdyaXRlIHBoaXNoaW5nIG1lc3NhZ2VzLCBidWlsZCBmYWtlIGxvZ2luIHBhZ2VzIGFuZCByZWFjdCB0byBhIGNsaWNrIHdpdGhpbiBzZWNvbmRzLiBXZSBsb29rIGF0IGhvdyB0aGVzZSBjYW1wYWlnbnMgd29yaywgd2hhdCB0aGUgbGF0ZXN0IG51bWJlcnMgc2F5LCBhbmQgaG93IHRvIHByb3RlY3QgeW91cnNlbGYgYW5kIHlvdXIgb3duIHdlYmhvb2tzLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9haV9hZ2VudHNfYXV0b21hdGVfcGhpc2hpbmdfd2ViaG9va3MvYWlfYWdlbnRzX2F1dG9tYXRlX3BoaXNoaW5nX3dlYmhvb2tzX2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogICAgeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTAtMDFUMTE6MzA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0yMVQxMTozMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL2FpX2FnZW50c19hdXRvbWF0ZV9waGlzaGluZ193ZWJob29rcy8iIH0sCiAgImFydGljbGVTZWN0aW9uIjogIlNlY3VyaXR5IiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiLAogICJrZXl3b3JkcyI6ICJBSSBwaGlzaGluZywgcGhpc2hpbmcgd2ViaG9va3MsIEFJIGFnZW50cywgd2ViaG9vayBzZWN1cml0eSwgY3JlZGVudGlhbCBoYXJ2ZXN0aW5nLCBwaGlzaGluZyBhdXRvbWF0aW9uLCBwaWcgYnV0Y2hlcmluZyBzY2FtcywgZmFrZSBsb2dpbiBwb3J0YWxzIiwKICAiYWJvdXQiOiBbCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBoaXNoaW5nIiwgImRlc2NyaXB0aW9uIjogIkRlY2VpdmluZyBwZW9wbGUgaW50byB0cnVzdGluZyBhIGZha2UgbWVzc2FnZSwgc2l0ZSwgb3IgcmVxdWVzdCB0byBzdGVhbCBjcmVkZW50aWFscyBvciBtb25leS4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIldlYmhvb2siLCAiZGVzY3JpcHRpb24iOiAiQW4gSFRUUCBjYWxsYmFjayBvbmUgc2VydmljZSBzZW5kcyB0byBhbm90aGVyIHdoZW4gYW4gZXZlbnQgaGFwcGVucywgdXNlZCB0byBjaGFpbiBhdXRvbWF0ZWQgYWN0aW9ucy4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIkFJIGFnZW50IiwgImRlc2NyaXB0aW9uIjogIkFuIEFJIHN5c3RlbSB0aGF0IGNoYWlucyB0YXNrcyBzdWNoIGFzIGdlbmVyYXRpbmcgY29udGVudCwgYW5hbHl6aW5nIHJlc3BvbnNlcywgYW5kIHRyaWdnZXJpbmcgZm9sbG93LXVwIGFjdGlvbnMuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJDcmVkZW50aWFsIGhhcnZlc3RpbmciLCAiZGVzY3JpcHRpb24iOiAiQ29sbGVjdGluZyB1c2VybmFtZXMsIHBhc3N3b3Jkcywgb3Igb3RoZXIgc2VjcmV0cyBzdWJtaXR0ZWQgdGhyb3VnaCBmcmF1ZHVsZW50IGZvcm1zIG9yIGVuZHBvaW50cy4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBpZyBidXRjaGVyaW5nIHNjYW0iLCAiZGVzY3JpcHRpb24iOiAiQSBsb25nLWNvbiBjcnlwdG8gZnJhdWQgdGhhdCBidWlsZHMgdHJ1c3Qgb25saW5lIGJlZm9yZSBzdGVlcmluZyB2aWN0aW1zIHRvIGZha2UgaW52ZXN0bWVudCBwbGF0Zm9ybXMuIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "ai_agents_automate_phishing_webhooks/ai_agents_automate_phishing_webhooks_banner.webp" "Overhead view of hands in fingerless gloves typing on a laptop in a dark room" >}}

*Image source: {{< link href="https://images.unsplash.com/photo-1624969862644-791f3dc98927?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" >}}Unsplash{{< /link >}}*

Phishing has always leaned on a simple trick: make the message or the page look like something the victim already trusts. AI agents have made the expensive parts of that trick cheap. A small crew can have a model draft the email, another tool copy the login page and a webhook fire the moment the target clicks, all without anyone watching a screen. The manual work that used to slow a gang down has mostly gone.

The money is moving with it. The Federal Trade Commission says people reported losing a record $15.9 billion to fraud in a single year, up by about a quarter. The FBI's Internet Crime Complaint Center counts internet crime separately and puts its own total at nearly $21 billion, with more than $893 million coming from complaints that mention AI. Those two counts overlap somewhat, so don't add them together, but they point in the same direction.

Webhooks are a small part of this machine and an easy one to miss. A webhook is an HTTP callback: one service sends a POST to another when an event happens. Attackers use them the same way developers do. Imagine a phishing email with a tracking pixel: it tells the sender the email was opened, a form submit passes what the victim typed to another service, and the next page changes depending on which link was clicked. I think the tracking use is the easiest one to recognise, because the same trick shows up in plenty of ordinary marketing email.

Once you know that pattern, it is easier to spot, both in your inbox and in the requests hitting your own endpoints. I'd start by checking whether anything in my logs is calling a domain nobody on the team approved.

{{% tldr %}}
- AI agents join tasks that used to be manual: reading incoming data, writing the next message and starting the next step of a campaign.
- Webhooks are the links between those steps, and the same automation behind normal integrations lets an attacker react to a click or a form submit in seconds.
- This is already happening. Cisco Talos found phishing emails that ran webhooks on n8n, an automation platform, to deliver malware and track who opened them.
- AI-assisted coding makes fake login pages, payment screens and crypto investment portals cheap to build, which feeds long-running scams like pig butchering.
- Defenders benefit from the same automation: IBM says organizations that use AI and automation widely in security save almost $2 million per breach.
- The defenses that still hold are layered: strong authentication, locked-down webhook endpoints, careful checking and a little doubt when someone wants you to act fast.
{{% /tldr %}}

## Automated systems can coordinate phishing operations

{{< link href="https://blog.talosintelligence.com/the-n8n-n8mare/" >}}Cisco Talos published a report{{< /link >}} called "The n8n n8mare" that walks through a phishing chain built almost entirely out of n8n webhooks. If you have not run into n8n, it is an AI workflow automation platform in the Zapier family, and a free developer account gets you a subdomain on `tti.app.n8n.cloud`. Talos found that the "primary point of abuse" on the platform was its URL-exposed webhooks, which is another way of saying the attackers did not need a bug. They needed the feature working normally.

One campaign arrived as an email about a shared OneDrive folder. The link went to an n8n webhook, the page asked for a CAPTCHA, and the download button served `DownloadedOneDriveDocument.exe`. That file posed as a self-extracting archive, installed a modified Datto RMM agent, set a scheduled task, called out to `centrastage[.]net` and deleted itself. Talos found a second campaign that used the same CAPTCHA step with an MSI named `OneDrive_Document_Reader_pHFNwtka_installer.msi`, which installed a tampered ITarian RMM backdoor, complete with a fake installer bar that reset to zero and quit. Because the page and payload came from the n8n domain, the address bar looked far more believable than a random host. Talos also noted that the webhooks could change what they served based on request headers such as user-agent.

And the volume climbed. Talos found that emails containing n8n webhook URLs were roughly 686% higher in the last month it measured than fourteen months earlier, and it saw these messages over a span of about six months. The FBI's latest IC3 report puts phishing and spoofing at the top of its complaint list with 191,561 reports, and that is only the people who took the time to file one.

Blocking webhooks is not the fix. Talos says as much, warning that blocking whole domains breaks real workflows, and recommends alerting instead when an internal endpoint starts talking to `n8n.cloud` without approval. That matches how I would handle it: watch the traffic you did not expect rather than banning the tool your own team uses. The {{< link href="https://www.infosecurity-magazine.com/news/ai-double-volume-phishing-attacks/" >}}automated systems{{< /link >}} behind all of this run on workflows everyone else uses.

## AI can personalize deceptive messages

Phishing works better when the message fits the person reading it, and AI agents are good at finding the fit. Give one a target list with job titles, vendors or recent purchases and it can draft each email around that person instead of sending the same template to everyone. I think the story only has to be close enough that someone clicks before they think.

What worries me more is variation. Two people in the same office can get the same link with different subject lines, different senders and different reasons why they need to sign in today, so a filter hunting for repeated text has less to match on and a coworker's warning about "that weird email" does not help as much. And phishing is moveing to phones, where a lot of people first read email anyway. Verizon's latest Data Breach Investigations Report found that simulated phishing through voice calls and SMS got a median click rate 40% higher than the same exercise by email.

## Rapid script generation makes fake portals look more convincing

Fake pages used to be the giveaway. Misspelled buttons, blurry logos, a login form that clearly came from a template. AI-assisted coding has made that gap much smaller. A model can build a copy of a familiar sign-in screen, payment form or investment dashboard much faster than writing one by hand, and I do not think the copy needs to be perfect anymore. It just has to be close enough that someone who had douts about the message stops doubting once the page loads.

That matters most in scams that run for weeks or months. Pig butchering starts with a long conversation, often on social media or a dating app, and ends with the victim sending money to a fake crypto platform showing gains that do not exist. TorHoerman Law notes the pattern on its {{< link href="https://www.torhoermanlaw.com/pig-butchering-scam/crypto-scam-lawyer/" >}}crypto scam lawyer{{< /link >}} page: the platform shows fabricated profits, then demands more deposits or blocks withdrawals. The money usually moves through several wallets, which is what makes recovery so hard. I think the fake dashboard is where most people stop asking questions, because the numbers on screen look like proof.

## AI agents can monitor interactions and trigger responses

Speed is the part people underestimate. If you click a link in a phishing email and a follow-up message arrives while the page is still open, it feels like a company watching out for you, and that feeling buys the attacker another minute of trust. AI agents fit this loop well: a webhook fires when the victim clicks, a workflow reads the event, and the next message or page is chosen from what happens. None of that needs a person awake at 2 a.m.

Talos found a smaller version of the same trick in the emails themselves. Some carried an invisible image whose address was an n8n webhook URL. Talos says the URL included the recipient's email address as a tracking parameter, so when the mail client fetched the image, the sender learned which user opened the message and on what kind of device. The image was hidden with CSS and the sender fingerprinted the browser behind the request. Turning off automatic image loading in your mail client stops the request from ever going out.

If you run webhooks, the lesson is close to home. Check the signature on every request, log what hits your endpoints and limit what those endpoints can do if someone gets the right shape of request. Our guide to [webhook testing](https://pinggy.io/blog/webhook_testing_provider_clis_vs_tunnels/) covers how to inspect real traffic before you trust an endpoint.

Verizon's latest Data Breach Investigations Report found a human element in 62% of breaches, and a stolen password or a click on a phishing link are two of the usual ways in. I keep coming back to the same point: the faster a campaign reacts to that one click, the less time the person on the other end has to stop and wonder.

## Automation can help scammers scale campaigns quickly

Manual phishing is slow work. Someone has to write the emails, keep the target list clean, watch which links get opened and update the next message by hand. Agents take that repetitive part over and can run it across thousands of conversations at once, which is how a handful of people can attempt what used to need a room full of them. The part I find hardest to defend against is the other side of that scale: a queue of messages that are almost identical, each with a slightly different sender, subject and link.

IBM's latest Cost of a Data Breach Report puts the global {{< link href="https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average" >}}average cost of a data breach{{< /link >}} at $4.99 million, and one in four malicious breaches now involves AI on the attacker's side. Those breaches averaged about $6 million. Suja Viswesan, a vice president at IBM Security Software, summed up the shift in the announcement: "What's changing is the economics of cyberattacks. AI is making attacks faster and cheaper, while breaches keep getting more expensive."

The same report has a number defenders should pay attention to. Organizations that used AI and automation widely in their security operations saved almost $2 million per breach on average, which is the $1.93 million in the table below. I do not read that as a reason to buy a tool and relax. It mostly says the manual review work we used to do by hand now has to happen at machine speed too.

Layered defenses still matter: look at behavior, authentication, domains, links and unusual application activity instead of waiting for one obvious signal. I would not trust any single indicator here. If you want to test those layers between incidents instead of once a year, an {{< link href="https://zerothreat.ai/ai-penetration-testing" >}}AI pentesting tool{{< /link >}} can run the checks on a schedule.

## FAQs

### What is a phishing webhook, and how do AI agents automate the attack process?

A phishing webhook is an endpoint a campaign uses to collect or pass along data, such as what someone types into a fake login form. AI agents stitch the campaign together: they draft the content, adjust each message for its target, read the responses and kick off the next step. The Talos report notes that the n8n abuse was a working webhook doing what webhooks do, so on the defending side I would watch for odd webhook traffic and put strong authentication on every endpoint.

### What are the most common security vulnerabilities in webhook endpoints exploited by AI agents?

The common failures are the boring ones: missing authentication, authorization that is too broad, input that is not validated, secrets left in config or logs, tokens with more permission than the job needs, no rate limit and logging thin enough that nobody notices until later. I would start by rotating credentials, scoping access and validating what arrives, then watch the traffic for patterns that do not fit.

### What role do inbound webhooks play in real-time credential harvesting by AI agents?

Inbound webhooks move data from a form or connected app within seconds, which is the point of them. Talos found the n8n webhook URL in those phishing emails carried the victim's email address as a parameter, which shows how much a single request can reveal. In a scam, an endpoint you do not control can have stolen credentials before the victim has closed the tab, and I would treat every inbound webhook as untrusted input until its signature says otherwise. Transport encryption, secret management, request validation, strong authentication and monitoring cut down that window.

## Key statistics on phishing, cybercrime, and data breaches

| Metric | Figure |
|---|---|
| Consumer fraud losses reported to the FTC in a year | $15.9 billion |
| Increase in those losses over the year before | About 25% |
| Internet crime losses reported to the FBI in a year | Nearly $21 billion |
| Losses in FBI complaints that mention AI | More than $893 million |
| Phishing complaints to the FBI in a year | 191,561 |
| Breaches with a human element (Verizon) | 62% |
| Global average cost of a data breach (IBM) | $4.99 million |
| Average cost of an AI-enabled breach (IBM) | About $6 million |
| Average saving from wide use of AI and automation in security (IBM) | $1.93 million |

These numbers come from the most recent annual reports from the FTC, the FBI, Verizon and IBM. The FTC and FBI totals come from separate complaint databases that overlap in places, so treat them as two views of the same problem rather than two piles of money to add together.

The old tells are mostly gone. In the Talos campaigns, the lures were clean, the CAPTCHA worked and the fake installer only gave itself away when its progress bar reset to 0%. AI agents write copy that reads naturally, fake pages load without a typo and a campaign reacts to a click in seconds, so waiting for bad grammar to give it away no longer works. What still works is tedious: strong authentication, webhooks that verify every signature and taking a moment to ask why an urgent message arrived now. If someone pushes you to act before you have enough information, I would close the message and reach the person through a channel I already trust.
