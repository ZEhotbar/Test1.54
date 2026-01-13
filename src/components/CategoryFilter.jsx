import { Select } from "antd";
import { useProductStore } from "../store/useProductStore";

const CategoryFilter = () => {
    const setCategory = useProductStore((state) => state.setCategory);

    return (
        <Select
            defaultValue="Все"
            style={{ width: 200, marginBottom: 20 }}
            onChange={(value) => setCategory(value)}
            options={[
                { value: "Все", label: "Все" },
                { value: "Продукты", label: "Продукты" },
                { value: "Техника", label: "Техника" }
            ]}
        />
    );
};

export default CategoryFilter;
