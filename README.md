# Returns desk

**Infinity Rift**  ·  Customer support that can finish the job

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/support-resolution) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/support-resolution#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Refund exposure at the default setting](docs/preview.png)

Change the refund limit and review the exceptions that still need a person.

## Try a decision

Set **Refund without a person up to** to **$0**, then **$200**. Follow **H-151** in the results.

| Setting | Decision | Reason |
|---|---|---|
| $0 | Refund of $18 prepared | Over the $0 limit |
| $200 | Refunded $18 | Within policy and the $200 limit |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. This example isolates a workflow pattern from private work. The public scenario and records are illustrative. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
