---
title: "How OAuth 2.0 Works Without Handing Over Your Password"
description: "A practical walkthrough of the OAuth 2.0 authorization code flow, PKCE, and the difference between authentication and authorization."
date: 2026-01-15
tags: ["OAuth", "web"]
---

OAuth 2.0 is an open authorization standard that lets one app access your resources on another service without ever asking for your password. Instead of giving a third-party app your credentials, you sign in directly with the provider (for example Google), approve specific permissions, and the app receives a scoped **access token**.

## A concrete example

Think about connecting a desktop email client to Gmail, or letting a scheduling app read your Google Calendar. The third-party app needs to call Google's API on your behalf, and the access token defines both *that* you approved it and *what* it is allowed to touch (read-only vs create/edit/delete).

OAuth 2.0 replaced OAuth 1.0, which was secure but cumbersome to sign and implement.

![Google OAuth 2.0 authorization flow](/assets/blogs/o-auth/1.png)

## Step-by-step: Authorization Code flow

In a classic web app, the token exchange happens on a backend server so the client secret stays hidden. In modern browser/SPA or mobile apps that cannot safely store a secret, the same flow adds **PKCE** (Proof Key for Code Exchange) to prevent intercepted codes from being reused.

1. **Authorization request**: the app redirects you to Google's authorization server with the requested scopes (permissions) and redirect URI.
2. **Sign in (Authentication)**: you log in directly on Google, not on the third-party app.
3. **Consent (Authorization)**: Google displays the permissions the app asks for, and you approve or deny them.
4. **Authorization code**: Google redirects back with a short-lived `authorization code`. This code is only proof of consent; it cannot call resource APIs by itself.
5. **Token exchange**: the app sends that code (plus a client secret on the backend, or a PKCE code verifier in a public client) to Google and receives an `access token`.
6. **API access**: the app calls the Gmail/Drive API using the `access token`, limited strictly to the scopes you granted.

## Key terms worth remembering

- **Resource Owner**: you (the user who owns the data).
- **Client**: the third-party app asking for access.
- **Authorization Server**: the server that verifies consent and issues tokens (e.g. Google's OAuth server).
- **Resource Server**: the API hosting the actual data (e.g. Google Drive API, Gmail API).
- **Authentication vs Authorization**: *authentication* confirms **who you are**; *authorization* defines **what an app is allowed to do**.

## Source

[Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2)
