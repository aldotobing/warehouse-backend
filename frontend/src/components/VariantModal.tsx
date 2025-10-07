import React, { useState, useEffect } from 'react';
import './Modal.css';

interface Variant {
  id?: string;
  sku: string;
  itemId: string;
  attributes?: string;
  price: number;
  stock: number;
}

interface VariantModalProps {
  variant: Variant | null;
  isEditing: boolean;
  onSave: (variant: { sku: string; itemId: string; attributes?: string; price: number; stock: number }) => void;
  onClose: () => void;
}

const VariantModal: React.FC<VariantModalProps> = ({ variant, isEditing, onSave, onClose }) => {
  const [sku, setSku] = useState('');
  const [itemId, setItemId] = useState('');
  const [attributes, setAttributes] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  useEffect(() => {
    if (variant) {
      setSku(variant.sku);
      setItemId(variant.itemId);
      setAttributes(variant.attributes || '');
      setPrice(variant.price);
      setStock(variant.stock);
    } else {
      setSku('');
      setItemId('');
      setAttributes('');
      setPrice(0);
      setStock(0);
    }
  }, [variant]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ sku, itemId, attributes: attributes || undefined, price, stock });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h3>{isEditing ? 'Edit Variant' : 'Create New Variant'}</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="sku">SKU *</label>
            <input
              type="text"
              id="sku"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              required
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="itemId">Item ID *</label>
            <input
              type="text"
              id="itemId"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              required
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="attributes">Attributes</label>
            <textarea
              id="attributes"
              value={attributes}
              onChange={(e) => setAttributes(e.target.value)}
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
              min="0"
              step="0.01"
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              required
              min="0"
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

export default VariantModal;