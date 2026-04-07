import { MdEdit, MdDelete } from 'react-icons/md';

function BillingDetails({ data }) {
  return (
    <div className="billing-details">
      <h2 className="billing-title">Billing Details</h2>
      <div className="billing-info">
        <p><strong>Product Name:</strong> {data.name}</p>
        <p><strong>Quantity:</strong> {data.quantity}</p>
        <p><strong>Unit Price:</strong> ${data.unitPrice}</p>
        <p><strong>Total:</strong> ${data.total}</p>
      </div>
      <div className="billing-actions">
        <button className="edit-btn"><MdEdit /> Edit</button>
        <button className="delete-btn"><MdDelete /> Delete</button>
      </div>
    </div>
  );
}

export default BillingDetails;