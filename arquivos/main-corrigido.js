import './style.css'
import { Application, Graphics } from 'pixi.js'

const buscar = seletor => document.querySelector(seletor)
const cena = new Application()

await cena.init({ width: 800, height: 460, background: '#0d1532', antialias: true })
buscar('#espaco').append(cena.canvas)
const estrelas = new Graphics()
for (let i = 0; i < 165; i++) {
  estrelas.circle(i * 317 % 800, i * i * 71 % 461, i % 4 === 0 ? 1.6 : .85)
}
estrelas.fill({ color: 0xbccfff, alpha: .65 })
cena.stage.addChild(estrelas)

const raio = 36
const alvo = new Graphics()
  .circle(0, 0, raio).fill(0x285677)
  .circle(0, 0, 28).fill(0x67ffdf)
  .circle(0, 0, 18).fill(0x193155)
  .circle(0, 0, 10).fill(0xffffff)
alvo.position.set(400, 230)
alvo.visible = false
cena.stage.addChild(alvo)

let pontos = 0
function mover() {
  const { width, height } = cena.screen
  let x, y
  do {
    x = raio + Math.random() * (width - 2 * raio)
    y = raio + Math.random() * (height - 2 * raio)
  } while (Math.hypot(x - alvo.x, y - alvo.y) < raio * 2)
  alvo.position.set(x, y)
}

alvo.eventMode = 'static'
alvo.cursor = 'pointer'
alvo.on('pointertap', () => {
  if (!alvo.visible || performance.now() >= limite) return
  pontos += 10
  buscar('#pontos').textContent = pontos
  mover()
})

// O mesmo ticker atende todas as partidas.
let limite = 0
cena.ticker.add(() => {
  if (!alvo.visible) return
  const segundos = Math.max(0, Math.ceil((limite - performance.now()) / 1000))
  buscar('#tempo').textContent = segundos
  if (segundos === 0) {
    alvo.visible = false
    buscar('h2').textContent = pontos + ' pontos'
    buscar('#fim').hidden = false
    buscar('#fim button').focus()
  }
})
buscar('#fim button').onclick = iniciar

function iniciar() {
  buscar('#menu').hidden = true
  alvo.visible = true
  buscar('header').hidden = false
  pontos = 0
  buscar('#fim').hidden = true
  buscar('#pontos').textContent = pontos
  buscar('#tempo').textContent = 30
  alvo.position.set(400, 230)
  limite = performance.now() + 30000
}
buscar('#menu button').onclick = iniciar
buscar('#menu button').disabled = false
