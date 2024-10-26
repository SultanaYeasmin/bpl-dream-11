import PropTypes from 'prop-types';
import './Player.css'

const Player = ({ player, handleSelectedPlayers }) => {
    const { name, country, image, role, batting_type, bidding_price } = player;
    return (

        <div className='card'>
            <div className='flex justify-center'>
                <img className='w-[2/3] md:w-[350px] h-[250px] rounded-xl' src={image} alt="" />
            </div>
            <div className='flex my-2 md:my-3'>
                <span><i className="fa-solid fa-user w-7 h-7 rounded"></i></span> <h3 className='font-semibold text-base lg:text-xl'>{name}</h3>
            </div>
            <div className='flex justify-between items-baseline'>
                <div className='text-[#131313]/60 lg:text-[12px]'>
                    <i className="fa-solid fa-flag "> </i> {country}
                </div>
                <div>
                    <button className='btn btn-sm mb-3 lg:text-[12px]'>{role}</button>
                </div>
            </div>
            <hr />
            <h5 className='font-bold mt-2'>Rating</h5>
            <div className='flex justify-between my-3'>
                <h5 className='font-bold'>Left-Hand-Bat</h5>
                <h5 className='text-[#131313]/70'>{batting_type}</h5>
            </div>
            <div className='flex justify-between items-baseline'>
                <h5 className='font-bold'>Price: {bidding_price}</h5>
                <button className='btn btn-sm btn-outline btn-success' onClick={() => handleSelectedPlayers(player)}>Choose Player</button>
            </div>
        </div>
    );
};

Player.propTypes = {
    player: PropTypes.array,
    handleSelectedPlayers: PropTypes.func
}
export default Player;