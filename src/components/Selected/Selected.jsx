
import PropTypes from 'prop-types';
import Select from './Select';

const Selected = ({ selectedList, handleDelete }) => {
    return (
        <div className='mb-6'>
            {
                selectedList.map((oneSelect, idx) => <Select handleDelete={handleDelete} key={idx} oneSelect={oneSelect} ></Select>
                )
            }
        </div>

    );
};
Selected.propTypes = {
    selectedList: PropTypes.array,
    handleDelete: PropTypes.func
}
export default Selected;