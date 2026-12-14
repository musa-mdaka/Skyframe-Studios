# Security Specification — Skyframe Studios Firestore Rules

## 1. Data Invariants
1. **Default Deny**: No Firestore document path is accessible unless explicitly permitted.
2. **Identity Integrity (`quoteRequests`)**: Every quote request MUST bind `clientUid == request.auth.uid` on creation, require `request.auth.token.email_verified == true`, and forbid mutating `clientUid` or `createdAt` after creation.
3. **Strict PII & Query Isolation (`quoteRequests`)**: A signed-in user may only `get` or `list` documents where `resource.data.clientUid == request.auth.uid`, unless they are a verified Studio Admin (`isAdmin()`).
4. **Founder-Only Financial/Workflow Fields**: Clients cannot set `status` to anything other than `'new'` on creation, nor can clients set or edit `quotedAmountZar` or `founderNotes` (reserved strictly for `isAdmin()`).
5. **Terminal State Protection**: Once a quote request reaches `'archived'` or `'completed'`, clients cannot modify or cancel it; only `isAdmin()` can transition or correct terminal states.
6. **Public Showcase Integrity (`portfolioProjects`)**: Portfolio projects are publicly readable (`get`, `list`) for all visitors, while creation, modification, and deletion are restricted exclusively to `isAdmin()`.
7. **Admin Privilege Protection (`admins`)**: No user may self-promote via client writes to `/admins/{uid}`; admin bootstrap uses the verified founder email (`musamdpu@gmail.com` / `Musamdpu@gmail.com`) or existing `/admins/{uid}` docs.

## 2. The "Dirty Dozen" Attack Payloads (All Must Yield `PERMISSION_DENIED`)
1. **Unauthenticated Create (`quoteRequests`)**: `request.auth == null` attempting to create a quote request.
2. **Unverified Email Create (`quoteRequests`)**: `request.auth.token.email_verified == false` attempting to create a quote request.
3. **Identity Spoofing (`quoteRequests`)**: Signed-in user `uid_a` setting `clientUid: "uid_b"`.
4. **Status Escalation on Create (`quoteRequests`)**: Client creating a quote with `status: "quoted"` or `status: "completed"`.
5. **Shadow Field Injection (`quoteRequests`)**: Client creating a quote with extra field `isPriorityVip: true`.
6. **Admin Field Injection by Client (`quoteRequests`)**: Client creating or updating `quotedAmountZar` or `founderNotes`.
7. **Cross-User PII Read (`quoteRequests`)**: User `uid_a` calling `get()` on a quote belonging to `uid_b`.
8. **Blanket List Scraping (`quoteRequests`)**: User `uid_a` running an unfiltered `collection('quoteRequests')` query without `where('clientUid', '==', uid_a)`.
9. **Immutable Timestamp Tampering (`quoteRequests`)**: Client passing a backdated `createdAt` (`!= request.time`) or modifying `createdAt` on update.
10. **ID Poisoning (`quoteRequests`)**: Creating document with 500-char ID or invalid characters (`../admin`).
11. **Non-Admin Portfolio Write (`portfolioProjects`)**: Regular authenticated user attempting to `create`, `update`, or `delete` a `portfolioProjects` document.
12. **Self-Admin Escalation (`admins`)**: Non-admin user attempting to write `/admins/{theirUid}`.
