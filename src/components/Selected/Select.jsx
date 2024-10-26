import PropTypes from 'prop-types';

const Select = ({ oneSelect, handleDelete }) => {
    const { playerId, name, image, role, bidding_price } = oneSelect;
    return (
        <>
            <div className='container mx-auto flex justify-between border p-6 m-6 rounded-xl items-center'>
                <div className='flex flex-start gap-4'>
                    <div><img className='w-20 h-20 rounded-2xl' src={image} /></div>
                    <div>
                        <h3 className='text-black font-semibold text-2xl'>{name}</h3>
                        <h5 className='text-black/60 text-2xl'>{role}</h5>
                        <h6 className='text-black/60 text-base mt-1'>Price: {bidding_price}</h6>
                    </div>
                </div>
                <div>
                    <button onClick={() => handleDelete(playerId)}>
                        <i className="fa-regular fa-trash-can text-red-600 font-thin"></i>
                    </button>
                </div>
            </div>

        </>
    );
};

Select.propTypes = {
    oneSelect: PropTypes.object,
    handleDelete: PropTypes.func
}
export default Select;
