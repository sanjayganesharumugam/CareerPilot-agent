# CareerPilot UI update

This update keeps the existing React + Vite app and the current n8n webhook URLs.

## Included
- Replaced the dashboard's hardcoded target-role score, Docker sample skill, sample activity list, and non-working dashboard chat box with a clean tool dashboard and a link to the existing Career Chat page.
- Removed the "Preview with sample data" badge.
- Added a reusable report renderer that unwraps common n8n response fields and displays Markdown headings, paragraphs, lists, tables, inline emphasis, and fenced code blocks with readable spacing.
- Applied the report renderer to Resume Analyzer, JD Analyzer, Resume Matcher, and Interview Preparation.
- Applied Markdown formatting to Career Chat assistant responses.
- Added responsive styling for dashboard cards and reports.

## Kept unchanged
- Existing n8n workflows and AI agents.
- Existing webhook URLs and request payloads.
- No database, authentication, login, or registration.

## Apply the update
1. Keep a backup copy of your current `careerpilot` folder.
2. Extract this ZIP to a new folder.
3. Copy the extracted `careerpilot/src` folder over your existing project's `src` folder, replacing the old `src` folder.
4. Do not replace your `.env` file or your existing `node_modules` folder.
5. In VS Code terminal, run `npm run dev` and test all five pages.

The source files passed JavaScript/JSX syntax transpilation. A production Vite build could not be verified in this packaging environment because the ZIP's Windows-installed dependencies do not include the Linux-native optional Rolldown binding. On your Windows PC, use your existing installed dependencies and run `npm run build` to verify the production build.

Note: The app still uses `http://localhost:5678/webhook-test/...` URLs. That is intentional for your current local n8n testing setup. Public Vercel visitors will not be able to call your PC's localhost n8n instance; public AI access needs a separately secured public endpoint later.
