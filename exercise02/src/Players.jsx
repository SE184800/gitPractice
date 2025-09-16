import { Players } from "./ListOfPlayers";
import "./players.css";
function PlayerCard() {
  return (
    <div className="container">
      {Players.map((player) => (
        <div className="column">
          <div className="card" key={player.id}>
            <img src={player.img} className="image" alt="card" key={player.id} />
            <h3 className="name" key={player.id}>{player.name}</h3>
            <p className="club-title" key={player.id}>{player.club}</p>
            <p><button className="button">Detail</button></p>
          </div>
        </div>
      ))}
    </div>
  )
}
export default PlayerCard;