# Portfolio Shield

`portfolio-shield.js` provides optional, client-side deterrents for the listed project preview images. Set `enabled`, `blockImageContextMenu`, or `blockImageDrag` to `false` to disable them. Edit `protectedImages` to change the exact paths. Remove the script reference from `index.html` to roll back completely.

`portfolio-shield.css` adds a subtle visible brand to project cards, the hero viewport, the identity portrait card and the workspace image, without modifying source images. Remove its stylesheet reference from `index.html` to disable the watermarks. Adjust the color, opacity, position, or text in the CSS to customize them. The hero watermark is on the viewport, not embedded in the robot or portrait image. The workspace selector uses CSS `:has()`, so older browsers may not show that watermark.

This does not prevent screenshots, recording, direct downloads, developer tools, or copying. Watermarks can be cropped or removed. The robot is drawn by an animation and is not covered by the image event handlers. Public assets remain accessible. Keep confidential originals outside the public deployment; genuine private access requires server-side authorization.

After deploying, verify the project images, right-click and dragging, project links, keyboard navigation, CV, contact details, mobile behavior, and animation. Vercel's existing X-Frame-Options header limits framing; it is independent of this script.
