# Returns desk architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Most support bots can only answer. This one checks the order and the policy, takes small allowed actions, and hands over the rest with a summary.

```mermaid
flowchart LR
  S0["Message"] --> S1
  S1["Find the order"] --> S2
  S2["Read the policy"] --> S3
  S3["Choose an action"] --> S4
  S4["Act or hand over"] --> S5
  S5["Score the result"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **refund exposure** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Customer messages cannot change the rules
- Refund limits are fixed in code
- Legal messages reach a person

## Integration boundary

The broader architecture involves LangGraph, LangSmith, FastAPI, PostgreSQL, Redis, LLM APIs, CRM integrations. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
