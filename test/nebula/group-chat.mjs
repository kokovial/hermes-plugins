// Source-derived group-room DOM regression; real Chromium/Cosmos CSS, not native Desktop proof.
import assert from 'node:assert/strict'
import {readFile,mkdir} from 'node:fs/promises'
import {chromium} from '../theme-studio/node_modules/playwright-core/index.mjs'
const root=new URL('../../',import.meta.url)
const source=await readFile(new URL('plugins/nebula-skin/plugin.js',root),'utf8')
const {skinCss}=await import('data:text/javascript;base64,'+Buffer.from(source.replace("import { PALETTE_AREA, host } from '@hermes/plugin-sdk'",'const PALETTE_AREA="palette";const host={};')).toString('base64'))
const hostSrc=process.env.HERMES_DESKTOP_SRC
assert(hostSrc,'Set HERMES_DESKTOP_SRC')
const groupSource=await readFile(hostSrc+'/plugins/hermes-bots/group-chat-view.tsx','utf8')
assert(groupSource.includes('data-preview-annotate-destination="group"'))
assert(groupSource.includes('data-slot="group-chat-message-content"'))
const canonicalSource=await readFile(hostSrc+'/plugins/hermes-bots/canonical-group-workspace.tsx','utf8')
assert(canonicalSource.includes('<section className="flex h-full min-h-0">') && canonicalSource.includes('role="log"'))
const roomUi=await readFile(hostSrc+'/plugins/hermes-bots/group-room-ui.tsx','utf8')
assert(roomUi.includes('data-slot="room-composer-surface"'))
const out=new URL('.local/',import.meta.url);await mkdir(out,{recursive:true})
const wallpaper='"data:image/webp;base64,'+(await readFile(new URL('plugins/nebula-skin/assets/cosmos-space.webp',root))).toString('base64')+'"'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true})
try {
 const page=await browser.newPage({viewport:{width:1200,height:720}})
 await page.setContent(`<html data-hermes-theme="nebula" data-hermes-mode="dark"><style>
 :root{--theme-background-seed:#050816;--theme-card-seed:#0b1026;--theme-sidebar-seed:#151b46;--dt-border:#705cff;--nebula-lavender:#b35cff;--ui-chat-surface-background:#050816}
 body{margin:0;color:#f4f1ff;font:16px/1.65 system-ui} [data-contrib-shell]{display:flex;min-height:100vh;background-image:url(${wallpaper});background-size:cover}
 [data-pane-host]{position:relative;flex:1;min-width:0}section{height:100%;box-sizing:border-box;padding:32px}#regular{background:var(--ui-chat-surface-background)}
 </style><main data-contrib-shell><div data-pane-host><section id="regular" data-chat-surface><h2>Regular chat · fixture</h2><p>A reading surface over the space wallpaper.</p></section></div><div data-pane-host><section id="group" data-preview-annotate-destination="group"><h2>Group chat · fixture</h2><div data-slot="group-chat-message-content">Bot One: readable discussion without changing the wallpaper or body font.</div><button id="action">Focus test</button></section></div><div id="legacy" data-pane-host><section><h2>Earlier group layout · fixture</h2><div data-slot="group-chat-message-content">Bot Two: the same contrast on a room without the newer root marker.</div></section></div></main></html>`)
 // Canonical gateway rooms use a different section/composer seam, not the legacy group markers.
 await page.evaluate(()=>{
  const host=document.createElement('div');host.setAttribute('data-pane-host','')
  host.innerHTML='<section id="canonical" class="flex h-full min-h-0"><div><div role="log"><h2>Gateway room · fixture</h2><div data-room-message="member">Readability on the canonical room path.</div></div><form><div data-slot="room-composer-surface"><button>Send</button></div></form></div></section>'
  document.querySelector('[data-contrib-shell]').append(host)
 })
 const before=await page.locator('#action').boundingBox()
 const css=await page.addStyleTag({content:skinCss({wallpaper,sparkle:null})})
 for(const mode of ['dark','light']) {
  await page.evaluate(mode=>document.documentElement.dataset.hermesMode=mode,mode)
  await page.screenshot({path:new URL(`group-chat-${mode}.png`,out).pathname})
  const paints=await page.evaluate(()=>Object.fromEntries(['regular','group','legacy','canonical'].map(id=>[id,getComputedStyle(document.getElementById(id)).backgroundColor])))
  assert.equal(paints.group,paints.regular,`${mode}: group root must paint the same reading veil as regular chat`)
  assert.equal(paints.legacy,paints.regular,`${mode}: earlier room pane gets one matching veil`)
  assert.equal(paints.canonical,paints.regular,`${mode}: canonical gateway room needs the veil too`)
  const newerHost=await page.locator('#group').evaluate(e=>getComputedStyle(e.parentElement).backgroundColor)
  assert.equal(newerHost,'rgba(0, 0, 0, 0)','newer group must not stack a second veil on its host')
 }
 assert.deepEqual(await page.locator('#action').boundingBox(),before,'paint-only: no geometry changes')
 await page.getByRole('button',{name:'Focus test'}).click()
 assert.equal(await page.locator('#action').evaluate(e=>e===document.activeElement),true)
 await page.evaluate(()=>document.documentElement.dataset.hermesTheme='other')
 assert.equal(await page.locator('#group').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)','other palettes unchanged')
 await page.evaluate(()=>document.documentElement.dataset.hermesTheme='nebula')
 await css.evaluate(e=>e.remove())
 assert.equal(await page.locator('#group').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)','disabling skin restores native room paint')
 console.log('PASS group and earlier room reading veils match regular chat in dark/light; no double veil, geometry, interaction, other-theme or disable regressions. Source-derived fixture, not native acceptance.')
}finally{await browser.close()}
