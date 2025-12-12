import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { sweetsAPI } from '../services/api';
import toast from 'react-hot-toast';
import SweetForm from '../components/SweetForm';
import { FaPlus, FaEdit, FaTrash, FaBox, FaChartBar } from 'react-icons/fa';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      const response = await sweetsAPI.getAll();
      setSweets(response.data);
    } catch (error) {
      toast.error('Failed to fetch sweets');
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingSweet) {
        await sweetsAPI.update(editingSweet._id, formData);
        toast.success('Sweet updated successfully!');
      } else {
        await sweetsAPI.create(formData);
        toast.success('Sweet created successfully!');
      }
      
      fetchSweets();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setShowForm(true);
  };

  const handleDelete = async (sweetId) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return;
    
    try {
      await sweetsAPI.delete(sweetId);
      toast.success('Sweet deleted successfully!');
      fetchSweets();
    } catch (error) {
      toast.error('Failed to delete sweet');
    }
  };

  const handleRestock = async (sweetId) => {
    const quantity = prompt('Enter restock quantity:');
    if (!quantity || isNaN(quantity) || quantity <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }
    
    try {
      await sweetsAPI.restock(sweetId, parseInt(quantity));
      toast.success('Restock successful!');
      fetchSweets();
    } catch (error) {
      toast.error('Restock failed');
    }
  };

  const totalStock = sweets.reduce((sum, sweet) => sum + sweet.quantity, 0);
  const totalValue = sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your sweet shop inventory</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Total Products</p>
                <p className="text-3xl font-bold text-gray-800">{sweets.length}</p>
              </div>
              <FaBox className="text-3xl text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Total Stock</p>
                <p className="text-3xl font-bold text-gray-800">{totalStock}</p>
              </div>
              <FaChartBar className="text-3xl text-green-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-gray-800">${totalValue.toFixed(2)}</p>
              </div>
              <FaChartBar className="text-3xl text-purple-500" />
            </div>
          </div>
        </div>

        {/* Add Sweet Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setEditingSweet(null);
              setShowForm(true);
            }}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            <FaPlus />
            <span>Add New Sweet</span>
          </button>
        </div>

        {/* Sweet Form Modal */}
        <SweetForm
          isOpen={showForm}
          onClose={() => {
            setShowForm(false);
            setEditingSweet(null);
          }}
          onSubmit={handleFormSubmit}
          initialData={editingSweet}
        />

        {/* Sweets Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sweet</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sweets.map((sweet) => (
                  <tr key={sweet._id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <img
                          src={sweet.imageUrl}
                          alt={sweet.name}
                          className="h-10 w-10 rounded-full object-cover mr-3"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{sweet.name}</div>
                          <div className="text-gray-500 text-sm truncate max-w-xs">{sweet.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                        {sweet.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">${sweet.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        sweet.quantity === 0 ? 'bg-red-100 text-red-800' :
                        sweet.quantity < 10 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {sweet.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(sweet)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded cursor-pointer"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(sweet._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                        <button
                          onClick={() => handleRestock(sweet._id)}
                          className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200 cursor-pointer"
                        >
                          Restock
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;