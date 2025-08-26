import  { Component } from 'react'
import Cart from './Cart'
import Nav from './Nav'
import ProductList from './ProductList'
type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
}
type CartItem = Product & { quantity: number };
type State = {
    products: Product[];
    cart: CartItem[];
    showCart: boolean;
};
export default class Bai07 extends Component<{}, State> {
     state: State = {
    products: [
      { id: 1, name: "Điện thoại Samsung Galaxy", price: 20000000, image: "/images/samsung1.jpg" },
      { id: 2, name: "Điện thoại Iphone14 Promax", price: 20500000, image: "/images/iphone14.jpg" },
      { id: 3, name: "Điện thoại Samsung Galaxy", price: 21000000, image: "/images/samsung2.jpg" },
      { id: 4, name: "Điện thoại Iphone11 Promax", price: 21500000, image: "/images/iphone11.jpg" },
      { id: 5, name: "Điện thoại Samsung Galaxy", price: 22000000, image: "/images/samsung3.jpg" },
      { id: 6, name: "Điện thoại Samsung Galaxy", price: 22500000, image: "/images/samsung4.jpg" },
      { id: 7, name: "Điện thoại Oppo A9", price: 23000000, image: "/images/oppoA9.jpg" },
      { id: 8, name: "Điện thoại Oppo V5", price: 23500000, image: "/images/oppoV5.jpg" },
    ],
    cart: [],
    showCart: false,
  };
   toggleCart = () => {
    this.setState((prev) => ({ showCart: !prev.showCart }));
  };
  render() {
    return (
      <div>
        <Nav
          cartCount={this.state.cart.reduce((sum, item) => sum + item.quantity, 0)}
          toggleCart={this.toggleCart}
        />
        <ProductList products={this.state.products} addToCart={this.addToCart} />
        {this.state.showCart && (
          <Cart
            cart={this.state.cart}
            
          />
        )}
      </div>
    )
  }
}
