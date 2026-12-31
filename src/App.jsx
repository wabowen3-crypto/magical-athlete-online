import { useMemo, useState } from 'react'

const racers = [
  {name:'M.O.U.T.H.', color:'#f45d7a', icon:'😁', tagline:'All talk. All teeth.'},
  {name:'Party Animal', color:'#ffbd35', icon:'🦄', tagline:'The life of the starting line.'},
  {name:'Gunk', color:'#9bd16b', icon:'🟢', tagline:'A slippery situation.'},
  {name:'Huge Baby', color:'#e78bc1', icon:'🍼', tagline:'Big feelings. Bigger presence.'},
  {name:'Hypnotist', color:'#8e9be9', icon:'🌀', tagline:'Look into my eyes…'},
  {name:'Stickler', color:'#e66a9b', icon:'📏', tagline:'Rules are rules.'},
  {name:'Scoocher', color:'#c58b58', icon:'🐿️', tagline:'A little scooch goes a long way.'},
  {name:'Inchworm', color:'#a8c4e8', icon:'🐛', tagline:'Small steps. Big dreams.'},
  {name:'Suckerfish', color:'#77c7d9', icon:'🐟', tagline:'Sticking around.'},
  {name:'Flip Flop', color:'#f2a64e', icon:'🦩', tagline:'Never quite going straight.'},
  {name:'Leaptad', color:'#65b9e9', icon:'🐸', tagline:'Born to leap.'},
  {name:'Hare', color:'#d9d0b4', icon:'🐇', tagline:'Fast when it matters.'},
  {name:'Sisyphus', color:'#e5a05c', icon:'🪨', tagline:'The grind never stops.'},
  {name:'Dicemonger', color:'#d96dce', icon:'🎲', tagline:'Always playing the odds.'},
  {name:'Banana', color:'#f0d34c', icon:'🍌', tagline:'A-peeling competition.'},
  {name:'Duelist', color:'#6eb5d8', icon:'⚔️', tagline:'See you at the finish.'},
  {name:'Coach', color:'#e4e2d5', icon:'📣', tagline:'A natural motivator.'},
  {name:'Cheerleader', color:'#b88bd8', icon:'📣', tagline:'Bringing the noise.'},
]
const palette=['#f45d7a','#6bc2a0','#f0c44e','#7da7e8','#b58bdd','#e98b53']
const trackColors=['pink','yellow','green','blue','blue','red','green','yellow','pink','green','blue','yellow','red','pink','green','blue','yellow','pink','green','yellow','blue','red','pink','yellow','green','blue','pink','green','yellow','blue']

function makeTrack(){
  // 30 spaces, clockwise, with numbered checkpoints matching the supplied Mild Mile photo.
  const pts=[]
  for(let i=0;i<8;i++) pts.push({x:8+i*12,y:9,side:'top'})
  for(let i=0;i<7;i++) pts.push({x:92,y:17+i*10,side:'right'})
  for(let i=0;i<8;i++) pts.push({x:92-i*12,y:91,side:'bottom'})
  for(let i=0;i<7;i++) pts.push({x:8,y:83-i*10,side:'left'})
  return pts
}
const points=makeTrack()
function Board({players,active,finished}){
 return <div className="board-wrap"><div className="board">
   <div className="board-art"><div className="flowers">✿ ✿ ✿</div><div className="mile-word">MILD MILE</div><div className="board-sub">SHAW EDITION · FRIENDS ON THE RUN</div><div className="flowers">✿ ✿ ✿</div></div>
   {points.map((p,i)=><div key={i} className={`space ${trackColors[i%trackColors.length]} ${[4,9,14,19,24].includes(i)?'checkpoint':''}`} style={{left:`${p.x}%`,top:`${p.y}%`}}>{[4,9,14,19,24].includes(i)?(i+1):''}</div>)}
   <div className="start-flag">START<br/><small>GO!</small></div>
   {players.map((pl,i)=>{const p=points[Math.min(pl.pos,29)];return <div key={pl.id} className={`token standee ${active===i?'active-token':''}`} style={{left:`${p.x}%`,top:`${p.y}%`,'--standee':pl.color,transform:`translate(${(i%3-1)*13}px,${(Math.floor(i/3)-.5)*12}px)`}} title={`${pl.name}: ${pl.pos+1}`}><span className="standee-face">{pl.racer?.icon||'★'}</span><small>{pl.racer?.name||pl.name}</small></div>})}
   <div className="finish-label">FINISH</div>
  </div><div className="board-legend"><span>30 SPACES</span><span>↻ CLOCKWISE</span><span>FIRST TWO FINISH</span></div></div>
}

export default function App(){
 const [screen,setScreen]=useState('home')
 const [playerCount,setPlayerCount]=useState(3)
 const [names,setNames]=useState(['Avery','Player 2','Player 3','Player 4','Player 5','Player 6'])
 const [draft,setDraft]=useState([])
 const [players,setPlayers]=useState([])
 const [active,setActive]=useState(0)
 const [turn,setTurn]=useState(1)
 const [roll,setRoll]=useState(null)
 const [isRolling,setIsRolling]=useState(false)
 const [isMoving,setIsMoving]=useState(false)
 const [message,setMessage]=useState('Choose your racers and get ready to roll.')
 const [champ,setChamp]=useState(false)
 const [history,setHistory]=useState([])
 const [selected,setSelected]=useState([])
 const room='SHAW26'
 const used=useMemo(()=>new Set(draft.map(x=>x.name)),[draft])
 function startDraft(){setDraft([]);setSelected([]);setScreen('draft')}
 function chooseRacer(r){if(used.has(r.name))return;setDraft(d=>[...d,{...r,owner:d.length%playerCount}]);setMessage(`${r.name} drafted!`)}
 function finishDraft(){if(draft.length<playerCount*2){setMessage(`Draft at least ${playerCount*2} racers first.`);return}const ps=Array.from({length:playerCount},(_,i)=>({id:i,name:names[i].trim()||`Player ${i+1}`,color:palette[i],pos:0,score:0,racer:draft.find(x=>x.owner===i)||racers[i]}));setPlayers(ps);setActive(0);setTurn(1);setRoll(null);setChamp(false);setScreen('race');setMessage(`${ps[0].name}, you're up. Roll the die!`)}
 function rollDie(){if(champ||roll!==null||isRolling||isMoving)return;setIsRolling(true);setMessage(`${players[active].name} is rolling...`);const n=1+Math.floor(Math.random()*6);window.setTimeout(()=>{setRoll(n);setIsRolling(false);setMessage(`${players[active].name} rolled a ${n}. Move your racer!`)},1050)}
 async function move(){if(roll===null||champ||isMoving)return;const movingPlayer=players[active];const start=movingPlayer.pos;const destination=Math.min(29,start+roll);setIsMoving(true);setMessage(`${movingPlayer.name} is moving ${roll} spaces...`);for(let step=start+1;step<=destination;step++){await new Promise(resolve=>window.setTimeout(resolve,170));setPlayers(current=>current.map((p,i)=>i===active?{...p,pos:step}:p))}const next=players.map((p,i)=>i===active?{...p,pos:destination}:p);const winners=next.filter(p=>p.pos>=29).length;setHistory(h=>[...h,`${movingPlayer.name} rolled ${roll} and moved to space ${destination+1}.`]);if(destination>=29&&winners===1){setMessage(`${movingPlayer.name} takes first place! Keep racing for second.`)}else if(winners>=2){setChamp(true);setMessage('The top two have crossed! Race complete.')}else{setMessage(`${movingPlayer.name} moved to space ${destination+1}.`)}setRoll(null);setActive((active+1)%players.length);setTurn(t=>t+1);setIsMoving(false)}
 function reset(){setScreen('home');setPlayers([]);setDraft([]);setHistory([]);setRoll(null);setChamp(false)}
 return <main className="app-shell"><header className="topbar"><a className="brand" href="#home" onClick={e=>{e.preventDefault();reset()}}><span className="brand-mark">SS</span><span>SHAW STUDIOS <small>PRESENTS</small></span></a><div className="top-meta"><span className="live-dot"/> LOCAL PLAYTEST BUILD <b>V0.4</b></div></header>
 {screen==='home'&&<><section className="hero"><div className="hero-text"><div className="eyebrow">✳ THE GROUP CHAT HAS A RACE TRACK</div><h1>MAGICAL<br/><em>ATHLETE.</em></h1><div className="edition-title">SHAW EDITION</div><p>Draft your oddballs. Roll the dice. Talk a little trash. A chaotic tabletop classic, brought to your browser for game night.</p><div className="hero-tags"><span>2–6 PLAYERS</span><span>30-SPACE TRACK</span><span>ANIMATED DICE · V0.4</span></div><button className="primary big" onClick={()=>setScreen('setup')}>SET UP A RACE <b>↗</b></button></div><div className="hero-visual"><div className="burst">✳</div><div className="mini-board"><div className="mini-track"><span>START</span><b>MILD<br/>MILE</b><span>FINISH</span></div><div className="mini-racer r1">🦄</div><div className="mini-racer r2">🐟</div><div className="mini-racer r3">🍌</div></div><div className="scribble">WHO'S<br/>GONNA<br/>WIN?</div><div className="hero-sticker">NO<br/>SERIOUS<br/>BUSINESS</div></div></section><section className="how-strip"><div><b>01</b><strong>DRAFT YOUR CREW</strong><span>Pick your racers</span></div><div><b>02</b><strong>ROLL & MOVE</strong><span>Take the lead</span></div><div><b>03</b><strong>CLAIM THE GLORY</strong><span>First two finish</span></div></section><footer><span>SHAW STUDIOS ✳</span><span>MADE FOR THE GROUP CHAT.</span><span>PROTOTYPE 0.4</span></footer></>}
 {screen==='setup'&&<section className="stage"><div className="stage-head"><div><div className="eyebrow">01 / BEFORE THE MAYHEM</div><h2>Who's at the table?</h2><p>Set up a local pass-and-play race. Everyone takes turns on this device.</p></div><span className="step-pill">GAME SETUP</span></div><div className="setup-card"><label className="field-label">NUMBER OF PLAYERS</label><div className="count-picks">{[2,3,4,5,6].map(n=><button key={n} className={playerCount===n?'count selected':'count'} onClick={()=>setPlayerCount(n)}>{n}</button>)}</div><div className="name-grid">{Array.from({length:playerCount},(_,i)=><label key={i} className="name-field"><span>PLAYER {i+1}</span><input value={names[i]} onChange={e=>setNames(a=>a.map((v,j)=>j===i?e.target.value:v))} maxLength={18}/></label>)}</div><div className="setup-actions"><button className="text-button" onClick={()=>setScreen('home')}>← BACK</button><button className="primary" onClick={startDraft}>GO TO THE DRAFT ↗</button></div></div><p className="fineprint">Prototype note: online rooms and remote player syncing are not connected yet. This build is local pass-and-play.</p></section>}
 {screen==='draft'&&<section className="stage"><div className="stage-head"><div><div className="eyebrow">02 / BUILD YOUR ROSTER</div><h2>Draft the weirdos.</h2><p>Take turns selecting racers. Choose at least two per player to start this prototype race.</p></div><span className="step-pill">{draft.length} / {playerCount*2} PICKS</span></div><div className="draft-layout"><div className="roster-grid">{racers.map(r=><button key={r.name} disabled={used.has(r.name)} className={`racer-card ${used.has(r.name)?'taken':''}`} onClick={()=>chooseRacer(r)} style={{'--racer':r.color}}><span className="racer-emoji">{r.icon}</span><b>{r.name}</b><small>{used.has(r.name)?'DRAFTED':r.tagline}</small></button>)}</div><aside className="draft-side"><div className="draft-progress"><span>YOUR DRAFT</span><strong>{draft.length}<small> / {playerCount*2}</small></strong><div className="progress-track"><i style={{width:`${Math.min(100,draft.length/(playerCount*2)*100)}%`}}/></div></div><div className="draft-list">{draft.map((r,i)=><div key={r.name}><span>{i+1}</span><b>{r.name}</b><small>{names[r.owner]||`Player ${r.owner+1}`}</small></div>)}</div><p className="fineprint">Draft order rotates between players. Picks rotate between players for this quick prototype test.</p><button className="primary full" disabled={draft.length<playerCount*2} onClick={finishDraft}>START THE RACE ↗</button><button className="text-button full" onClick={()=>setScreen('setup')}>← CHANGE PLAYERS</button></aside></div><p className="status-line">{message}</p></section>}
 {screen==='race'&&<section className="stage race-stage"><div className="stage-head"><div><div className="eyebrow">03 / MILD MILE CHAMPIONSHIP</div><h2>Let the chaos begin.</h2><p>Race prototype · local pass-and-play · turn {turn}</p></div><span className="step-pill">RACE 01</span></div><Board players={players} active={active}/><div className="race-controls"><div className="turn-card"><span className="field-label">CURRENT RACER</span><div className="current-racer"><span className="current-icon" style={{background:players[active]?.color}}>{players[active]?.racer?.icon||'★'}</span><div><b>{players[active]?.name}</b><small>{players[active]?.racer?.name}</small></div></div><div className="dice-row"><div className={`dice-cube ${isRolling?'dice-tumble':''} ${roll!==null?'dice-landed':''}`} aria-label={roll===null?'Die ready':`Rolled ${roll}`}><span>{isRolling?'⚄':roll===null?'⚀':['','⚀','⚁','⚂','⚃','⚄','⚅'][roll]}</span></div><div className="roll-result">{isRolling?'ROLLING...':roll===null?'READY TO ROLL':`ROLLED ${roll}`}</div></div><div className="button-row"><button className="primary" onClick={rollDie} disabled={roll!==null||champ||isRolling||isMoving}>{isRolling?'ROLLING...':'ROLL DIE 🎲'}</button><button className="secondary" onClick={move} disabled={roll===null||champ||isMoving}>{isMoving?'MOVING...':'MOVE RACER ↗'}</button></div><p className="fineprint">A roll moves your piece forward. The race ends when two racers reach the finish.</p></div><div className="standings"><div className="field-label">RACE STANDINGS</div>{[...players].sort((a,b)=>b.pos-a.pos).map((p,i)=><div className="standing" key={p.id}><span className="rank">{i+1}</span><span className="standing-dot" style={{background:p.color}}/><b>{p.name}</b><small>{p.racer?.name||'RACER'} · SPACE {p.pos+1}</small></div>)}{champ&&<div className="winner-box">🏆 THE TOP TWO HAVE FINISHED!</div>}<button className="text-button full" onClick={reset}>END PLAYTEST</button></div></div><div className="log"><b>RACE LOG</b>{history.slice(-5).reverse().map((h,i)=><p key={i}>{h}</p>)}</div></section>}
 </main>
}
