import PropTypes from 'prop-types';
import './Toggle.css'

const Toggle = ({ handleAvailable, status, selectedList }) => {
    // console.log(status)
    return (
        <>
            <div className="container mx-auto flex justify-between items-center my-9 px-4">
                <div className='text-base lg:text-2xl font-bold'>
                    {status ? "Available Players" : `Selected Players (${selectedList.length}/6)`}

                </div>
                <div className="flex justify-end border rounded-lg">
                    <button onClick={() => handleAvailable(true)}
                        className={`${status ? "greenBg rounded-l-md font-bold pr-3" : "bg-white rounded-l-md pl-3 pr-3"}`}>Available</button>

                    <button onClick={() => handleAvailable(false)}
                        className={`${!status ? "greenBg rounded-r-md font-bold " : "bg-white rounded-r-md pr-3 pl-3"}`}>Selected ({selectedList.length})</button>
                </div>
            </div>
        </>
    )
};

Toggle.propTypes = {
    handleAvailable: PropTypes.func,
    status: PropTypes.bool,
    selectedList: PropTypes.array
}

export default Toggle;