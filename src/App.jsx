import { useProductStore } from "./store/useProductStore";
import ProductCard from "./components/ProductCard";
import CategoryFilter from "./components/CategoryFilter";
import { Row, Col } from "antd";

function App() {
  const { products, category } = useProductStore();

  const filteredProducts =
    category === "Все"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div style={{ padding: 40 }}>
      <h1>Todo / Product List</h1>

      <CategoryFilter />

      <Row gutter={[16, 16]}>
        {filteredProducts.map((product) => (
          <Col key={product.id}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default App;
