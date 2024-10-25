import banner from "./../../../assets/banner.png";
import PropTypes from 'prop-types';

const Banner = ({handleCredit}) => {
    return (
        <div className="bg-black/80 h-[#550px] py-16 flex flex-col items-center container mx-auto banner-bg">
            <div><img className="w-[250px] h-[200px]" src={banner} alt="" /></div>
            <h1 className="text-white font-bold text-4xl text-center mt-4">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <h5 className="text-white/70 font-medium text-lg mt-4 mb-7">Beyond Boundaries Beyond Limits</h5>
            <div ><button onClick={handleCredit} className="bg-[#E7FE29] btn font-bold">Claim free Credit</button></div>
            
            
        </div>
    );
};

Banner.propTypes = {
    handleCredit: PropTypes.func
   
}

export default Banner;
