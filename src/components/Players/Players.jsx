import Player from './../Player/Player'
import PropTypes from 'prop-types';


const Players = ({ handleSelectedPlayers, players }) => {
    console.log(players)
    return (
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-y-5 px-2 mb-[400px]">
            {
                players.map((player, idx) => <Player key={idx} player={player} handleSelectedPlayers={handleSelectedPlayers}></Player>)
            }
        </div>
    );
};


Players.propTypes = {
    handleSelectedPlayers: PropTypes.func,
    players: PropTypes.array
}
export default Players;