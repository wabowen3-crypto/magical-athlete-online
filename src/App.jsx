import { useMemo, useState } from 'react'
import { applyTurn, initialRace, WILD } from './engine.js'

const racers = [
['Alchemist','🧙','#8abf65','Transmute ‘N’ Scoot','When I roll a 1 or 2 for my main move, I can move 4 instead.','alchemist'],
['Baba Yaga','🦵','#e5c44a','Leg It','Trip any racer that stops on my space, or when I stop on theirs.','babayaga'],
['Banana','🍌','#f2d34b','The Slip','I trip any racer that passes me.','banana'],
['Blimp','🎈','#8eb8df','Blow It','When I start my turn before the second corner of the track, I get +3 to my main move. On or after that corner, I get -1.','blimp'],
['Centaur','🐎','#d77753','Hoofwhack','When I pass a racer, they move -2.','centaur'],
['Cheerleader','📣','#a67bc7','Rah Rah','Before my main move, I can make the racer(s) in last place move 2. If I do, I move 1.','cheerleader'],
['Coach','📢','#91b66a','Good Hustle','Everyone on my space gets +1 to their main move, including me.','coach'],
['Copycat','🐈','#73a7d9','Copy That','I have the power of the racer currently in the lead. If there’s a tie, I pick.','copycat'],
['Dicemonger','🎲','#c17a9a','Dicey Deals','Anyone can reroll their main move once per turn. When another racer does it, I move 1.','dicemonger'],
['Duelist','⚔️','#80a7d4','Duel!','Whenever a racer shares my space, I can shout DUEL! We roll our dice and whoever rolls highest moves 2. I win ties.','duelist'],
['Egg','🥚','#e9a75d','Scramble','Before my race, draw 3 new racers from the deck and pick one. I have its powers.','egg'],
['Flip Flop','🩴','#bd8bd2','Flop Flip','I can skip rolling for my main move and swap spaces with another racer instead.','flipflop'],
['Genius','🧠','#df75aa','Think Good','I can predict what number I’ll roll for my main move. If I’m right, I take another turn after this one.','genius'],
['Gunk','🟢','#8ebd69','Goop ’Em','Other racers get -1 to their main move.','gunk'],
['Hare','🐇','#80b7d7','Hubris','I get +2 to my main move. When I start my turn alone in the lead, I skip my main move.','hare'],
['Heckler','😈','#d46a9b','Schadenfreude','When a racer ends their turn within 1 space of where they started, I move 2.','heckler'],
['Huge Baby','🍼','#d98fbd','Really Huge','No one can ever be on my space, besides the Start. Whenever that would happen, put the racer on the space behind me instead.','hugebaby'],
['Hypnotist','🌀','#8999d0','Hssssst','Before my main move, I can warp a racer to my space.','hypnotist'],
['Inchworm','🐛','#8dc6a1','Wriggle','When another racer rolls a 1 for their main move, they skip that move and I move 1.','inchworm'],
['Lackey','🧟','#b98c69','Very Good Sire','When another racer rolls a 6 for their main move, I move 2 before they move.','lackey'],
['Leaptod','🐸','#75b6d9','Jumpfrog','While moving, I skip spaces with other racers on them.','leaptad'],
['Legs','🦵','#c0a4d5','Jog','I can skip rolling for my main move and move 5 instead.','legs'],
['Lovable Loser','🐌','#b5a0cf','D’Aww','Before my main move, I get 1 point chip if I’m alone in last place.','lovableloser'],
['Magician','🎩','#a78bd3','Poof','I can reroll my main move up to two times.','magician'],
['Mastermind','🦊','#9aaf6a','Know-It-All','At the start of my first turn, I predict which racer will win. If I’m right, the race ends immediately and I finish 2nd.','mastermind'],
['M.O.U.T.H.','👄','#d65d68','Chomp','When I stop on a space with exactly one other racer, they’re eliminated from the race.','mouth'],
['Party Animal','🎉','#e9c34c','Animal Magnetism','Before my main move, all racers move 1 space towards me. Each other racer on my space gives me +1 to my main move.','partyanimal'],
['Rocket Scientist','🚀','#e88754','Kablooey','I can double my main move roll. When I do, I trip.','rocketscientist'],
['Romantic','💘','#df8ba7','Ah, Love!','When anyone stops on a space with exactly one other racer, I move 2.','romantic'],
['Scoocher','🐕','#b98a67','Scooch Scooch','When another racer’s power happens, I move 1.','scoocher'],
['Sisyphus','🪨','#a7b5bd','Keep Rollin’','Before my race, I take 4 point chips. When I roll a 6 for my main move, instead of moving, I warp to the Start and lose 1 point chip.','sisyphus'],
['Skipper','⛵','#e9a45b','Salty Dog','When anyone rolls a 1 for their main move, I go next in turn order.','skipper'],
['Stickler','📏','#d9a2b5','Actually…','Other racers can only cross the finish line by moving the exact number of spaces they need. If they overshoot, they don’t move.','stickler'],
['Suckerfish','🐟','#75b9ce','Sucker!','When a racer on my space moves, I can move to their new space.','suckerfish'],
['Third Wheel','🛞','#e2b45c','Roll Through','Before my main move, I can warp to any space with exactly 2 racers on it.','thirdwheel'],
['Twin','👯','#d9c45a','Double Dip','Before my race, I can pick a racer who won a previous race and race with their powers.','twin'],
].map(([name,icon,color,tagline,ability,abilityId])=>({name,icon,color,tagline,ability,abilityId}))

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
function portrait(r){return `${import.meta.env.BASE_URL}characters/${r?.abilityId||'alchemist'}.webp`}
function Board({players,active,wild=false}){
 return <div className="board-wrap"><div className="board">
   <div className="board-art"><div className="flowers">✿ ✿ ✿</div><div className="mile-word">{wild?'WILD WILDS':'MILD MILE'}</div><div className="board-sub">SHAW EDITION · FRIENDS ON THE RUN</div><div className="flowers">✿ ✿ ✿</div></div>
   {points.map((p,i)=><div key={i} className={`space ${trackColors[i%trackColors.length]} ${[4,9,14,19,24].includes(i)?'checkpoint':''}`} style={{left:`${p.x}%`,top:`${p.y}%`}}>{wild&&WILD[i]?(WILD[i].type==='star'?'★':WILD[i].type==='trip'?'⚡':'➜'):[4,9,14,19,24].includes(i)?(i+1):''}</div>)}
   <div className="start-flag">START<br/><small>GO!</small></div>
   {players.filter(pl=>!pl.eliminated).map((pl,i)=>{const p=points[Math.min(pl.pos,29)];return <div key={pl.id} className={`token standee ${active===i?'active-token':''}`} style={{left:`${p.x}%`,top:`${p.y}%`,'--standee':pl.color,transform:`translate(${(i%3-1)*13}px,${(Math.floor(i/3)-.5)*12}px)`}} title={`${pl.name}: ${pl.pos+1}`}><img className="standee-art" src={portrait(pl.racer)} alt={pl.racer?.name||pl.name}/><small>{pl.racer?.name||pl.name}</small></div>})}
   <div className="finish-label" style={{left:'2%',top:'16%',right:'auto',bottom:'auto'}}>FINISH · 30</div>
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
 const [raceIndex,setRaceIndex]=useState(0)
 const [raceResults,setRaceResults]=useState([])
 const [roll,setRoll]=useState(null)
 const [isRolling,setIsRolling]=useState(false)
 const [isMoving,setIsMoving]=useState(false)
 const [message,setMessage]=useState('Choose your racers and get ready to roll.')
 const [champ,setChamp]=useState(false)
 const [history,setHistory]=useState([])
 const [selected,setSelected]=useState([])
 const [abilityNote,setAbilityNote]=useState('')
 const [skipTurns,setSkipTurns]=useState({})
 const [abilityUsed,setAbilityUsed]=useState({})
 const [pendingGuess,setPendingGuess]=useState(null)
 const room='SHAW26'
 const used=useMemo(()=>new Set(draft.map(x=>x.name)),[draft])
 function draftOwner(index){
  const round=Math.floor(index/playerCount), offset=index%playerCount;
  const first=(round%2===0)?0:playerCount-1;
  return round%2===0?offset:playerCount-1-offset;
 }
 function startDraft(){setDraft([]);setSelected([]);setRaceIndex(0);setRaceResults([]);setScreen('draft');setMessage('Snake draft: choose four racers each. Picks reverse direction every round.')}
 function chooseRacer(r){if(used.has(r.name))return;const owner=draftOwner(draft.length);setDraft(d=>[...d,{...r,owner}]);setMessage(`${names[owner]||`Player ${owner+1}`} drafted ${r.name}.`)}
 function finishDraft(){const required=playerCount*4;if(draft.length<required){setMessage(`Draft ${required-draft.length} more racers before starting.`);return}const ps=Array.from({length:playerCount},(_,i)=>{const roster=draft.filter(x=>x.owner===i);return {id:i,name:names[i].trim()||`Player ${i+1}`,color:palette[i],pos:0,score:0,roster,racer:roster[0],rosterIndex:0}});setPlayers(initialRace(ps));setActive(0);setTurn(1);setRoll(null);setChamp(false);setScreen('race');setMessage(`${ps[0].name}, you're up. Race 1 of 4 — roll the die!`)}
 function nextRace(){if(raceIndex>=3){setScreen('results');return}const nextIndex=raceIndex+1;const ps=initialRace(players.map(p=>({...p,racer:p.roster[nextIndex],rosterIndex:nextIndex})),nextIndex,raceResults);setPlayers(ps);setRaceIndex(nextIndex);setActive(0);setTurn(1);setRoll(null);setChamp(false);setMessage(`Race ${nextIndex+1} of 4. ${ps[0].name}, you're up.`)}
 function nextActive(ps,current,priority=null){if(priority!==null&&ps[priority]&&!ps[priority].finished&&!ps[priority].eliminated)return priority;for(let offset=1;offset<=ps.length;offset++){const idx=(current+offset)%ps.length;if(!ps[idx].finished&&!ps[idx].eliminated)return idx}return current}
 function rollDie(){if(champ||roll!==null||isRolling||isMoving)return;let guess=null;if(players[active]?.racer?.abilityId==='genius'){const g=window.prompt('Genius: predict your roll BEFORE rolling (1–6).','3');if(g!==null)guess=Number(g)}setPendingGuess(guess);setIsRolling(true);const n=1+Math.floor(Math.random()*6);window.setTimeout(()=>{setRoll(n);setIsRolling(false);setMessage(`${players[active].name} rolled ${n}. Choose any optional powers, then move.`)},450)}
 function chooseOptions(p,n){const id=p.racer?.abilityId;const o={wild:raceIndex%2===1};const ask=(msg)=>window.confirm(msg);const chooseTarget=(msg)=>{const valid=players.filter(x=>x.id!==p.id&&!x.eliminated&&!x.finished);if(!valid.length)return;const entry=window.prompt(`${msg}\n${valid.map(x=>`${x.id}: ${x.name} (${x.racer?.name})`).join('\n')}`,String(valid[0].id));if(entry===null)return;o.targetId=Number(entry)};
 if(id==='alchemist'&&n<=2)o.alchemist=ask('Alchemist: replace your roll with 4?');
 if(id==='rocketscientist')o.double=ask('Rocket Scientist: double your roll and trip?');
 if(id==='legs')o.legs=ask('Legs: move exactly 5 instead of rolling?');
 if(id==='flipflop'){o.swap=ask('Flip Flop: swap spaces instead of moving?');if(o.swap)chooseTarget('Swap with which racer?')}
 if(id==='hypnotist'){o.hypnotist=ask('Hypnotist: warp another racer to your space before moving?');if(o.hypnotist)chooseTarget('Warp which racer?')}
 if(id==='thirdwheel')o.thirdwheel=ask('Third Wheel: warp to a space occupied by exactly two racers?');
 if(id==='cheerleader')o.cheerleader=ask('Cheerleader: move racers in last place by 2 and yourself by 1?');
 if(id==='genius'&&pendingGuess!==null)o.guess=pendingGuess
 if(id==='magician'){let x=n;for(let i=0;i<2;i++){if(!ask(`Magician: current roll ${x}. Reroll? (${2-i} remaining)`))break;x=1+Math.floor(Math.random()*6)}o.reroll=x}
 if(id==='dicemonger'&&ask('Dicemonger: reroll your main move?'))o.reroll=1+Math.floor(Math.random()*6);
 if(id==='mastermind'&&p.mastermindPick===null)chooseTarget('Mastermind: predict the winner');
 if(id==='mastermind'&&o.targetId!==undefined)o.predictWinner=o.targetId;
 if(id==='copycat'){const lead=Math.max(...players.filter(x=>!x.eliminated&&!x.finished).map(x=>x.pos));const leaders=players.filter(x=>x.id!==p.id&&x.pos===lead);if(leaders.length>1){chooseTarget('Copycat: choose a racer tied for the lead');o.copyId=o.targetId}}
 if(id==='egg'&&!p.eggPower){const eligible=racers.filter(r=>!players.some(x=>x.racer?.name===r.name));const choices=[...eligible].sort(()=>Math.random()-.5).slice(0,3);const entry=window.prompt(`Egg: choose a power for this race\n${choices.map((r,i)=>`${i+1}. ${r.name}: ${r.ability}`).join('\n')}`,'1');o.eggPower=choices[Math.max(0,Math.min(2,Number(entry||1)-1))]?.abilityId}
 return o}
 async function move(){if(roll===null||champ||isMoving)return;setIsMoving(true);const mover=players[active];const opts=chooseOptions(mover,roll);const result=applyTurn(players, mover.id,roll,opts);let next=result.players;
 const finishers=next.filter(p=>p.finished).sort((a,b)=>a.finishRank-b.finishRank);
 const still=next.filter(p=>!p.finished&&!p.eliminated);
 const done=finishers.length>=2||still.length===0;
 if(done){const winners=finishers.slice(0,2);const scores=next.map(p=>({...p,score:(p.score||0)+(p.points||0)+(winners[0]?.id===p.id?3:winners[1]?.id===p.id?1:0)}));next=scores;setRaceResults(rr=>[...rr,{race:raceIndex+1,order:winners.map(p=>p.id),winnerPower:winners[0]?.racer?.abilityId}]);setChamp(true);setMessage(`Race ${raceIndex+1} complete! ${winners.map(x=>x.name).join(' and ')} ${winners.length===1?'finishes':'finish'} on the podium.`)}else{setMessage(result.logs.at(-1)||`${mover.name} completed the move.`)}
 setPlayers(next);setHistory(h=>[...h,...result.logs]);setAbilityNote(result.logs.join(' • '));setRoll(null);setPendingGuess(null);
 if(!done){let priority=null;if(roll===1){const skipper=next.findIndex(p=>p.racer?.abilityId==='skipper'&&!p.eliminated&&!p.finished);if(skipper>=0)priority=skipper}setActive(result.extraTurn?active:nextActive(next,active,priority));setTurn(t=>t+1)}setIsMoving(false);
 }
 function reset(){setScreen('home');setPlayers([]);setDraft([]);setHistory([]);setRoll(null);setChamp(false);setRaceIndex(0);setRaceResults([])}
 return <main className="app-shell"><header className="topbar"><a className="brand" href="#home" onClick={e=>{e.preventDefault();reset()}}><span className="brand-mark">SS</span><span>SHAW STUDIOS <small>PRESENTS</small></span></a><div className="top-meta"><span className="live-dot"/> LOCAL ABILITY ENGINE <b>V1.0</b></div></header>
 {screen==='home'&&<><section className="hero"><div className="hero-text"><div className="eyebrow">✳ THE GROUP CHAT HAS A RACE TRACK</div><h1>MAGICAL<br/><em>ATHLETE.</em></h1><div className="edition-title">SHAW EDITION</div><p>Draft your oddballs. Roll the dice. Talk a little trash. A chaotic tabletop classic, brought to your browser for game night.</p><div className="hero-tags"><span>2–6 PLAYERS</span><span>30-SPACE TRACK</span><span>36 RACERS · V1.0</span></div><button className="primary big" onClick={()=>setScreen('setup')}>SET UP A RACE <b>↗</b></button></div><div className="hero-visual"><div className="burst">✳</div><div className="mini-board"><div className="mini-track"><span>START</span><b>MILD<br/>MILE</b><span>FINISH</span></div><div className="mini-racer r1">🦄</div><div className="mini-racer r2">🐟</div><div className="mini-racer r3">🍌</div></div><div className="scribble">WHO'S<br/>GONNA<br/>WIN?</div><div className="hero-sticker">NO<br/>SERIOUS<br/>BUSINESS</div></div></section><section className="how-strip"><div><b>01</b><strong>DRAFT YOUR CREW</strong><span>Pick your racers</span></div><div><b>02</b><strong>ROLL & MOVE</strong><span>Take the lead</span></div><div><b>03</b><strong>CLAIM THE GLORY</strong><span>First two finish</span></div></section><footer><span>SHAW STUDIOS ✳</span><span>MADE FOR THE GROUP CHAT.</span><span>SHAW EDITION · 1.0</span></footer></>}
 {screen==='setup'&&<section className="stage"><div className="stage-head"><div><div className="eyebrow">01 / BEFORE THE MAYHEM</div><h2>Who's at the table?</h2><p>Set up a local pass-and-play race. Everyone takes turns on this device.</p></div><span className="step-pill">GAME SETUP</span></div><div className="setup-card"><label className="field-label">NUMBER OF PLAYERS</label><div className="count-picks">{[2,3,4,5,6].map(n=><button key={n} className={playerCount===n?'count selected':'count'} onClick={()=>setPlayerCount(n)}>{n}</button>)}</div><div className="name-grid">{Array.from({length:playerCount},(_,i)=><label key={i} className="name-field"><span>PLAYER {i+1}</span><input value={names[i]} onChange={e=>setNames(a=>a.map((v,j)=>j===i?e.target.value:v))} maxLength={18}/></label>)}</div><div className="setup-actions"><button className="text-button" onClick={()=>setScreen('home')}>← BACK</button><button className="primary" onClick={startDraft}>GO TO THE DRAFT ↗</button></div></div><p className="fineprint">Prototype note: online rooms and remote player syncing are not connected yet. This build is local pass-and-play.</p></section>}
 {screen==='draft'&&<section className="stage"><div className="stage-head"><div><div className="eyebrow">02 / BUILD YOUR ROSTER</div><h2>Draft the weirdos.</h2><p>Take turns selecting racers. Each player drafts four racers in a snake draft. Your four picks are used one per race.</p></div><span className="step-pill">{draft.length} / {playerCount*4} PICKS</span></div><div className="draft-layout"><div className="roster-grid">{racers.map(r=><button key={r.name} disabled={used.has(r.name)} className={`racer-card ${used.has(r.name)?'taken':''}`} onClick={()=>chooseRacer(r)} style={{'--racer':r.color}}><span className="racer-art-wrap"><img className="racer-art" src={portrait(r)} alt={r.name}/></span><span className="racer-card-copy"><b>{r.name}</b><strong>{r.tagline}</strong><small>{used.has(r.name)?'DRAFTED':r.ability}</small></span></button>)}</div><aside className="draft-side"><div className="draft-progress"><span>YOUR DRAFT</span><strong>{draft.length}<small> / {playerCount*4}</small></strong><div className="progress-track"><i style={{width:`${Math.min(100,draft.length/(playerCount*4)*100)}%`}}/></div></div><div className="draft-list">{draft.map((r,i)=><div key={r.name}><span>{i+1}</span><b>{r.name}</b><small>{names[r.owner]||`Player ${r.owner+1}`}</small></div>)}</div><p className="fineprint">Pick order reverses after each round. Each racer can only be drafted once; four racers per player are required.</p><button className="primary full" disabled={draft.length<playerCount*4} onClick={finishDraft}>START THE RACE ↗</button><button className="text-button full" onClick={()=>setScreen('setup')}>← CHANGE PLAYERS</button></aside></div><p className="status-line">{message}</p></section>}
 {screen==='race'&&<section className="stage race-stage"><div className="stage-head"><div><div className="eyebrow">03 / FOUR-RACE CHAMPIONSHIP</div><h2>Let the chaos begin.</h2><p>{raceIndex%2===0?'Mild Mile':'Wild Wilds'} · local pass-and-play · turn {turn}</p></div><span className="step-pill">RACE 0{raceIndex+1} / 04</span></div><Board players={players} active={active} wild={raceIndex%2===1}/><div className="race-controls"><div className="turn-card"><span className="field-label">CURRENT RACER</span><div className="current-racer"><span className="current-icon" style={{background:players[active]?.color}}><img src={portrait(players[active]?.racer)} alt=""/></span><div><b>{players[active]?.name}</b><small>{players[active]?.racer?.name} · {players[active]?.racer?.tagline}</small></div></div><div className="dice-row"><div className={`dice-cube ${isRolling?'dice-tumble':''} ${roll!==null?'dice-landed':''}`} aria-label={roll===null?'Die ready':`Rolled ${roll}`}><span>{isRolling?'⚄':roll===null?'⚀':['','⚀','⚁','⚂','⚃','⚄','⚅'][roll]}</span></div><div className="roll-result">{isRolling?'ROLLING...':roll===null?'READY TO ROLL':`ROLLED ${roll}`}</div></div><div className="button-row"><button className="primary" onClick={rollDie} disabled={roll!==null||champ||isRolling||isMoving}>{isRolling?'ROLLING...':'ROLL DIE 🎲'}</button><button className="secondary" onClick={move} disabled={roll===null||champ||isMoving}>{isMoving?'MOVING...':'MOVE RACER ↗'}</button></div><p className="fineprint">ABILITY: {players[active]?.racer?.ability}</p><p className="fineprint">Tripped racers skip their next main move. Wild Wilds symbols and scoring are provisional. Online rooms are not connected.</p></div><div className="standings"><div className="field-label">RACE STANDINGS</div>{[...players].sort((a,b)=>b.pos-a.pos).map((p,i)=><div className="standing" key={p.id}><span className="rank">{i+1}</span><span className="standing-dot" style={{background:p.color}}/><b>{p.name}</b><small>{p.racer?.name||'RACER'} · SPACE {p.pos+1}</small></div>)}{champ&&<><div className="winner-box">🏁 RACE {raceIndex+1} COMPLETE</div><button className="primary full" onClick={nextRace}>{raceIndex===3?'VIEW GAME RESULTS':'START RACE '+(raceIndex+2)+' ↗'}</button></>}<button className="text-button full" onClick={reset}>END PLAYTEST</button></div></div><div className="log"><b>RACE LOG</b><p>{abilityNote}</p>{history.slice(-5).reverse().map((h,i)=><p key={i}>{h}</p>)}</div></section>}
 {screen==='results'&&<section className="stage"><div className="eyebrow">04 / FINAL STANDINGS</div><h2>Four races down.</h2><p>All four drafted racers have now been used. Championship points shown below are provisional (3 for first, 1 for second, plus collected chips), pending verification of official trophy/rosette values.</p><div className="standings">{players.map(p=><div className="standing" key={p.id}><span className="standing-dot" style={{background:p.color}}/><b>{p.name}</b><small>{p.score||0} provisional points · {p.roster.map(r=>r.name).join(' · ')}</small></div>)}</div><button className="primary" onClick={reset}>BACK TO HOME</button></section>}
 </main>
}
