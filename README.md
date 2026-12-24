# White Screen

Fill your screen with white to check for dark pixels, trace a sketch or add soft light to a video call. Adjust the shade before going fullscreen.

**[Try the live online demo](https://xnian.app/tests/white-screen/?utm_source=github&utm_medium=referral&utm_campaign=white_screen)**

## Run locally

Download this repository, extract it, and serve its directory with Python 3.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. Keep all repository files together. The application is ready to use without a build step. A current browser is required. Camera and microphone tools require browser permission and a secure origin such as localhost or HTTPS. Video features depend on browser codec support and available memory.

## Source

- index.html contains the English interface.
- app.js contains the readable application logic and bundled dependencies.
- styles.css contains the responsive styling.

## Privacy

Files are processed on your device. The standalone tool contains no analytics or upload endpoint. Demo links open XNian Studio with GitHub referral parameters.

## How to use a white screen

1. **Set the shade.** Leave the slider at full white to inspect the display. For softer light, lower the level and move the screen farther from your face.
2. **Open fullscreen.** Check the corners and center for dark marks. Clean the panel and compare the same spots on red, green and blue in the dead pixel test.

## Frequently asked questions

### Does the slider change my monitor brightness?

It changes the gray value of the page. Use your device controls to adjust the backlight.

### Can I check for dust?

Yes. A mark that disappears after wiping the screen was likely on the surface. A dark spot that stays in place across colors deserves a closer look.

## License

MIT © 2026 MZCretin. See [LICENSE](LICENSE).
