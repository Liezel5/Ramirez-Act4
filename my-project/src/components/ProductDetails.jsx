import { useState } from 'react';

function ProductDetails({ onCalculate, onReset }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);

  const handleCalculate = () => {
    const total = quantity * unitPrice;
    onCalculate({ name, quantity, unitPrice, total });
  };

  const handleReset = () => {
    setName('');
    setQuantity(0);
    setUnitPrice(0);
    onReset();
  };

  return (
    <div>
      <h2>Product Details</h2>
      <label>
        Product Name: <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <br />
      <label>
        Quantity: <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
      </label>
      <br />
      <label>
        Unit Price: <input type="number" value={unitPrice} onChange={(e) => setUnitPrice(Number(e.target.value))} />
      </label>
      <br />
      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ProductDetails;