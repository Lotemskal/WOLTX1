# Mobile Authentication QA Report

## Scope

Manual QA of registration, validation, profile image selection, login, protected access, and logout in the React Native Android app.

Test date: 12 July 2026  
Environment: Pixel 6 Android emulator, Expo Go, local Express API and MongoDB

## Result Summary

| Test | Result | Notes |
|---|---|---|
| Register page opens | Pass | All required registration controls are visible. |
| Required-field validation | Pass | Clear field-level messages are displayed and submission is prevented. |
| Password validation | Pass | Weak password receives HTTP 400 with the project password rule. |
| Confirm-password validation | Pass | Missing confirmation displays a clear message and prevents submission. |
| Image selection and preview | **Fail** | Android crop UI is rendered incorrectly and returning from it reports that selection was cancelled; no preview is shown. |
| Valid registration | Pass | Backend returned HTTP 201 and created the QA user. |
| Duplicate username | Pass | Backend returned HTTP 400 with `Username already exists`. |
| Invalid login | Pass | UI and backend display `Invalid username or password`. |
| Valid login | Pass | Valid QA credentials open the protected Discovery screen. |
| Protected screen access | Pass | Cart/Profile/Orders are available after authentication. |
| Logout | Pass | Logout returns to the login screen. |

## Backend Evidence

QA user: `qa_auth_20260712_1152`

- Weak password: HTTP 400 — password rule returned clearly.
- Valid registration: HTTP 201.
- Duplicate registration: HTTP 400 — `Username already exists`.
- Invalid login: HTTP 401 — `Invalid username or password`.
- Valid login: HTTP 200 with token and user data.

## Bug for Jira

### Mobile profile image crop does not return a preview

**Steps**

1. Open Create Account.
2. Tap Choose profile photo.
3. Select Photo Library.
4. Select a safe QA image.
5. Confirm the crop.

**Actual result**

The crop screen is displayed as a transparent/misaligned overlay. After leaving the crop flow, registration shows `Image selection was cancelled` and no preview appears.

**Expected result**

The crop screen should render normally and the selected image should appear as a registration preview.

**Severity:** Major — one acceptance criterion is blocked.

This issue is documented here but has not been created in Jira.

## Screenshots

- [Protected profile](docs/screenshots-auth-qa/01-protected-profile.png)
- [Login after logout](docs/screenshots-auth-qa/02-login-after-logout.png)
- [Required validation - upper form](docs/screenshots-auth-qa/03a-required-validation-upper.png)
- [Required validation - lower form](docs/screenshots-auth-qa/03b-required-validation-lower.png)
- [Image selection cancelled](docs/screenshots-auth-qa/04-image-picker-cancelled.png)
- [Broken crop UI](docs/screenshots-auth-qa/04b-image-crop-ui-bug.png)
- [Invalid login](docs/screenshots-auth-qa/05-invalid-login.png)
- [Valid login and protected Discovery](docs/screenshots-auth-qa/06-valid-login.png)

## Final QA Decision

**Not ready for Done.** Registration and authentication work, but profile image selection/preview fails on the tested Android emulator. Move to Review Code after this report and its screenshots are committed. Move to Done only after the image-picker bug is opened or fixed and reviewers approve.
