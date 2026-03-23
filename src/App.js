import React from "react";
import ProductList from "./component/ProductList";
import Cart from "./component/Cart";

const App = () => {
  return (
    <div style={{ display:"flex", justifyContent:"space-around", alignItems:"flex-start", marginTop:50}}>
      <ProductList />
      <Cart />
    </div>
  );
};

export default App;
