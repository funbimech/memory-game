import './scorebox.css'

const ScoreBox = ({ score, bestScore, message }) => {
  return (
    <section className="score-box">
      <div className="score-box__scores">
        <div className="score-box__item">
          <span>Score</span>
          <strong>{score}</strong>
        </div>
        <div className="score-box__item score-box__item--best">
          <span>Best</span>
          <strong>{bestScore}</strong>
        </div>
      </div>
      <p className="score-box__message">{message}</p>
    </section>
  )
}

export default ScoreBox
