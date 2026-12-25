// Original ASCII artwork for github.com/chrahul99. Regenerate with node tools/draw.mjs.
// The render uses plain SVG text. No fonts, image services, scripts or network calls.
import { writeFileSync } from 'node:fs'

const { PI, sin, cos, sqrt, hypot, floor, round, max, min, pow } = Math
const TAU = PI * 2
const mono = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace"
const sans = "Arial, 'Helvetica Neue', Helvetica, sans-serif"
const ink = '#0c141f'
const orange = '#ff845d'
const mint = '#68e3cb'
const fmt = value => Math.round(value * 100) / 100
const escape = str => str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function save(name, title, w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${title}</title>
${body}
</svg>\n`
  writeFileSync(new URL('../art/' + name + '.svg', import.meta.url), svg)
}

function label(x, y, text, size, fill, spacing = 0, weight = 600, family = sans) {
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${fill}">${escape(text)}</text>\n`
}

function grid(w, h, color, pitch, opacity, x = 0) {
  return `<defs><pattern id="grid" width="${pitch}" height="${pitch}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="${color}"/></pattern></defs>
<rect x="${x}" width="${w - x}" height="${h}" fill="url(#grid)" opacity="${opacity}"/>\n`
}

function cross(x, y, color, r = 7) {
  return `<path d="M${x-r} ${y}h${2*r}M${x} ${y-r}v${2*r}" stroke="${color}" stroke-width="2"/>\n`
}

// Each terminal cell owns a depth, an ASCII character and a palette index.
// Combining characters by shade on each row keeps the generated SVG compact.
class Screen {
  constructor(cols, rows) {
    this.cols = cols
    this.rows = rows
    this.cells = Array.from({ length: rows }, () => Array(cols).fill(null))
  }
  put(x, y, z, glyph, color) {
    const i = round(x), j = round(y)
    if (i < 0 || j < 0 || i >= this.cols || j >= this.rows) return
    const prev = this.cells[j][i]
    if (prev && prev.z > z) return
    this.cells[j][i] = { glyph, color, z }
  }
  svg(x, y, width, height, weight = 700, factor = 1.75) {
    const dx = width / this.cols, dy = height / this.rows
    let out = `<g transform="translate(${x} ${y})" font-family="${mono}" font-size="${fmt(dx * factor)}" font-weight="${weight}" text-anchor="middle">\n`
    this.cells.forEach((row, j) => {
      const runs = new Map()
      row.forEach((cell, i) => {
        if (!cell || cell.glyph === ' ') return
        if (!runs.has(cell.color)) runs.set(cell.color, { xs: [], glyphs: '' })
        const run = runs.get(cell.color)
        run.xs.push(fmt((i + 0.5) * dx))
        run.glyphs += cell.glyph
      })
      for (const [color, run] of runs) {
        out += `<text x="${run.xs.join(' ')}" y="${fmt((j+0.83) * dy)}" fill="${color}">${escape(run.glyphs)}</text>\n`
      }
    })
    return out + '</g>\n'
  }
}

function monogram(x, y, w) {
  const glyphs = [
    '######:   :######',
    '##   ##  ##:     ',
    '##   ##  ##      ',
    '######/  ##      ',
    '##  ##   ##      ',
    '##   ##  ##:     ',
    '##   ###  :######'
  ]
  const rc = new Screen(17, 7)
  glyphs.forEach((row, j) => [...row].forEach((c, i) => rc.put(i, j, 0, c, orange)))
  return rc.svg(x, y, w, w * 0.52, 900, 1.89)
}

// Project a tubular trefoil into a depth buffer. The screen-space surface
// normal of each section supplies highlights, with more distant coils in blue.
function trefoil(cols, rows) {
  const screen = new Screen(cols, rows)
  const palette = ['#293960','#35538c','#3976b8','#2c90bc','#30b4be','#52d7c6','#87efd3','#ceffe4']
  const density = '.:+ixX*#%@@'
  const radius = cols * 0.078
  const size = cols * 0.129
  const pitch = 0.97 * cols / rows
  for (let k = 0; k < 1600; k++) {
    const t = TAU * k / 1600
    let x = sin(t) + 2 * sin(2*t), y = cos(t) - 2*cos(2*t)
    const z = -sin(3*t)
    const a = 0.28
    const cx = cols*0.535 - 0.5 + size * (x*cos(a) - y*sin(a))
    const cy = rows*0.47 - 0.5 - size * (x*sin(a) + y*cos(a)) / pitch
    for (let i = floor(cx-radius); i <= cx+radius; i++) {
      for (let j = floor(cy-radius/pitch); j <= cy+radius/pitch; j++) {
        const nx = (i-cx)/radius, ny = pitch*(j-cy)/radius
        const sq = 1 - nx*nx - ny*ny
        if (sq < 0) continue
        const nz = sqrt(sq)
        const light = max(0, -0.33*nx - 0.63*ny + 0.7*nz)
        const angle = Math.atan2(ny, nx)
        const edge = 0.32 * pow(1-nz, 2)
        const shade = min(0.999, 0.12 + 0.16*z + 0.69*light + edge)
        const v = max(0, shade + 0.04 * sin(2*angle + k*0.03))
        const glyph = density[min(density.length-1, floor(v*density.length))]
        screen.put(i, j, z*size + radius*nz, glyph, palette[floor(max(0, shade)*palette.length)])
      }
    }
  }
  return screen
}

function header(small) {
  const w = small ? 660 : 1120, h = small ? 342 : 402
  const x = small ? 30 : 56, body = small ? 351 : 575
  const tw = small ? 289 : 486
  const th = small ? 274 : 402
  let svg = `<rect width="${w}" height="${h}" rx="20" fill="${ink}"/>\n`
  svg += grid(w,h,'#6888a7',22,0.3,body)
  svg += monogram(x,small?36:48,small?80:94)
  svg += label(x-3,small?149:186,'Rahul',small?60:91,'#f3f7fb',small?-2.7:-4.2,700)
  svg += label(x-3,small?210:272,'Cherukuri',small?60:91,'#f3f7fb',small?-2.7:-4.2,700)
  if (small) {
    svg += label(x,266,'AI ENGINEER',21,mint,1.1,600,mono)
    svg += label(x,294,'XR DEVELOPER',21,mint,1.1,600,mono)
  } else {
    svg += label(x,340,'AI ENGINEER',22,mint,1.35,600,mono)
    svg += label(x+186,340,'/',22,orange,0,700,mono)
    svg += label(x+220,340,'XR DEVELOPER',22,mint,1.35,600,mono)
  }
  svg += trefoil(small?65:100,small?42:53).svg(body+(w-body-tw)/2-10,(h-th)/2,tw,th,700,1.68)
  for (const cx of [body+10,w-38]) for (const cy of [39,h-39]) svg+=cross(cx,cy,orange,6)
  save(small?'rahul-mobile':'rahul','Rahul Cherukuri — AI engineer and XR developer',w,h,svg)
}

header(false)
header(true)

// Two project marks. Both use the same character grid as the masthead.
function house() {
  const s = new Screen(94, 36)
  const wall = '#1c2230', edge = '#161f2a', shadow = '#433036'
  const project = (x, y, z) => [44 + x - y, 22 + (x + y) * 0.19 - z]
  function block(x0, x1, y0, y1, z0, z1, top, front, side) {
    for (let x = x0; x <= x1; x += 0.3) {
      for (let y = y0; y <= y1; y += 0.3) {
        const [u,v] = project(x,y,z1)
        const border = x-x0 < 1.6 || x1-x < 1.6 || y-y0 < 1.6 || y1-y < 1.6
        s.put(u,v, x+y+z1*4, border ? '+' : top, edge)
      }
    }
    for (let z = z0; z < z1; z += 0.25) {
      for (let x = x0; x <= x1; x += 0.25) {
        const [u,v] = project(x,y1,z)
        const mark = front[round(x-x0) % front.length]
        s.put(u,v,x+y1+z*4,mark,wall)
      }
      for (let y = y0; y <= y1; y += 0.25) {
        const [u,v] = project(x1,y,z)
        const mark = side[round(y-y0) % side.length]
        s.put(u,v,x1+y+z*4,mark,shadow)
      }
    }
  }
  block(-23,27,-13,22,-2,-1,'.','#','+')
  block(-20,21,-10,13,-1,0,'-','#','%')
  block(-18,18,-9,11,0,6,'.','#iii#','%%x')
  block(-18,-5,10,13,0,6,'=','#','=')
  block(8,20,-8,13,0,6,':','|||','++')
  block(-21,22,-10,15,6,7.6,'-','@','%')
  block(-19,18,-8,9,7.6,13.5,'.','%==|','**')
  block(-17,-9,8,11,7.6,13.5,'.','///','+')
  block(12,20,-8,10,7.6,13.5,'.','#','+')
  block(-20,21,-10,12,13.5,15,':','@','%')
  block(-13,1,-8,0,15,15.7,'-','+','+')
  return s.svg(64,23,452,176,800,1.68)
}

// Layer phase-shifted sine waves to form a single ribbon of signal paths.
function signal() {
  const s = new Screen(104, 38)
  const ramp = '.:+x*#%@'
  for (let i=0; i<s.cols; i++) {
    const t = i / (s.cols-1)
    const fade = pow(sin(PI*t),0.68)
    for (let j=0; j<21; j++) {
      const q = j/20
      const y = 18 + fade * (12.8*sin(TAU*(1.4*t+0.35*q-0.1)) + (q-0.5)*10.5*cos(t*TAU*1.15))
      const amount = (0.5+0.5*cos(q*TAU*1.55+TAU*t))
      const mark = ramp[floor((0.19+0.8*amount)*fade*7.99)]
      s.put(i,y,amount,mark,'#102835')
    }
  }
  return s.svg(0,20,540,176,800,1.7)
}

function project(name, title, category, color, picture) {
  let art = `<rect width="540" height="262" rx="19" fill="${color}"/>\n`
  art += grid(540,181,ink,18,0.2)
  art += label(23,34,category,15.5,ink,0.7,700,mono)
  art += picture
  art += label(22,232,title,45,ink,-1.9,700)
  art += `<path d="M477 230l31-31m-28 0h28v28" fill="none" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>\n`
  save(name,title+' — Open live demo',540,262,art)
}

project('buildlens', 'BuildLens AR', '01 / XR', '#ff936b', house())
project('gateway', 'Gateway Doctor', '02 / AI', '#87ead1', signal())
