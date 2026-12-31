import { useState } from 'react'

export default function App() {
  const [playerName, setPlayerName] = useState('')
  const [roomCode, setRoomCode] = useState('')
  const [screen, setScreen] = useState('home')

  function createRoom() {
    setScreen('lobby')
    setRoomCode(Math.random().toString(36).slice(2, 8).toUpperCase())
  }

  function joinRoom() {
    if (!roomCode.trim()) return
    setScreen('lobby')
  }

  return (
    <main className="page-shell">
      <nav className="topbar">
        <div className="brand"><span className="brand-mark">✦</span> MAGICAL ATHLETE <span className="online">ONLINE</span></div>
        <div className="top-note">A tabletop classic, together from anywhere</div>
      </nav>

      <section className="hero">
        <div className="eyebrow">THE GREAT MULTIPLAYER RACE</div>
        <h1>Ready, set,<br /><em>MAGIC!</em></h1>
        <p className="intro">Gather your crew, draft your racers, and see who has what it takes to become champion.</p>

        <div className="panel">
          {screen === 'home' ? (
            <>
              <label htmlFor="playerName">YOUR PLAYER NAME</label>
              <input id="playerName" value={playerName} onChange={e => setPlayerName(e.target.value)} placeholder="Enter your name" maxLength={18} />
              <button className="primary" onClick={createRoom}>✦ Create a game room</button>
              <div className="or"><span /> OR <span /></div>
              <label htmlFor="roomCode">JOIN A FRIEND'S ROOM</label>
              <div className="join-row">
                <input id="roomCode" value={roomCode} onChange={e => setRoomCode(e.target.value.toUpperCase())} placeholder="ENTER ROOM CODE" maxLength={6} />
                <button className="secondary" onClick={joinRoom}>Join</button>
              </div>
              {!playerName.trim() && <p className="hint">Choose a player name to get started. Multiplayer connections will be added in a later development step.</p>}
            </>
          ) : (
            <div className="lobby">
              <div className="lobby-icon">🏁</div>
              <h2>Room created!</h2>
              <p>Your room code is</p>
              <div className="room-code">{roomCode}</div>
              <p className="hint">This is the first interface milestone. Online room synchronization is not connected yet.</p>
              <button className="secondary" onClick={() => setScreen('home')}>Back to home</button>
            </div>
          )}
        </div>
      </section>

      <footer>
        <span>2–6 PLAYERS</span><span>•</span><span>4 RACES</span><span>•</span><span>ONE CHAMPION</span>
      </footer>
    </main>
  )
}
