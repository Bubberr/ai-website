# Meditationsrefleksion

En enkel statisk hjemmeside, hvor man kan besvare seks meditationsrelaterede spørgsmål og gemme svarene lokalt i browseren.

## Filer

- `index.html`
- `style.css`
- `script.js`

## Kør lokalt

Åbn `index.html` direkte i en browser.

## Deploy til GitHub Pages

1. Opret et nyt repository på GitHub.
2. Upload eller push disse filer til repositoryets rod.
3. Gå til `Settings` -> `Pages`.
4. Under `Build and deployment` vælger du:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
5. Gem ændringen.
6. Vent et øjeblik, og åbn derefter den URL GitHub viser under Pages.

## Git-kommandoer

Erstat `DIT-BRUGERNAVN` og `DIT-REPO` med dine egne værdier:

```powershell
git init
git add .
git commit -m "Første version af meditationsside"
git branch -M main
git remote add origin https://github.com/DIT-BRUGERNAVN/DIT-REPO.git
git push -u origin main
```

## GitHub Pages URL

Hvis dit brugernavn er `DIT-BRUGERNAVN` og repoet hedder `DIT-REPO`, bliver adressen typisk:

`https://DIT-BRUGERNAVN.github.io/DIT-REPO/`
