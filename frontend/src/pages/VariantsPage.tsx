import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import VariantModal from '../components/VariantModal';
import './VariantsPage.css';

interface Variant {
  id: string;
  sku: string;
  itemId: string;
  attributes?: string;
  price: number;
  stock: number;
}

const VariantsPage: React.FC = () => {
  const [variants, setVariants] = useState<Variant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [currentVariant, setCurrentVariant] = useState<Variant | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchVariants();
  }, []);

  const fetchVariants = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getVariants();
      setVariants(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch variants');
      console.error('Error fetching variants:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setCurrentVariant(null);
    setIsEditing(false);
    setShowModal(true);
  };

  const handleEdit = (variant: Variant) => {
    setCurrentVariant(variant);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this variant?')) {
      try {
        await apiService.deleteVariant(id);
        fetchVariants();
        setNotification({ type: 'success', message: 'Variant deleted successfully' });
      } catch (err: any) {
        setNotification({ type: 'error', message: err.message || 'Failed to delete variant' });
        console.error('Error deleting variant:', err);
      }
    }
  };

  const handleSave = async (variantData: { sku: string; itemId: string; attributes?: string; price: number; stock: number }) => {
    try {
      if (isEditing && currentVariant) {
        await apiService.updateVariant(currentVariant.id, variantData);
        setNotification({ type: 'success', message: 'Variant updated successfully' });
      } else {
        await apiService.createVariant(variantData);
        setNotification({ type: 'success', message: 'Variant created successfully' });
      }
      setShowModal(false);
      fetchVariants();
    } catch (err: any) {
      setNotification({ type: 'error', message: err.message || 'Failed to save variant' });
      console.error('Error saving variant:', err);
    }
  };

  // Clear notification after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  if (loading) return <div className="loading">Loading variants...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="variants-page">
      <div className="header">
        <h2>Variants Management</h2>
        <button className="btn btn-primary" onClick={handleCreate}>
          Add New Variant
        </button>
      </div>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="table-container">
        <table className="variants-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>SKU</th>
              <th>Item ID</th>
              <th>Attributes</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((variant) => (
              <tr key={variant.id}>
                <td>{variant.id}</td>
                <td>{variant.sku}</td>
                <td>{variant.itemId}</td>
                <td>{variant.attributes || '-'}</td>
                <td>${variant.price.toFixed(2)}</td>
                <td>{variant.stock}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleEdit(variant)}>
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleDelete(variant.id)}
                    style={{ marginLeft: '0.5rem' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <VariantModal
          variant={currentVariant}
          isEditing={isEditing}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default VariantsPage;