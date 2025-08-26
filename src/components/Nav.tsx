import { Component } from "react";
type Props = {
  cartCount: number;
  toggleCart: () => void;
};
export default class Navbar extends Component<Props> {
  render() {
    return (
      <nav style={{ background: "orange", padding: "10px", display: "flex", justifyContent: "space-between" }}>
        <div>
          <span style={{ marginRight: "15px" }}>Trang chủ</span>
          <span>Danh sách sản phẩm</span>
        </div>
        <div style={{ cursor: "pointer" }} onClick={this.props.toggleCart}>
           <span style={{ background: "red", color: "white", borderRadius: "50%", padding: "2px 8px" }}>
            {this.props.cartCount}
          </span>
        </div>
      </nav>
    );
  }
}
