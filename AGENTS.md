
- Store images the site displays as real files in src/assets (imported directly), not .asset.json CDN pointers — the production site is self-hosted, where /__l5e/ asset URLs do not exist.
- Use the shared HearAboutUsField and useHearAboutUs validation for visitor forms, with one learned_from value per submission, to keep referral choices and required checks consistent.
