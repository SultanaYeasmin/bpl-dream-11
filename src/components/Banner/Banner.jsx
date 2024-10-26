import banner from "./../../../assets/banner.png";
import PropTypes from 'prop-types';
import './Banner.css';

const Banner = ({handleCredit}) => {
    return (
        <div className="bg-black border-[#131313]/10 h-[550px] py-16 flex flex-col items-center container mx-auto banner-bg">
            <div><img className="w-[250px] h-[200px]" src={banner} alt="" /></div>
            <h1 className="text-white font-bold text-xl md:text-4xl text-center mt-4">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <h5 className="text-white/70 font-medium text-base lg:text-lg  mt-4 mb-7">Beyond Boundaries Beyond Limits</h5>
            <div ><button onClick={handleCredit} className="bg-[#E7FE29] btn font-bold outline outline-2 outline-offset-8 outline-[#E7FE29]">Claim free Credit</button></div>
            
            
        </div>
    );
};

Banner.propTypes = {
    handleCredit: PropTypes.func
   
}

export default Banner;
