export const FINISH=29;
export const WILD={3:{type:'star'},7:{type:'trip'},11:{type:'arrow',delta:3},15:{type:'star'},19:{type:'arrow',delta:-3},23:{type:'trip'},26:{type:'star'}};
export function die(){return Math.floor(Math.random()*6)+1}
export function alive(p){return !p.eliminated&&!p.finished}
export function power(p){return p.powerOverride||p.racer?.abilityId}
export function initialRace(players,round=0,prior=[]){return players.map(p=>({...p,pos:0,finished:false,eliminated:false,skipNext:false,points:0,finishRank:null,usedPower:false,guessed:false,eggPower:null,mastermindPick:null,bonusTurn:false,round, powerOverride: p.racer?.abilityId==='twin'?prior.find(x=>x.winnerPower)?.winnerPower:null}));}
export function applyTurn(input, actorId, rawRoll, options={}){
 const ps=input.map(p=>({...p}));const logs=[];const actor=ps.find(p=>p.id===actorId);if(!actor||!alive(actor))return {players:ps,logs:['Racer cannot take a turn.'],extraTurn:false};
 const say=s=>logs.push(s);const rand=options.die||die;const wants=(key,def=true)=>options[key]===undefined?def:!!options[key];const pwr=p=>power(p);const others=()=>ps.filter(p=>p.id!==actor.id&&alive(p));
 let activePower=pwr(actor);const original=actor.pos;
 const notify=(owner)=>{if(owner?.id===undefined)return;for(const s of ps.filter(x=>alive(x)&&pwr(x)==='scoocher'&&x.id!==owner.id))shift(s,1,'Scoocher reacts',false)};
 function shift(p,amount,why,trigger=true){if(!alive(p))return;const old=p.pos;const newPos=Math.max(0,Math.min(FINISH,p.pos+amount));if(old===newPos)return;p.pos=newPos;say(`${p.name}: ${why} (${old+1} → ${p.pos+1}).`);if(trigger)notify(p);if(p.pos>=FINISH){p.finished=true;p.finishRank=1+ps.filter(x=>x.finished&&x.id!==p.id).length;say(`${p.name} crosses the finish line!`)} }
 function warp(p,dest,why){if(!alive(p))return;p.pos=Math.max(0,Math.min(FINISH,dest));say(`${p.name}: ${why} → space ${p.pos+1}.`);if(p.pos>=FINISH){p.finished=true;p.finishRank=1+ps.filter(x=>x.finished&&x.id!==p.id).length}}
 function trip(p,why){if(alive(p)){p.skipNext=true;say(`${p.name} trips (${why}); skips next main move.`)}}
 function arrivals(mover,from,to){if(from===to)return;for(const b of ps.filter(x=>alive(x)&&x.id!==mover.id)){
   if(pwr(b)==='banana'&&from<b.pos&&to>b.pos)trip(mover,'passed Banana');
   if(pwr(b)==='centaur'&&from<b.pos&&to>b.pos)shift(mover,-2,'Centaur hoofwhack');
   if(pwr(b)==='suckerfish'&&from===b.pos&&wants('suckerfish'))warp(b,to,'Suckerfish follows');
 }
 for(const b of ps.filter(x=>alive(x)&&x.id!==mover.id&&x.pos===mover.pos)){
   if(pwr(b)==='babayaga')trip(mover,'Baba Yaga');
   if(pwr(mover)==='babayaga')trip(b,'Baba Yaga');
   if(pwr(b)==='duelist'&&wants('duel')){const a=rand(),d=rand();if(d>=a)shift(b,2,'Duelist wins duel');else shift(mover,2,'Duelist loses duel');say(`Duel: ${a} vs ${d}.`)}
 }
 if(mover.finished){for(const m of ps.filter(x=>alive(x)&&pwr(x)==='mastermind'&&x.mastermindPick===mover.id)){m.finished=true;m.finishRank=2;say(`${m.name} predicted the winner and finishes second!`)}}
 if(pwr(mover)==='mouth'){const at=ps.filter(x=>alive(x)&&x.id!==mover.id&&x.pos===mover.pos);if(at.length===1){at[0].eliminated=true;say(`${at[0].name} eliminated by M.O.U.T.H.`)}}
 if(pwr(mover)==='romantic'||ps.some(x=>alive(x)&&pwr(x)==='romantic')){
  const at=ps.filter(x=>alive(x)&&x.pos===mover.pos);if(at.length===2)for(const r of ps.filter(x=>alive(x)&&pwr(x)==='romantic'))shift(r,2,'Romantic celebrates');
 }
 for(const b of ps.filter(x=>alive(x)&&pwr(x)==='hugebaby')){if(b.id!==mover.id&&mover.pos===b.pos&&mover.pos!==0)warp(mover,Math.max(0,b.pos-1),'Huge Baby blocks space');if(b.id===mover.id)for(const c of ps.filter(x=>alive(x)&&x.id!==b.id&&x.pos===b.pos&&b.pos!==0))warp(c,b.pos-1,'Huge Baby blocks space')}
 }
 if(actor.skipNext){actor.skipNext=false;say(`${actor.name} skips this main move after tripping.`);return {players:ps,logs,extraTurn:false}}
 if(activePower==='copycat'){const lead=Math.max(...ps.filter(alive).map(p=>p.pos));const leaders=ps.filter(p=>alive(p)&&p.id!==actor.id&&p.pos===lead);if(leaders.length){const chosen=leaders.find(p=>p.id===options.copyId)||leaders[0];activePower=pwr(chosen);say(`Copycat copies ${chosen.racer?.name||chosen.name}.`)}}
 if(activePower==='egg'){if(options.eggPower&&!actor.eggPower)actor.eggPower=options.eggPower;if(actor.eggPower)activePower=actor.eggPower}
 if(activePower==='twin'&&actor.powerOverride)activePower=actor.powerOverride;
 if(activePower==='mastermind'&&actor.mastermindPick===null&&options.predictWinner!==undefined){actor.mastermindPick=options.predictWinner;say(`${actor.name} predicts a winner.`)}
 if(activePower==='hypnotist'&&wants('hypnotist',false)){const t=others().find(x=>x.id===options.targetId)||others()[0];if(t){warp(t,actor.pos,'Hypnotist');arrivals(t,t.pos,t.pos)}}
 if(activePower==='thirdwheel'&&wants('thirdwheel',false)){const spots=new Map();for(const p of others())spots.set(p.pos,(spots.get(p.pos)||0)+1);const s=[...spots].find(([_,n])=>n===2);if(s)warp(actor,s[0],'Third Wheel')}
 if(activePower==='party animal'||activePower==='partyanimal'){for(const b of others())shift(b,Math.sign(actor.pos-b.pos),'Party Animal magnetism')}
 if(activePower==='cheerleader'&&wants('cheerleader')){const last=Math.min(...ps.filter(alive).map(p=>p.pos));for(const p of ps.filter(p=>alive(p)&&p.pos===last))shift(p,2,'Cheerleader cheers');shift(actor,1,'Cheerleader bonus')}
 if(activePower==='lovableloser'){const last=Math.min(...ps.filter(alive).map(p=>p.pos));if(actor.pos===last&&ps.filter(p=>alive(p)&&p.pos===last).length===1){actor.points=(actor.points||0)+1;say('Lovable Loser collects a point chip.')}}
 if(activePower==='flipflop'&&wants('swap',false)){const target=others().find(p=>p.id===options.targetId)||others()[0];if(target){const old=actor.pos;warp(actor,target.pos,'Flip Flop swaps');warp(target,old,'Flip Flop swaps');arrivals(actor,old,actor.pos);return {players:ps,logs,extraTurn:false}}}
 if(activePower==='legs'&&wants('legs',false))rawRoll=5;
 if(activePower==='magician'&&options.reroll!==undefined)rawRoll=options.reroll;
 if(activePower==='dicemonger'&&options.reroll!==undefined){rawRoll=options.reroll;for(const d of ps.filter(x=>alive(x)&&pwr(x)==='dicemonger'&&x.id!==actor.id))shift(d,1,'Dicemonger reroll bonus')}
 if(activePower==='genius'&&options.guess!==undefined){actor.guessed=Number(options.guess)===rawRoll;if(actor.guessed)say('Genius guessed correctly!')}
 if(rawRoll===1){for(const x of ps.filter(p=>alive(p)&&pwr(p)==='inchworm'&&p.id!==actor.id)){shift(x,1,'Inchworm steals a roll of 1');say(`${actor.name} loses the move.`);return {players:ps,logs,extraTurn:false}}}
 if(rawRoll===6){for(const x of ps.filter(p=>alive(p)&&pwr(p)==='lackey'&&p.id!==actor.id))shift(x,2,'Lackey reacts to a six')}
 if(activePower==='sisyphus'&&rawRoll===6){warp(actor,0,'Sisyphus rolls a six');actor.points=Math.max(0,(actor.points||0)-1);return {players:ps,logs,extraTurn:false}}
 if(activePower==='hare'&&ps.filter(p=>alive(p)&&p.pos>actor.pos).length===0&&ps.filter(p=>alive(p)&&p.pos===actor.pos).length===1){say('Hare rests alone in the lead.');return {players:ps,logs,extraTurn:false}}
 let amount=rawRoll;
 if(activePower==='alchemist'&&rawRoll<=2&&wants('alchemist'))amount=4;
 if(activePower==='blimp')amount+=original<14?3:-1;
 if(activePower==='hare')amount+=2;
 if(activePower==='rocketscientist'&&wants('double')){amount*=2;trip(actor,'Rocket Scientist doubles roll')}
 if(activePower==='coach'&&ps.some(p=>alive(p)&&p.pos===actor.pos&&p.id!==actor.id))amount++;
 for(const x of ps.filter(p=>alive(p)&&pwr(p)==='coach'&&p.id!==actor.id&&p.pos===original))amount++;
 for(const x of ps.filter(p=>alive(p)&&pwr(p)==='gunk'&&p.id!==actor.id))amount--;
 if(activePower==='partyanimal')amount+=ps.filter(p=>alive(p)&&p.id!==actor.id&&p.pos===actor.pos).length;
 amount=Math.max(0,amount);
 if(ps.some(p=>alive(p)&&pwr(p)==='stickler'&&p.id!==actor.id)&&original+amount>FINISH){say('Stickler requires an exact finish; no move.');amount=0}
 let dest=original;for(let i=0;i<amount&&dest<FINISH;i++){
  dest++;
  if(activePower==='leaptad'){while(dest<FINISH&&ps.some(p=>alive(p)&&p.id!==actor.id&&p.pos===dest))dest++}
 }
 shift(actor,dest-original,`${actor.racer?.name||'Racer'} main move ${rawRoll}`);
 arrivals(actor,original,actor.pos);
 if(options.wild&&alive(actor)){
  const special=WILD[actor.pos];if(special?.type==='trip')trip(actor,'Wild Wilds trip space');
  if(special?.type==='star'){actor.points=(actor.points||0)+1;say(`${actor.name} collects a Wild Wilds point chip.`)}
  if(special?.type==='arrow')shift(actor,special.delta,'Wild Wilds arrow');
 }
 for(const x of ps.filter(p=>alive(p)&&pwr(p)==='heckler'&&p.id!==actor.id))if(Math.abs(actor.pos-original)<=1)shift(x,2,'Heckler reacts');
 for(const x of ps.filter(p=>alive(p)&&pwr(p)==='skipper'&&p.id!==actor.id))if(rawRoll===1)say(`Skipper turn priority: ${x.name}.`);
 return {players:ps,logs,extraTurn:activePower==='genius'&&actor.guessed};
}
