import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import SaleModal from '../components/SaleModal';
import './SalesPage.css';

interface Sale {
  id: string;
  variantId: string;
  quantity: number;
  timestamp: string;
}

const SalesPage: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getSales();
      setSales(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch sales');
      console.error('Error fetching sales:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setIsEditing(false);
    setShowModal(true);
  };

  const handleSave = async (saleData: { variantId: string; quantity: number }) => {
    try {
      await apiService.createSale(saleData);
      setShowModal(false);
      fetchSales();
      setNotification({ type: 'success', message: 'Sale created successfully' });
    } catch (err: any) {
      setNotification({ type: 'error', message: err.message || 'Failed to create sale' });
      console.error('Error creating sale:', err);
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

  if (loading) return <div className="loading">Loading sales...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="sales-page">
      <div className="header">
        <h2>Sales Management</h2>
        <button className="btn btn-primary" onClick={handleCreate}>
          Add New Sale
        </button>
      </div>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="table-container">
        <table className="sales-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Variant ID</th>
              <th>Quantity</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{sale.variantId}</td>
                <td>{sale.quantity}</td>
                <td>{new Date(sale.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <SaleModal
          isEditing={isEditing}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default SalesPage;