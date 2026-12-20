// Browser visits cache only the sounds they hear. Standalone apps may retain all sounds.
const rev="0b190e788774"
const paths=["QR-LICENSE.txt","THREE-LICENSE.txt","app.webmanifest","assets/index-B3neFaP6.js","assets/index-D1TMEa4m.css","audio/aah.mp3","audio/ahem.mp3","audio/airlift.mp3","audio/alarm.mp3","audio/angry.mp3","audio/arcade.mp3","audio/arrival_0_1.mp3","audio/arrival_0_2.mp3","audio/arrival_0_3.mp3","audio/arrival_0_4.mp3","audio/arrival_0_5.mp3","audio/arrival_10_1.mp3","audio/arrival_10_2.mp3","audio/arrival_10_3.mp3","audio/arrival_10_4.mp3","audio/arrival_10_5.mp3","audio/arrival_11_1.mp3","audio/arrival_11_2.mp3","audio/arrival_11_3.mp3","audio/arrival_11_4.mp3","audio/arrival_11_5.mp3","audio/arrival_12_1.mp3","audio/arrival_12_2.mp3","audio/arrival_12_3.mp3","audio/arrival_12_4.mp3","audio/arrival_12_5.mp3","audio/arrival_13_1.mp3","audio/arrival_13_2.mp3","audio/arrival_13_3.mp3","audio/arrival_13_4.mp3","audio/arrival_13_5.mp3","audio/arrival_14_1.mp3","audio/arrival_14_2.mp3","audio/arrival_14_3.mp3","audio/arrival_14_4.mp3","audio/arrival_14_5.mp3","audio/arrival_15_1.mp3","audio/arrival_15_2.mp3","audio/arrival_15_3.mp3","audio/arrival_15_4.mp3","audio/arrival_15_5.mp3","audio/arrival_1_1.mp3","audio/arrival_1_2.mp3","audio/arrival_1_3.mp3","audio/arrival_1_4.mp3","audio/arrival_1_5.mp3","audio/arrival_2_1.mp3","audio/arrival_2_2.mp3","audio/arrival_2_3.mp3","audio/arrival_2_4.mp3","audio/arrival_2_5.mp3","audio/arrival_3_1.mp3","audio/arrival_3_2.mp3","audio/arrival_3_3.mp3","audio/arrival_3_4.mp3","audio/arrival_3_5.mp3","audio/arrival_4_1.mp3","audio/arrival_4_2.mp3","audio/arrival_4_3.mp3","audio/arrival_4_4.mp3","audio/arrival_4_5.mp3","audio/arrival_5_1.mp3","audio/arrival_5_2.mp3","audio/arrival_5_3.mp3","audio/arrival_5_4.mp3","audio/arrival_5_5.mp3","audio/arrival_6_1.mp3","audio/arrival_6_2.mp3","audio/arrival_6_3.mp3","audio/arrival_6_4.mp3","audio/arrival_6_5.mp3","audio/arrival_7_1.mp3","audio/arrival_7_2.mp3","audio/arrival_7_3.mp3","audio/arrival_7_4.mp3","audio/arrival_7_5.mp3","audio/arrival_8_1.mp3","audio/arrival_8_2.mp3","audio/arrival_8_3.mp3","audio/arrival_8_4.mp3","audio/arrival_8_5.mp3","audio/arrival_9_1.mp3","audio/arrival_9_2.mp3","audio/arrival_9_3.mp3","audio/arrival_9_4.mp3","audio/arrival_9_5.mp3","audio/bag.mp3","audio/beep.mp3","audio/bell.mp3","audio/blaster.mp3","audio/blip.mp3","audio/blower.mp3","audio/bolt.mp3","audio/bonk.mp3","audio/book.mp3","audio/boots.mp3","audio/bottle.mp3","audio/bounce.mp3","audio/bubble.mp3","audio/bubblepop.mp3","audio/burn.mp3","audio/buzz.mp3","audio/call.mp3","audio/cap.mp3","audio/card.mp3","audio/cat.mp3","audio/catch.mp3","audio/cell.mp3","audio/ceremony.mp3","audio/chain.mp3","audio/change.mp3","audio/chess.mp3","audio/chuckle.mp3","audio/cistern.mp3","audio/clacks.mp3","audio/clap.mp3","audio/clatter.mp3","audio/clean.mp3","audio/click.mp3","audio/coach.mp3","audio/coin.mp3","audio/cough.mp3","audio/count1.mp3","audio/count10.mp3","audio/count11.mp3","audio/count2.mp3","audio/count3.mp3","audio/count4.mp3","audio/count5.mp3","audio/count6.mp3","audio/count7.mp3","audio/count8.mp3","audio/count9.mp3","audio/crack.mp3","audio/crash.mp3","audio/creak.mp3","audio/deflate.mp3","audio/ding.mp3","audio/doublebeep.mp3","audio/drain.mp3","audio/drink.mp3","audio/drips.mp3","audio/drop.mp3","audio/dryer.mp3","audio/effort1.mp3","audio/effort2.mp3","audio/effort3.mp3","audio/effort4.mp3","audio/effort5.mp3","audio/entry_0.mp3","audio/entry_1.mp3","audio/entry_10.mp3","audio/entry_11.mp3","audio/entry_12.mp3","audio/entry_13.mp3","audio/entry_14.mp3","audio/entry_15.mp3","audio/entry_2.mp3","audio/entry_3.mp3","audio/entry_4.mp3","audio/entry_5.mp3","audio/entry_6.mp3","audio/entry_7.mp3","audio/entry_8.mp3","audio/entry_9.mp3","audio/exhale.mp3","audio/fail.mp3","audio/fan.mp3","audio/faster.mp3","audio/flop.mp3","audio/flush.mp3","audio/flutter.mp3","audio/fly.mp3","audio/flyby.mp3","audio/foot.mp3","audio/fountain.mp3","audio/freebie.mp3","audio/gasp.mp3","audio/gnat.mp3","audio/grunt.mp3","audio/grunt_b.mp3","audio/guffaw.mp3","audio/gulp.mp3","audio/gurgle.mp3","audio/gust.mp3","audio/hem.mp3","audio/hinge.mp3","audio/hoist.mp3","audio/hold.mp3","audio/jet.mp3","audio/kerplunk.mp3","audio/keys.mp3","audio/kitty.mp3","audio/knock.mp3","audio/latch.mp3","audio/level.mp3","audio/lever.mp3","audio/menu.mp3","audio/messages.mp3","audio/news.mp3","audio/overtime.mp3","audio/page.mp3","audio/paper.mp3","audio/paperwheel.mp3","audio/pats.mp3","audio/pfft.mp3","audio/phone.mp3","audio/pip.mp3","audio/plop.mp3","audio/plunger.mp3","audio/pock.mp3","audio/pop.mp3","audio/popcorn.mp3","audio/print.mp3","audio/puff_b.mp3","audio/puff_c.mp3","audio/punchcard.mp3","audio/purr.mp3","audio/quiet.mp3","audio/rasp.mp3","audio/rattle.mp3","audio/reader.mp3","audio/release.mp3","audio/relief.mp3","audio/report.mp3","audio/ripoff.mp3","audio/ripple.mp3","audio/rise.mp3","audio/rock.mp3","audio/roll.mp3","audio/room_0.mp3","audio/room_1.mp3","audio/room_10.mp3","audio/room_11.mp3","audio/room_12.mp3","audio/room_13.mp3","audio/room_14.mp3","audio/room_15.mp3","audio/room_2.mp3","audio/room_3.mp3","audio/room_4.mp3","audio/room_5.mp3","audio/room_6.mp3","audio/room_7.mp3","audio/room_8.mp3","audio/room_9.mp3","audio/rumble.mp3","audio/run.mp3","audio/scanner.mp3","audio/scroll.mp3","audio/scuff.mp3","audio/seal.mp3","audio/seat.mp3","audio/share.mp3","audio/shoe.mp3","audio/shout.mp3","audio/shy.mp3","audio/sig_0.mp3","audio/sig_1.mp3","audio/sig_11.mp3","audio/sig_12.mp3","audio/sig_13.mp3","audio/sig_14.mp3","audio/sig_15.mp3","audio/sig_2.mp3","audio/sig_3.mp3","audio/sig_3_b.mp3","audio/sig_5.mp3","audio/sig_6.mp3","audio/sig_7.mp3","audio/sig_8.mp3","audio/sig_9.mp3","audio/skim.mp3","audio/slam.mp3","audio/slide.mp3","audio/slip.mp3","audio/slot.mp3","audio/smack.mp3","audio/snack.mp3","audio/sneak.mp3","audio/sole1.mp3","audio/sole2.mp3","audio/spacebar.mp3","audio/splash.mp3","audio/splatter.mp3","audio/spout.mp3","audio/spray.mp3","audio/spring.mp3","audio/sprinter.mp3","audio/spritz.mp3","audio/squash.mp3","audio/squeak.mp3","audio/squeal.mp3","audio/stamp.mp3","audio/stomp.mp3","audio/stool.mp3","audio/strain.mp3","audio/stream.mp3","audio/stretch.mp3","audio/student.mp3","audio/student_alt.mp3","audio/student_b.mp3","audio/suction.mp3","audio/suit.mp3","audio/swarm.mp3","audio/tap.mp3","audio/tear.mp3","audio/tension.mp3","audio/ticker.mp3","audio/ticket.mp3","audio/tinkle.mp3","audio/tip.mp3","audio/tissue.mp3","audio/toot1.mp3","audio/toot2.mp3","audio/toot3.mp3","audio/toot4.mp3","audio/toot5.mp3","audio/tread.mp3","audio/tremor.mp3","audio/trickle.mp3","audio/trump.mp3","audio/unclog.mp3","audio/underwater.mp3","audio/unfurl.mp3","audio/vacuum.mp3","audio/valve.mp3","audio/vent.mp3","audio/vibrate.mp3","audio/water.mp3","audio/wedding.mp3","audio/weight.mp3","audio/wet.mp3","audio/wherepaper.mp3","audio/whisper.mp3","audio/winch.mp3","audio/wrap.mp3","audio/wrapper.mp3","audio/zip.mp3","audio/zipper.mp3","cover.jpg","fonts/OFL.txt","fonts/dun-body.woff2","fonts/dun.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","invite.jpg","roll.svg"]
const prefix='jiudun-trial:'+self.registration.scope+':'
const name=prefix+rev
const local=f=>new URL(f,self.registration.scope).href
const allowed=new Set(paths.map(local))
const home=local('index.html')
const core=paths.filter(p=>!p.startsWith('audio/')&&!p.endsWith('.jpg')&&!p.endsWith('.txt'))
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
  const cache=await caches.open(name)
  await cache.addAll(core.map(p=>new Request(local(p),{cache:'no-cache'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',ev=>{
  const req=ev.request
  if(req.method!=='GET'||req.headers.has('Range'))return
  const url=new URL(req.url)
  if(url.origin!==self.location.origin)return
  if(req.mode==='navigate')url.search=''
  const path=url.href===self.registration.scope?home:url.href
  if(!allowed.has(path))return
  ev.respondWith((async()=>{
    const cache=await caches.open(name)
    const cached=await cache.match(path)
    if(cached)return cached
    const response=await fetch(req)
    if(response.ok&&response.status===200)await cache.put(path,response.clone()).catch(()=>{})
    return response
  })())
})
let pending
self.addEventListener('message',ev=>{
  if(ev.data!=='offline'||!ev.source||!ev.source.url.startsWith(self.registration.scope))return
  ev.waitUntil(pending??=(async()=>{
    const cache=await caches.open(name)
    for(const p of paths.filter(p=>p.endsWith('.mp3')||p.endsWith('.jpg'))){
      const addr=local(p)
      if(!await cache.match(addr))await cache.add(addr)
    }
  })().finally(()=>pending=null))
})

