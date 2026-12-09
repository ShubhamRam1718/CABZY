// Shown where the live site uses a third-party photo that wasn't copied.
// It is a real <img> (an inline SVG), so it lays out exactly like the photo would.
function svgFor(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="930" height="620" viewBox="0 0 930 620">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2440"/><stop offset="1" stop-color="#163a5e"/></linearGradient></defs>
<rect width="930" height="620" fill="url(#g)"/>
<text x="465" y="320" fill="#c0cad4" font-family="Arial" font-size="30" letter-spacing="2" text-anchor="middle">${label.toUpperCase()}</text>
</svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export default function Placeholder({ label }) {
  return <img src={svgFor(label)} alt={label} />
}
