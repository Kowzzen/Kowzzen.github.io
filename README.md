# LoopPocket

Official website, privacy policy, terms and support pages for LoopPocket.

## Local development

```powershell
npm install
npm run dev
```

The production build is exported as a static website in `out/`:

```powershell
npm run typecheck
npm run build
```

Every push to `main` deploys the generated site to GitHub Pages at
<https://kowzzen.github.io/>.

## Store links

The English pages for store listings use `/en/privacy/`, `/en/terms/`, `/en/support/`
and `/en/delete-account/`. Use the same paths under `/fr/` for French.
The deletion page accepts requests for an account or selected data by email.
It works without signing in or reinstalling the app.

Android is in development. Before release, check the privacy and support text
against the distributed Android build, including actual sign-in providers,
billing, device backups, notifications and SDK data flows. Change the
availability text in `lib/content.ts` and add a Google Play download link in
`app/[locale]/page.tsx` only once the listing is available.
