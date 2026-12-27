# Wolfyeva · Portfolio

[Visit the website](https://wolfyeva.github.io/) · [Project résumé](Wolfyeva-Resume.pdf)

A static, English-language portfolio for computer vision and software engineering. The page uses HTML, CSS, and JavaScript with no build step or third-party analytics.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Serving over HTTP allows the trajectory explorer to fetch the local CSV.

## Selected work

- **[S² Label Revision Tool](https://wolfyeva.github.io/#research)** is my master’s thesis project in computer vision and human–computer interaction. The editor uses Python, PyQt5 and OpenCV to review badminton video, with NumPy and pandas for coordinates and labels. The portfolio describes the interface and review workflow. Source code, footage and research records remain private.
- [TrackNetV2](https://github.com/wolfyeva/TrackNetV2) supplies the [61-frame prediction sample](https://github.com/wolfyeva/TrackNetV2/blob/main/examples/rally_ball.csv). The chart uses equal X and Y scales in image space. Playback is slowed for inspection. Frames 56–60 have no position. This clip illustrates the output format and cannot measure accuracy.
- [Stock Trading Platform](https://github.com/wolfyeva/Stock_Trading_Platform) supplies the [JavaFX screenshot](https://github.com/wolfyeva/Stock_Trading_Platform/blob/main/docs/images/replay.png).

The cover shuttlecock is AI-generated. The decorative overlay is separate from the model data in the project explorer. Manrope is hosted locally under the [SIL Open Font License](assets/OFL.txt).

## Check a change

- Run `node --check interactions.js` and check the browser console after loading the site.
- Scrub to frame 55 to see (830, 405), then advance one frame and check that the marker disappears. Restart to return to (677, 450).
- Check narrow and wide layouts, keyboard navigation, and both résumé links.

GitHub Pages serves the root of `main`. The empty .nojekyll marker keeps the site static.
