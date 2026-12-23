type Drift = { x: number; y: number; scale: number; seconds: number }

export type Glow = {
    color: string
    drift: Drift
    left: number
    top: number
    width: number
    height: number
    blur: number
    opacity: number
}

export type GlowField = {
    artboard: { width: number; height: number }
    ground: string
    glows: Glow[]
    grain: string
    circular?: boolean
}

const drifts = {
    a: { x: 60, y: 40, scale: 1.15, seconds: 14 },
    b: { x: -50, y: 60, scale: 0.9, seconds: 18 },
    c: { x: 40, y: -50, scale: 1.2, seconds: 16 },
    d: { x: -60, y: -35, scale: 1.1, seconds: 21 },
}

const wideDrifts = {
    a: { x: 260, y: 70, scale: 1.2, seconds: 8 },
    b: { x: -220, y: 120, scale: 0.85, seconds: 10 },
    c: { x: 120, y: -110, scale: 1.2, seconds: 9 },
    d: { x: -100, y: -130, scale: 1.15, seconds: 11 },
}

const marsala = '#743c3c'
const cream = '#e8dfd1'
const dustyRose = '#b78e8a'
const nearBlack = '#171615'
const copper = '#b97858'
const copperLight = '#d4a083'
const plum = '#40252e'
const porcelain = '#f4efe7'
const linen = '#d1c3b3'
const aubergine = '#4a2c40'

export const heroField: GlowField = {
    artboard: { width: 1180, height: 630 },
    ground: '#481c1d',
    grain: 'opacity-55 mix-blend-overlay',
    circular: true,
    glows: [
        {
            color: marsala,
            drift: wideDrifts.a,
            left: 169,
            top: -185,
            width: 680,
            height: 377,
            blur: 50,
            opacity: 1,
        },
        {
            color: dustyRose,
            drift: wideDrifts.b,
            left: 871,
            top: -174,
            width: 523,
            height: 374,
            blur: 55,
            opacity: 0.62,
        },
        {
            color: copper,
            drift: wideDrifts.c,
            left: -286,
            top: 286,
            width: 703,
            height: 432,
            blur: 95,
            opacity: 1,
        },
        {
            color: copperLight,
            drift: wideDrifts.d,
            left: 62,
            top: 337,
            width: 354,
            height: 338,
            blur: 61,
            opacity: 0.83,
        },
        {
            color: nearBlack,
            drift: wideDrifts.b,
            left: 649,
            top: 268,
            width: 456,
            height: 328,
            blur: 50,
            opacity: 0.68,
        },
        {
            color: aubergine,
            drift: wideDrifts.a,
            left: 537,
            top: 417,
            width: 227,
            height: 293,
            blur: 50,
            opacity: 0.41,
        },
        {
            color: dustyRose,
            drift: wideDrifts.d,
            left: 930,
            top: 396,
            width: 425,
            height: 339,
            blur: 50,
            opacity: 0.66,
        },
        {
            color: nearBlack,
            drift: wideDrifts.c,
            left: 386,
            top: 371,
            width: 215,
            height: 334,
            blur: 51,
            opacity: 0.42,
        },
    ],
}

export const marsalaField: GlowField = {
    artboard: { width: 390, height: 844 },
    ground: '#481c1d',
    grain: 'opacity-55 mix-blend-overlay',
    glows: [
        {
            color: marsala,
            drift: drifts.a,
            left: 60,
            top: -140,
            width: 420,
            height: 300,
            blur: 70,
            opacity: 0.6,
        },
        {
            color: cream,
            drift: drifts.b,
            left: 250,
            top: -60,
            width: 220,
            height: 200,
            blur: 80,
            opacity: 0.12,
        },
        {
            color: dustyRose,
            drift: drifts.c,
            left: -150,
            top: 180,
            width: 220,
            height: 260,
            blur: 70,
            opacity: 0.2,
        },
        {
            color: nearBlack,
            drift: drifts.d,
            left: 0,
            top: 360,
            width: 420,
            height: 320,
            blur: 80,
            opacity: 0.25,
        },
        {
            color: copper,
            drift: drifts.a,
            left: -160,
            top: 560,
            width: 380,
            height: 300,
            blur: 80,
            opacity: 0.4,
        },
        {
            color: copperLight,
            drift: drifts.b,
            left: -40,
            top: 640,
            width: 180,
            height: 160,
            blur: 60,
            opacity: 0.2,
        },
        {
            color: dustyRose,
            drift: drifts.c,
            left: 240,
            top: 600,
            width: 260,
            height: 220,
            blur: 70,
            opacity: 0.25,
        },
        {
            color: plum,
            drift: drifts.d,
            left: -40,
            top: 740,
            width: 480,
            height: 220,
            blur: 60,
            opacity: 0.35,
        },
    ],
}

export const creamField: GlowField = {
    artboard: { width: 384, height: 480 },
    ground: cream,
    grain: 'opacity-22 mix-blend-multiply',
    glows: [
        {
            color: porcelain,
            drift: drifts.a,
            left: -60,
            top: -40,
            width: 320,
            height: 260,
            blur: 60,
            opacity: 1,
        },
        {
            color: dustyRose,
            drift: drifts.b,
            left: 220,
            top: 60,
            width: 260,
            height: 220,
            blur: 70,
            opacity: 0.6,
        },
        {
            color: linen,
            drift: drifts.c,
            left: -60,
            top: 260,
            width: 280,
            height: 240,
            blur: 60,
            opacity: 1,
        },
        {
            color: copper,
            drift: drifts.d,
            left: 240,
            top: 360,
            width: 200,
            height: 180,
            blur: 70,
            opacity: 0.45,
        },
    ],
}

const olive = '#3f4031'
const inkBrown = '#29231f'

export const oliveField: GlowField = {
    artboard: { width: 400, height: 180 },
    ground: olive,
    grain: 'opacity-55 mix-blend-overlay',
    glows: [
        {
            color: plum,
            drift: drifts.a,
            left: 250,
            top: -68,
            width: 300,
            height: 207,
            blur: 50,
            opacity: 1,
        },
        {
            color: inkBrown,
            drift: drifts.b,
            left: 108,
            top: 117,
            width: 200,
            height: 140,
            blur: 40,
            opacity: 1,
        },
        {
            color: marsala,
            drift: drifts.c,
            left: -100,
            top: 124,
            width: 233,
            height: 140,
            blur: 40,
            opacity: 0.8,
        },
    ],
}
