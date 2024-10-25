
import PropTypes from 'prop-types';
import Select from './Select';

const Selected = ({ selectedList, handleDelete, handleAvailable }) => {
    return (
        <>
        <div className='mb-6'>
            {
                selectedList.map((oneSelect, idx) => <Select handleDelete={handleDelete} key={idx} oneSelect={oneSelect} handleAvailable={handleAvailable}></Select>
                )
            }
        </div>
        <div className='container mx-auto'>
        <button onClick={()=> handleAvailable(true)} className='btn bg-[#E7FE29] border-purple-950' >Add More Player</button>
        </div>
        </>
    );
};
Selected.propTypes = {
    selectedList: PropTypes.array,
    handleDelete: PropTypes.func,
    handleAvailable: PropTypes.func
}
export default Selected;