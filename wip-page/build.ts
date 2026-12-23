import { readFileSync, writeFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import { heroField } from '../src/data/glows.ts'
import { startGradientAnimation } from '../src/lib/gradientAnimation.ts'
import { gradientShader } from '../src/lib/gradientShader.ts'
import { stillGradient } from '../src/lib/stillGradient.ts'

const lead = 'Nadchodzi coś pięknego…'
const fonts = readFileSync(new URL('fonts.css', import.meta.url), 'utf8').trim()
const { tagline, signOff } = JSON.parse(
    readFileSync(new URL('../src/data/texts.json', import.meta.url), 'utf8'),
).hero
const spans = (texts: string[]) => texts.map((text) => `<span>${text}</span>`).join('')
const script = transformSync(
    `(${startGradientAnimation})(document.querySelector('canvas'),${JSON.stringify(gradientShader(heroField))})`,
    { minify: true },
).code.trim()

writeFileSync(
    new URL('public/index.html', import.meta.url),
    `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Garnizen — ${lead}</title>
<link rel="icon" href="/icon.png">
<meta name="theme-color" content="${heroField.ground}">
<style>
${fonts}
*{box-sizing:border-box;margin:0}
html{background:${heroField.ground};color:#f4efe7;font-family:'Jost Variable',sans-serif;-webkit-font-smoothing:antialiased}
.background{position:absolute;inset:0;z-index:-1;overflow:hidden;background:${stillGradient(heroField)}}
.background>*{position:absolute;inset:0;width:100%;height:100%}
.grain{background:url(/grain.svg);opacity:.55;mix-blend-mode:overlay}
body{position:relative;isolation:isolate;min-height:100lvh}
@supports (-webkit-touch-callout:none){body{min-height:calc(100lvh + 4rem)}}
.screen{min-height:100svh;display:flex;flex-direction:column;padding:2rem 1.5rem}
.label{display:grid;gap:1rem;font-size:.6875rem;line-height:1.5;letter-spacing:.2em;text-transform:uppercase}
.tagline{grid-template-columns:1fr 1fr}
.sign-off{grid-template-columns:1fr auto 1fr}
.label :last-child{text-align:right}
main{flex-grow:1;display:grid;grid-template-rows:1fr auto 1fr;justify-items:center;padding:2rem 0;text-align:center}
h1{grid-row:2;width:min(100%,90svh,clamp(18.75rem,46vw,44rem));animation:in 1.5s ease backwards}
h1 img{display:block;width:100%;height:auto}
.lead{grid-row:3;margin-top:clamp(2rem,5svh,3.5rem);font-family:'Cormorant Garamond',serif;font-size:clamp(1.625rem,1.3rem + 1.3vw,2.5rem);line-height:1.2;text-wrap:balance;animation:in 1.5s ease .6s backwards}
@media (width >= 48rem){.label{font-size:.8125rem;padding:0 1.5rem}}
@keyframes in{from{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
</head>
<body>
<div class="background" aria-hidden="true"><canvas></canvas><div class="grain"></div></div>
<script>${script}</script>
<div class="screen">
<p class="label tagline" lang="en">${spans(tagline)}</p>
<main>
<h1><img src="/wordmark.webp" alt="Garnizen — Justyna Połoczańska" width="1640" height="387"></h1>
<p class="lead">${lead}</p>
</main>
<footer class="label sign-off">${spans(signOff)}</footer>
</div>
</body>
</html>
`,
)
