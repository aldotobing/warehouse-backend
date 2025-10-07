import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import ItemModal from '../components/ItemModal';
import './ItemsPage.css';

interface Item {
  id: string;
  name: string;
  description?: string;
}

const ItemsPage: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [currentItem, setCurrentItem] = useState<Item | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getItems();
      setItems(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch items');
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setCurrentItem(null);
    setIsEditing(false);
    setShowModal(true);
  };

  const handleEdit = (item: Item) => {
    setCurrentItem(item);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await apiService.deleteItem(id);
        fetchItems();
        setNotification({ type: 'success', message: 'Item deleted successfully' });
      } catch (err: any) {
        setNotification({ type: 'error', message: err.message || 'Failed to delete item' });
        console.error('Error deleting item:', err);
      }
    }
  };

  const handleSave = async (itemData: { name: string; description?: string }) => {
    try {
      if (isEditing && currentItem) {
        await apiService.updateItem(currentItem.id, itemData);
        setNotification({ type: 'success', message: 'Item updated successfully' });
      } else {
        await apiService.createItem(itemData);
        setNotification({ type: 'success', message: 'Item created successfully' });
      }
      setShowModal(false);
      fetchItems();
    } catch (err: any) {
      setNotification({ type: 'error', message: err.message || 'Failed to save item' });
      console.error('Error saving item:', err);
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

  if (loading) return <div className="loading">Loading items...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="items-page">
      <div className="header">
        <h2>Items Management</h2>
        <button className="btn btn-primary" onClick={handleCreate}>
          Add New Item
        </button>
      </div>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="table-container">
        <table className="items-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.description || '-'}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleDelete(item.id)}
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
        <ItemModal
          item={currentItem}
          isEditing={isEditing}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default ItemsPage;