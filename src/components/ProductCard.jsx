import { Card } from "antd";

const ProductCard = ({ product }) => {
    return (
        <Card title={product.title} style={{ width: 250 }}>
            <p>Категория: {product.category}</p>
            <p>Цена: {product.price} сом</p>
        </Card>
    );
};

export default ProductCard;
