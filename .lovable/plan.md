# Webinar forms → your API

## Where things stand

The integration you asked for is already in place (saved in the last change, not published):

- The webinar registration form and every On-Demand "watch recording" form, including the DPDP session, send their data straight to `https://portal-api.shiviom.com/store_webinar_registration/`.
- I checked your API just now: it accepts requests from both shivaami.com and the preview site, so nothing blocks the forms from reaching it.
- No real entry has been sent yet. My earlier checks used simulated replies, so that no test rows landed in your portal.

## What is sent

```text
webinarname   session title (e.g. "DPDP Act: From Awareness to Compliance Readiness")
webinardate   session date (e.g. "Tuesday, 15 December 2026")
name          visitor's name
emailid       visitor's email
website       visitor's company website
phonenumber   visitor's phone
country       selected country            (extra, not in your sample)
learned_from  "How did you hear about us" (extra, not in your sample)
```

## Steps once approved

1. Send one real test entry through the DPDP On-Demand form, with the name "Lovable Test" and a clearly marked test email, and read your API's reply.
2. If the API accepts it, nothing else changes. You can confirm the row in your portal and delete it.
3. If the API rejects the two extra fields, send only the six fields from your sample and repeat the test. The Country and "How did you hear about us" fields stay on the forms either way.
4. Tell you the result. Nothing is published; shivaami.com updates when you build and upload the new output folder.

## Technical details

- Sending code: `src/lib/webinarRegistration.ts`, endpoint in `src/utils/api.ts`, used by `src/pages/RegisterWebinar.tsx` and `src/components/WatchOnDemandForm.tsx`.
- Preflight check returned HTTP 200 with `access-control-allow-origin: *` and `content-type` allowed for POST.
- A failed reply keeps the visitor's details in the form and lets them retry; the recording link appears only after a successful reply.
