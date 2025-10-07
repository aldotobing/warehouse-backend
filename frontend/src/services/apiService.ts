const API_BASE_URL = 'http://localhost:8080/api';

// Define response structure based on backend API
interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
  timestamp: string;
}

// Generic API service functions with proper response handling
const apiService = {
  // Items API
  getItems: async () => {
    const response = await fetch(`${API_BASE_URL}/items`);
    const result: ApiResponse<any[]> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch items');
    }
    
    return result;
  },

  getItemById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/items/${id}`);
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch item');
    }
    
    return result;
  },

  createItem: async (item: { name: string; description?: string }) => {
    const response = await fetch(`${API_BASE_URL}/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(item),
    });
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to create item');
    }
    
    return result;
  },

  updateItem: async (id: string, item: { name: string; description?: string }) => {
    const response = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(item),
    });
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to update item');
    }
    
    return result;
  },

  deleteItem: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: 'DELETE',
    });
    const result: ApiResponse<null> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to delete item');
    }
    
    return result;
  },

  // Variants API
  getVariants: async () => {
    const response = await fetch(`${API_BASE_URL}/variants`);
    const result: ApiResponse<any[]> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch variants');
    }
    
    return result;
  },

  getVariantById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/variants/${id}`);
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch variant');
    }
    
    return result;
  },

  createVariant: async (variant: { sku: string; itemId: string; attributes?: string; price: number; stock: number }) => {
    const response = await fetch(`${API_BASE_URL}/variants`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(variant),
    });
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to create variant');
    }
    
    return result;
  },

  updateVariant: async (id: string, variant: { sku: string; itemId: string; attributes?: string; price: number; stock: number }) => {
    const response = await fetch(`${API_BASE_URL}/variants/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(variant),
    });
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to update variant');
    }
    
    return result;
  },

  deleteVariant: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/variants/${id}`, {
      method: 'DELETE',
    });
    const result: ApiResponse<null> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to delete variant');
    }
    
    return result;
  },

  // Sales API
  getSales: async () => {
    const response = await fetch(`${API_BASE_URL}/sales`);
    const result: ApiResponse<any[]> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch sales');
    }
    
    return result;
  },

  getSaleById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/sales/${id}`);
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch sale');
    }
    
    return result;
  },

  createSale: async (sale: { variantId: string; quantity: number }) => {
    const response = await fetch(`${API_BASE_URL}/sales`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sale),
    });
    const result: ApiResponse<any> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to create sale');
    }
    
    return result;
  },
};

export default apiService;