# Loops SDK + Next.js Example

This project is a simple learning repo for integrating the latest [Loops JavaScript SDK](https://loops.so/docs/sdks/javascript) in a Next.js App Router app.

For a complete onboarding example, see the [Next.js starter with Clerk and Loops](https://github.com/loops-so/nextjs-clerk-loops-starter). You can [deploy it from Vercel](https://vercel.com/templates/next.js/onboarding-emails-with-nextjs-clerk-and-loops).

## Setup

1. Install dependencies:

```bash
npm install
```

2. Use the local Loops JS SDK (sibling `../loops-js` repo). Make sure it is built:

```bash
cd ../loops-js && npm run build && cd -
```

`package.json` already depends on `"loops": "file:../loops-js"`.

3. Add credentials to `.env`:

```bash
LOOPS_API_KEY=your-api-key
LOOPS_SIGNING_SECRET=whsec_your-signing-secret
```

The signing secret is from Loops → Settings → Webhooks.

4. Run locally:

```bash
npm run dev
```

## Demo API routes

- `GET /api/health` - test API key (`loops.testApiKey()`)
- `POST /api/contacts` - upsert contact (`loops.updateContact()`)
- `GET /api/contacts` - find by `email` or `userId` (`loops.findContact()`)
- `DELETE /api/contacts` - delete by `email` or `userId` (`loops.deleteContact()`)
- `GET /api/lists` - list mailing lists (`loops.listMailingLists()`)
- `GET /api/properties` - list contact properties (`loops.listContactProperties()`)
- `POST /api/properties` - create contact property (`loops.createContactProperty()`)
- `POST /api/events` - send an event (`loops.sendEvent()`)
- `GET /api/transactional` - list transactional emails (`loops.listTransactionalEmails()`)
- `POST /api/transactional` - send transactional email (`loops.sendTransactionalEmail()`)
- `POST /api/webhooks` - verify inbound Loops webhooks (`verifyWebhook()`)
- `GET /api/webhooks` - check that the route is up and whether `LOOPS_SIGNING_SECRET` is set

## Testing webhooks locally

1. Start this app: `npm run dev` (http://localhost:3010)
2. In your local Loops app, set the webhook URL to:

```text
http://localhost:3010/api/webhooks
```

3. Paste the signing secret into `.env` as `LOOPS_SIGNING_SECRET`, then restart the Next server.
4. Send a test event from Settings → Webhooks.
5. You should see a verified payload in the Next.js terminal, and a `2xx` in Loops webhook history.

If verification fails, the route returns `400`/`401` with a `code` (`INVALID_SIGNATURE`, `INVALID_TIMESTAMP`, etc.) and logs the failure.

## Why this repo is useful

- Shows clean server-side SDK usage with Next.js route handlers.
- Includes practical error handling for validation, API errors, and rate limits.
- Includes a small UI (`/`) so users can try endpoints without writing scripts first.

## Good next additions for this dummy repo

- Campaign creation/editing (`createCampaign`, `updateEmailMessage`) to demonstrate LMX workflows.
- Upload flow (`createUpload`, `completeUpload`) for email assets.
- Suppression flows (`checkContactSuppression`, `removeContactSuppression`) for compliance support.
- Optional idempotency examples in webhook-like routes for safe retries.

## References

- [Loops JavaScript SDK docs](https://loops.so/docs/sdks/javascript)
- [Loops API reference](https://loops.so/docs/api-reference/intro)