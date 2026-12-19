export const artboard = { width: 390, height: 844 }

export const ground = '#481c1d'

const drifts = {
    a: { x: 60, y: 40, scale: 1.15, seconds: 14 },
    b: { x: -50, y: 60, scale: 0.9, seconds: 18 },
    c: { x: 40, y: -50, scale: 1.2, seconds: 16 },
    d: { x: -60, y: -35, scale: 1.1, seconds: 21 },
}

const marsala = '#743c3c'
const cream = '#e8dfd1'
const dustyRose = '#b78e8a'
const nearBlack = '#171615'
const copper = '#b97858'
const copperLight = '#d4a083'
const plum = '#40252e'

export const glows = [
    {
        color: marsala,
        drift: drifts.a,
        left: 60,
        top: -140,
        width: 420,
        height: 300,
        blur: 70,
        opacity: 0.9,
    },
    {
        color: cream,
        drift: drifts.b,
        left: 250,
        top: -60,
        width: 220,
        height: 200,
        blur: 80,
        opacity: 0.3,
    },
    {
        color: dustyRose,
        drift: drifts.c,
        left: -150,
        top: 180,
        width: 220,
        height: 260,
        blur: 70,
        opacity: 0.55,
    },
    {
        color: nearBlack,
        drift: drifts.d,
        left: 0,
        top: 360,
        width: 420,
        height: 320,
        blur: 80,
        opacity: 0.6,
    },
    {
        color: copper,
        drift: drifts.a,
        left: -160,
        top: 560,
        width: 380,
        height: 300,
        blur: 80,
        opacity: 0.85,
    },
    {
        color: copperLight,
        drift: drifts.b,
        left: -40,
        top: 640,
        width: 180,
        height: 160,
        blur: 60,
        opacity: 0.55,
    },
    {
        color: dustyRose,
        drift: drifts.c,
        left: 240,
        top: 600,
        width: 260,
        height: 220,
        blur: 70,
        opacity: 0.6,
    },
    {
        color: plum,
        drift: drifts.d,
        left: -40,
        top: 740,
        width: 480,
        height: 220,
        blur: 60,
        opacity: 0.95,
    },
]

export type Glow = (typeof glows)[number]
