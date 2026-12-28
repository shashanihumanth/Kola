# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker.

| Label in mattpocock/skills | Label in our tracker | Meaning                                  |
| -------------------------- | -------------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage`       | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info`         | Waiting on reporter for more information |
| `ready-for-agent`          | `ready-for-agent`    | Fully specified, ready for an AFK agent  |
| `ready-for-human`          | `ready-for-human`    | Requires human implementation            |
| `wontfix`                  | `wontfix`            | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table.

Edit the "Label in our tracker" column to match whatever vocabulary you actually use.

## More labels

| Group | Labels | On each issue |
|---|---|---|
| Area | `frontend`, `backend`, `database`, `ci`, `documentation`, `security` | One or more |
| Priority | `P1` urgent, `P2` high, `P3` normal, `P4` nice to have | Exactly one |
| Type | `bug`, `enhancement`, `chore` | Exactly one |

A ticket is `frontend` when it changes anything users can see, even if it also changes the server. It then carries both area labels. Take priority from the user's words and the blocking order, and use `P3` when nothing points elsewhere. The spec gets a type and a priority.

Wayfinder maps and their tickets carry only their `wayfinder:` labels.
