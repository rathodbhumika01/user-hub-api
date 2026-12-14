# Testing Notes

This is a short report of what I tested in User Hub API, what worked, what went wrong and how I fixed it.

All testing was done by hand with the REST Client extension in VS Code, using dummy data. There are no automated tests yet. The sample requests are in `requests.http`.

Tested by: Bhumika Rathod
Date: 14 December 2026

## How I tested

I started the server with `npm run dev`, opened `requests.http` and clicked "Send Request" on each request. I also looked at the saved data in MongoDB Compass.

## Test flow

```mermaid
flowchart LR
  A[Register] --> B[Login]
  B --> C[Get token]
  C --> D[Call protected routes]
  D --> E[Read, update, delete users]
  E --> F[Check errors and validation]
```

## Test results

| # | What I checked | Expected result | Status |
| --- | --- | --- | --- |
| 1 | Register with valid details | 201 Created, no password in the response | ✅ Passed |
| 2 | Register with an email that already exists | 400, "This email is already registered" | ✅ Passed |
| 3 | Look at the saved user in MongoDB Compass | Password is a long hash, not the real password | ✅ Passed |
| 4 | Login with correct details | 200 OK and a token | ✅ Passed |
| 5 | Login with a wrong password | 401, "Invalid email or password" | ✅ Passed |
| 6 | Get all users without a token | 401, "Please log in first" | ✅ Passed |
| 7 | Get all users with a token | 200 OK, list of users without passwords | ✅ Passed |
| 8 | Get one user by id | 200 OK with that user | ✅ Passed |
| 9 | Update my own name and city | 200 OK, the new values are returned | ✅ Passed |
| 10 | Register a second user | 201 Created | ✅ Passed |
| 11 | Delete another person's account | 403, "You can only delete your own account" | ✅ Passed |
| 12 | Delete my own account | 200 OK, "User deleted successfully" | ✅ Passed |
| 13 | Register with empty and wrong fields | 400 with a list of all 5 problems | ✅ Passed |
| 14 | Login without an email | 400, "Enter a valid email" | ✅ Passed |
| 15 | Get a user with an invalid id | 400, "Invalid user id" | ✅ Passed |
| 16 | Open a URL that does not exist | 404, "Route not found" | ✅ Passed |
| 17 | Use an expired token | 401, "Invalid or expired token" | ⬜ To do |
| 18 | Send a broken JSON body | 400, "Invalid JSON in request body" | ⬜ To do |
| 19 | Update with a phone number that is not 10 digits | 400 with a validation message | ⬜ To do |

## Green flags

- Passwords are hashed with bcrypt, and the plain password never appears in a response or in the database
- Wrong email and wrong password give the same message, so nobody can guess which emails exist
- Protected routes reject requests without a valid token
- A user can only update or delete their own account
- All validation errors and server errors come back in the same format from one central place (`errorHandler.js`)
- Technical details of real server errors are printed in the terminal only, not sent to the user
- Secrets are kept in `.env`, which is not uploaded to GitHub

## Problems I ran into while building (fixed)

| Problem | How I fixed it |
| --- | --- |
| Server said "address already in use" on port 5000 | Another program was using that port, so I moved the app to port 5001 |
| Server kept restarting or failing because old terminals were still running it | Closed the extra terminals and kept only one |
| I created `.env` as a folder by mistake, so the settings were not read | Deleted the folder and created `.env` as a file |
| Thunder Client asked for a login | Used the REST Client extension instead, which needs no account |
| A protected request returned 401 right after reopening VS Code | The token comes from the Login request, which I had not sent yet. Sending Login first fixed it |

## Known limits (still open)

- No automated tests yet
- Any logged in user can see the email and phone number of all other users
- The token lasts one day and there is no refresh token
- No rate limiting, so someone could try many passwords quickly
- No email verification
- The `cors` package is installed but not turned on yet, so a browser app on another address cannot call this API until I enable it
- Deleting an account is permanent

## What I would do next

- Add automated tests (Jest and Supertest)
- Connect the React app to this API instead of `localStorage`
- Add rate limiting and refresh tokens
- Let users change their password