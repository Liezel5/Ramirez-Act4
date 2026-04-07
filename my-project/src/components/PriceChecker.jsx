import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';
import './PriceChecker.css';

function PriceChecker() {
  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const [billingData, setBillingData] = useState(null);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="price-checker-container">
      <div className="price-checker-card">
        <h1 className="price-checker-title">Price Checker</h1>
        <div className="price-checker-content">
          <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
          {billingData && (
            <div className="billing-section">
              <BillingDetails data={billingData} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PriceChecker;