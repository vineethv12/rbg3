---
name: Tab state in URL
description: Convention for tab navigation state across admin/franchise portals
---
Rule: top-level tab/sub-tab state in Admin, AdminStudentPortal, and FranchiseDashboard is stored in URL search params (`?section=`, `?ptab=`, `?tab=`) via `useSearchParams`, never plain `useState`.

**Why:** User reported broken browser back button; useState tabs don't create history entries. Also, raw `param || default` left the page blank on unknown values — every param read must validate against an allowlist and fall back to the default.

**How to apply:** When adding a new tab anywhere in these portals, add its key to the allowlist next to the `useSearchParams` read, and route tab switches through the setter that writes the param.
