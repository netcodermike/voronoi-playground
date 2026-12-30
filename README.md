# Voronoi Playground

Move sites and watch the nearest-neighbor regions change.

[Open the web app](https://surfingcoder.com/apps/voronoi-playground/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python serve.py
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

Use **Distance metric** to compare the straight-line Euclidean and axis-aligned Manhattan regions. Drag a site, or select **Probe distances** to compare distances and see exact ties. With the canvas focused, arrow keys move the probe in probe mode and the first site in drag mode.

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

## Region coverage · sampled area

Choose a site, then focus the map and move it with arrow keys. See its share of the rendered samples, using the same first-site tie rule as the map.

Run `node --test insight.test.mjs` for additional checks.

![Example of the new controls](docs/study.webp)
