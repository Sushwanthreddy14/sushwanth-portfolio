Drop project demo clips here (.mp4 or .webm, ideally under ~5MB, no audio needed).

Then in src/data/site.ts, set videoUrl on the matching project, e.g.:
  videoUrl: "/videos/pulse-demo.mp4"

The card will autoplay it muted/looped on hover. Without a videoUrl, the card
shows an animated placeholder instead.
