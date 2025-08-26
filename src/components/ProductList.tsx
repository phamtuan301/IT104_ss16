import  { Component } from "react";
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};
type Props = {
  products: Product[];
  addToCart: (product: Product) => void;
};
export default class ProductList extends Component<Props> {
  render() {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", padding: "20px" }}>
        {this.props.products.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <h4>{product.name}</h4>
            <p>{product.price.toLocaleString()} đ</p>
            <button
              style={{ background: "blue", color: "white", padding: "8px 12px", border: "none", borderRadius: "5px", cursor: "pointer" }}
              onClick={() => this.props.addToCart(product)}
            >
               Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </div>
    );
  }
}
