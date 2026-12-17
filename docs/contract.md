# Returns desk contract

[Overview](../README.md) · [Rules](../rules.js)

## Refund without a person up to

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| $0 | $50 | $200 | 10 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "H-151",
  "in": "Broken mug, $18, bought 6 days ago",
  "a": 18,
  "d": 6
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "H-151",
  "result": "done",
  "out": "Refunded $18",
  "why": "Within policy and the $50 limit"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
