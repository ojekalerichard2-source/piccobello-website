# Piccobello Gebäudereinigung Plus
Run: install Node 20+, then `npm install`, `npm run dev`. Check: `npm run build`.
GitHub: create an empty repo, then `git init && git add . && git commit -m site && git branch -M main && git remote add origin REPO_URL && git push -u origin main`.
Vercel: Add New Project, import the repo, Deploy. Note: Vercel's free Hobby plan is for non-commercial use; check current terms before using it for this business.
Truehost: add the domain under Vercel Settings > Domains, then enter exactly the DNS records Vercel shows in Truehost's DNS manager. Punycode name: run `node -p "new URL('https://piccobellogebäudereinigungplus.de').host"`.
Edit: business details in site.ts, texts in i18n/.
New language: copy i18n/en.ts, translate, register it in i18n/index.ts (add to rtl if needed). Missing keys fail the build.
