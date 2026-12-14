
- Store images the site displays as real files in src/assets (imported directly), not .asset.json CDN pointers — the production site is self-hosted, where /__l5e/ asset URLs do not exist.
- Use the shared HearAboutUsField and useHearAboutUs validation for visitor forms, with one learned_from value per submission, to keep referral choices and required checks consistent.
- Derive webinar lists with the shared webinarSchedule date helpers, using an explicit timezone-qualified endsAt when available; refresh the clock while the page is open so expired sessions move without a deployment. Keep recording links separate from registration links so expired sessions never offer stale registration.
