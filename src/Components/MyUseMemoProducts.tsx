import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function MyUseMemoProducts() {
  const [count, setCount] = useState(0);

  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Keyboard", price: 50, quantity: 2 },
    { id: 2, name: "Mouse", price: 25, quantity: 3 },
    { id: 3, name: "Monitor", price: 200, quantity: 1 },
  ]);

  const handleCount = () => {
    setCount((prev) => prev + 1);
  };

  const handleQuantity = (id: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const totalPrice = useMemo(() => {
    console.log("Calculating cart total...");

    return products.reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );
  }, [products]);

  console.log("Component rendered");

  return (
    <>
      <h1>Online Store</h1>

      <h2>Notifications: {count}</h2>
      <button onClick={handleCount}>
        Increase Notifications
      </button>

      <h2>Shopping Cart</h2>

      {products.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - ${product.price} × {product.quantity}
          </p>

          <button onClick={() => handleQuantity(product.id)}>
            Increase Quantity
          </button>
        </div>
      ))}

      <h2>Cart Total: ${totalPrice}</h2>
    </>
  );
}
