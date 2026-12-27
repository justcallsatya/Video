# A romantic proposal website ❤️

## Add your files
- Video (required): `assets/video/intro.mp4` (MP4, H.264 video + AAC audio)
- Music (optional): `assets/audio/music.mp3`

Names are case-sensitive: `Intro.MP4` will not work.

## Preview on your computer
Open `index.html` in a browser, or run `python -m http.server 8000` and visit http://localhost:8000

## Deploy to GitHub Pages
1. Sign in at github.com, click **+ > New repository**, name it (e.g. `our-journey`), choose **Public**, and create it.
2. Unzip the project and put your video in `assets/video/`.
3. Upload using **GitHub Desktop** (easiest): File > Clone repository, copy the project's contents
   (including the hidden `.github` folder and `.nojekyll`) into the cloned folder, Commit, then Push.

   Or with the command line, inside the project folder:

       git init
       git add .
       git commit -m "Our journey"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/our-journey.git
       git push -u origin main

4. In the repository: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
5. Open **Actions > Deploy to GitHub Pages**. If the first run failed or is missing, click **Run workflow**.
6. Your site: `https://YOUR-USERNAME.github.io/our-journey/`

## Without the workflow
In **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Good to know
- Browser upload on github.com allows files up to 25 MB; Git/GitHub Desktop up to 100 MB. Compress large videos (HandBrake works well).
- Do not use Git LFS for the video: GitHub Pages will not serve it.
- A public repository and site means anyone with access to them can watch your video.
