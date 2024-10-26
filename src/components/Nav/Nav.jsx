import PropTypes from 'prop-types';
import coin from "./../../../assets/coin.png";
import logo from "./../../../assets/logo.png";

const Nav = ({credit}) => {
    return (
        <div className="flex justify-between text-sm md:text-lg color-[#131313]/70 my-9 container mx-auto">
            <img className="w-20 h-20 p-2" src={logo}/>
            <div className="p-2" >
                <ul className="flex justify-end gap-3 md:gap-12 items-center">
                    <li>Home</li>
                    <li>Fixture</li>
                    <li>Teams</li>
                    <li>Schedules</li>
                    <li> <button className="flex gap-1 md:gap-4 px-3 md:px-5 py-2 md:py-4 font-bold border rounded-xl items-center text-sm">{credit} Coin  <img className='w-5 lg:w-10'  src={coin}/></button></li>
                </ul>
            </div>

            
        </div>
    );
};

Nav.propTypes = {
    credit: PropTypes.number
}

export default Nav;