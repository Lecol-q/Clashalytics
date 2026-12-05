---
sessionId: session-261204-145320-2bnr
---

# Requirements

### Goal
Create a project-specific tutorial explaining how to implement email-code two-factor authentication in the Java backend. Do not modify application code or React.

### Scope
- Explain verified email enrollment, password-plus-code login, and authenticated sessions using concrete Java examples and HTTP requests.
- Preserve password-only login for existing accounts until they explicitly enroll; explain that email codes are weaker than authenticator apps and depend on email account security.
- Describe migration and operational considerations for existing users, email delivery, and deployment.

# Technical Design

### Current implementation
`UsersController.loginUser` authenticates a password and immediately saves the Spring Security context in the HTTP session; `SecurityConfig` permits all requests and disables CSRF. `SavedPlayerService` trusts the security context, while `Users` and `database/users.sql` contain no email fields. `application.properties` uses PostgreSQL, Hibernate schema update, and secure session cookies; `pom.xml` has no mail dependency.

### Tutorial design
- Show adding a unique email address, verification state, and optional 2FA enrollment to `Users`, with an explicit PostgreSQL migration for existing installations; avoid trusting an unverified address. Explain enrollment and email changes require authentication, password reauthentication, and verification of the new address before activation.
- Show a Java mail service using Spring mail and externally supplied SMTP settings; never log codes or commit credentials. Handle delivery failures without authenticating the user.
- For enrolled users, explain a session-bound pending challenge containing user ID, purpose, expiry, attempt count, and a keyed digest of a securely generated code; store the digest key outside the database and session store. No authenticated `SecurityContext` is saved until successful verification. Invalidate challenges on success, expiry, logout, replacement, or attempt exhaustion; throttle sending and verification across sessions and accounts, and prevent replay.
- Describe illustrative contracts: `POST /login` returns either the existing `UserResponse` or a distinct second-factor-required response; `POST /2fa/verify` accepts a code tied to the pending session and saves the authenticated context only on success. Enrollment endpoints start and confirm email verification; ensure errors do not disclose account details. Explain that the changed login contract requires a client to complete the flow, but React implementation is excluded.
- Demonstrate session fixation protection on both password success and final authentication, hardened cookies, HTTPS, and CSRF protection for cookie-authenticated state-changing endpoints. Restrict `/me`, saved-player routes, and enrollment endpoints appropriately in `SecurityConfig`; explicitly test anonymous and pending sessions rather than relying on controller lookups. Explain safe recovery and email-change procedures without providing a 2FA bypass.

### Flow
```mermaid
graph LR
Client -->|password| Controller
Controller --> AuthenticationManager
Controller -->|pending challenge| Session
Controller --> MailService
MailService --> Email
Client -->|code| Controller
Controller -->|verified only| SecurityContext
SecurityContext --> ProtectedRoutes
```

# Testing

### Tutorial validation
Provide backend-focused test examples and manual HTTP walkthroughs for email enrollment, successful two-step login, legacy password-only login, `/me`, and saved-player access. Cover unverified email, incorrect or expired codes, reuse, attempt exhaustion, resend throttling, session binding, logout, email delivery failure, CSRF, and session fixation. Explain how to mock email delivery and time, and avoid using real credentials.

# Delivery Steps

### ✓ Step 1: Explain verified email enrollment
The tutorial shows how accounts can securely enroll an email address for two-factor authentication.
- Map `Users`, `UserService`, `UserRepository`, and `database/users.sql` to illustrative schema and Java changes.
- Explain verification, reauthentication, migration for existing users, and SMTP configuration with mockable email delivery.
- Include enrollment and delivery-failure test examples.

### ✓ Step 2: Explain two-step session login
The tutorial demonstrates password verification followed by a session-bound email-code challenge.
- Adapt the existing `UsersController` login flow in examples without writing project files.
- Show code generation, keyed digest storage, expiry, attempt limits, throttling, replay protection, and final security-context creation.
- Provide example HTTP requests and tests for success, failure, and legacy accounts.

### ✓ Step 3: Explain route protection and deployment
The tutorial shows how to prevent pending sessions from accessing authenticated features.
- Illustrate changes to `SecurityConfig` for protected endpoints, CSRF, HTTPS, cookie handling, and session fixation protection.
- Demonstrate `/me` and saved-player authorization tests for anonymous, pending, and fully authenticated sessions.
- Describe safe recovery, operational trade-offs, and the client integration needed without implementing React.