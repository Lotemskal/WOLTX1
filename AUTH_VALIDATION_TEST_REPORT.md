# Authentication and Validation Test Report

Date: 2026-06-23  
Stories: WOLT-230, WOLT-300

## Test results

| Test | Expected Result | Actual Result | Status |
| --- | --- | --- | --- |
| Empty registration fields | Registration is blocked and required-field feedback is shown. | Required text fields are rejected. Visual submit feedback remains a separate open issue. | Fail |
| Weak password | Passwords that are short or do not contain letters and digits are rejected. | Frontend and backend reject weak passwords with a clear password rule. | Pass |
| Password mismatch | Registration is blocked and a mismatch message is shown. | Different password values are rejected. | Pass |
| Optional image and preview | Registration works without an image. If selected, the image is previewed and can be dragged inside the circle. | Image is optional; preview data and saved image position are verified. | Pass |
| Existing username | Registration is rejected with `Username already exists`. | Backend response is passed to the UI as an error. | Pass |
| Wrong login details | Login is rejected without saving a session. | `Invalid username or password` is shown and no token is saved. | Pass |
| Successful login | Login succeeds and the session is stored. | JWT, user ID, and user information are saved. | Pass |
| Empty login fields | Login is blocked until both fields contain values. | Empty username or password is rejected. | Pass |
| Login network error | The app remains stable and displays the network error. | Login rejects with the network error and saves no session. | Pass |

## Automated evidence

Backend authentication tests:

```text
20 passed, 0 failed
```

Frontend tests after adding WOLT-300 coverage:

```text
29 passed, 0 failed
```

Frontend production build:

```text
Passed
```

Frontend tested-logic coverage:

```text
Lines: 97.14%
Branches: 85.14%
Functions: 96.43%
Required command: npm run test:coverage
```

This coverage describes the authentication, theme, and presentation logic
loaded by the Node tests. Full JSX interaction coverage still requires a React
DOM testing tool or manual browser testing.

## Bug report

### AUTH-BUG-01 - Empty registration form does not show required-field messages

Severity: Medium  
Status: Open

Steps:

1. Open the registration page.
2. Leave every field empty.
3. Try to submit the form.

Expected:

The user can attempt submission and sees clear required-field messages for all
missing fields.

Actual:

The Register button is disabled. Because the fields are still untouched, the
required-field messages are not displayed.

Responsible:

Frontend registration developer. Git history identifies `AmitRothschild1` as
the owner of `RegisterPage.jsx`.

Suggested fix:

Allow the submit handler to mark every field as touched before blocking invalid
submission, or display required-field feedback without requiring a submit
click.

Retest:

Not run. The bug has not been fixed yet.

### AUTH-BUG-02 - Frontend incorrectly required a profile image

Severity: Medium  
Status: Fixed

Expected:

Profile image upload is optional.

Actual before fix:

The frontend included the image in the required form validators and disabled
registration until an image was selected. The backend did not require it.

Responsible:

Frontend registration developer. Git history identifies `AmitRothschild1` as
the owner of the original registration form.

Fix:

Removed the image from required validators. Added a default avatar fallback and
optional image positioning by dragging the preview inside its circle.

Retest:

Passed. Frontend and backend tests confirm registration without an image.

## Manual browser checks

The following should still be checked visually:

- Error text and invalid borders are clearly visible.
- The selected image itself appears correctly inside the preview circle.
- Dragging the image feels natural with both mouse and touch.
- The chosen image position appears correctly in the navbar after login.
- Existing-username and wrong-login messages appear in the alert area.
- Successful login redirects to the home page.
