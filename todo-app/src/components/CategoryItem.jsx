import { useAppContext } from "../context/AppProvider";

function CategoryItem({ id, label, onSelectedCategory, categoryQuantity }) {
    const { selectedCategoryId } = useAppContext();

    return (
        <div
            className="category-item"
            onClick={onSelectedCategory}
            style={{ backgroundColor: selectedCategoryId === id ? "#ccc" : "" }}
        >
            <p className="category-name">{label}</p>
            <p>{categoryQuantity}</p>
        </div>
    );
}

export default CategoryItem;
