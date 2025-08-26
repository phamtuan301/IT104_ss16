import  { Component } from "react";
type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};
type Props = {
  cart: CartItem[];
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, change: number) => void;
};
export default class Cart extends Component<Props> {
  render() {
    const total = this.props.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return (
      <div style={{ position: "absolute", top: "60px", right: "20px", background: "black", color: "white", padding: "20px", borderRadius: "10px", width: "350px" }}>
        <h3>Cart</h3>
        {this.props.cart.length === 0 ? (
          <p>Giỏ hàng trống</p>
        ) : (
          <>
            {this.props.cart.map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", marginRight: "10px" }} />
                <div style={{ flex: 1 }}>
                  <p>{item.name}</p>
                  <div>
                    <button onClick={() => this.props.updateQuantity(item.id, -1)}>-</button>
                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                    <button onClick={() => this.props.updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
                <button onClick={() => this.props.removeFromCart(item.id)} style={{ marginLeft: "10px", cursor: "pointer" }}>🗑️</button>
              </div>
            ))}
            <hr />
            <p><b>Tổng tiền: {total.toLocaleString()} đ</b></p>
          </>
        )}
      </div>
    );
  }
}
