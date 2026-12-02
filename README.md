# AllAboutCine

A lightweight unified shell with a smooth top-left sidebar that links directly to the four original live repositories — landing on **CineSpotle** by default:

1. **CineSpotle** (Landing page) — https://belikemustafa.github.io/CineMovies-v2/ (`belikemustafa/CineMovies-v2`)
2. **CinePalette** — https://belikemustafa.github.io/cinepalette/ (`belikemustafa/cinepalette`)
3. **PickOff** — https://belikemustafa.github.io/Choice-game/ (`belikemustafa/Choice-game`)
4. **GuessASAP** — https://belikemustafa.github.io/guessasap/ (`belikemustafa/guessasap`)

Because each tab loads the original repo directly, any updates pushed to those repositories appear automatically.

## Deploying to Cloudflare Pages

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select **`belikemustafa/Allaboutcine`** (`main` branch).
3. Use:
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `.`
4. Click **Save and Deploy**.
