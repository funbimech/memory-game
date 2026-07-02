import { useState, useEffect } from 'react'
import CardList from '../card-list/Card-list.component.jsx'
import ScoreBox from '../scorebox/scorebox.component.jsx'
import './gameboard.css'

const shuffle = (array) =>
  array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value)

const GameBoard = () => {
  const [monsters, setMonsters] = useState([])
  const [clickedIds, setClickedIds] = useState([])
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [message, setMessage] = useState('Click a card to begin!')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((users) => setMonsters(users))
  }, [])

  const resetGame = () => {
    setClickedIds([])
    setScore(0)
    setMessage('Game over! Try again to beat your best score.')
  }

  const onCardClick = (id) => {
    if (clickedIds.includes(id)) {
      setBestScore((currentBest) => Math.max(currentBest, score))
      resetGame()
      return
    }

    const nextScore = score + 1
    setClickedIds((prevIds) => [...prevIds, id])
    setScore(nextScore)
    setMessage('Great choice! Keep clicking unique cards.')
    setMonsters((prevMonsters) => shuffle(prevMonsters))
  }

  return (
    <main className="game-board">
      <ScoreBox score={score} bestScore={bestScore} message={message} />
      <CardList monsters={monsters} onCardClick={onCardClick} />
    </main>
  )
}

export default GameBoard
