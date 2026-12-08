# 3D Dragon Card Hover Effect

A runnable HTML/CSS/JavaScript recreation of the supplied video.

## What the video shows
- Two collectible character cards: **FOREST DRAGON — Ancient Guardian** and **GOLDEN WYRM — Ruler of the Skies**.
- A dark presentation area with both cards side by side.
- Hover interaction that tilts the card wrapper in 3D and lifts the character/title layers.
- CSS code panels showing the key hover transforms.

## Implemented interaction
The project reproduces the visible CSS behavior:
- `.card:hover .wrapper`: `perspective(900px)`, `translateY(-5%)`, `rotateX(25deg)`, `translateZ(0)` and a deep shadow.
- `.card:hover .cover-image`: blend/opacity change.
- `.card:hover .character`: `translate3d(0,-28%,100px)`-style lift.
- `.card:hover .card-title`: `translate3d(0,-50px,100px)`-style lift.
- Click/tap and keyboard Enter/Space can toggle the effect for touch devices and accessibility.
- Escape closes the activated state.

## Run
No dependencies or build step are required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
dragon-card-hover-ui/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Asset note
The video uses detailed dragon artwork. This standalone reconstruction uses native emoji characters layered over CSS fantasy-card backgrounds so it runs without external image dependencies. Replace the character elements and cover backgrounds with licensed dragon artwork to match the original art more closely.

## Source fidelity
The code panels in the video are small but the main CSS transforms are legible and have been reproduced. Other project code is a complete implementation of the same visible interaction, not a byte-for-byte extraction of an entire original source repository.
