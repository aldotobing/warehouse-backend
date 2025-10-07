import React, { useState } from 'react';
import './Modal.css';

interface SaleModalProps {
  isEditing: boolean;
  onSave: (sale: { variantId: string; quantity: number }) => void;
  onClose: () => void;
}

const SaleModal: React.FC<SaleModalProps> = ({ isEditing, onSave, onClose }) => {
  const [variantId, setVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ variantId, quantity });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h3>{isEditing ? 'Edit Sale' : 'Create New Sale'}</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="variantId">Variant ID *</label>
            <input
              type="text"
              id="variantId"
              value={variantId}
              onChange={(e) => setVariantId(e.target.value)}
              required
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
              min="1"
              className="form-control"
            />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SaleModal;