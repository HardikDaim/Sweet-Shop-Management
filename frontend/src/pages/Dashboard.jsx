import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import SweetCard from '../components/SweetCard';
import SearchBar from '../components/SearchBar';
import { sweetsAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaSpinner, FaSadTear } from 'react-icons/fa';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({});

  const categories = ['Chocolate', 'Candy', 'Biscuit', 'Cake', 'Ice Cream', 'Other'];

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getAll();
      setSweets(response.data);
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error('Failed to fetch sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (params) => {
    setSearchParams(params);
    
    if (Object.values(params).every(val => !val)) {
      setFilteredSweets(sweets);
      return;
    }

    try {
      const response = await sweetsAPI.search(params);
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const handlePurchase = async (sweetId) => {
    try {
      await sweetsAPI.purchase(sweetId);
      toast.success('Purchase successful!');
      
      // Update local state
      const updatedSweets = sweets.map(sweet => 
        sweet._id === sweetId ? { ...sweet, quantity: sweet.quantity - 1 } : sweet
      );
      setSweets(updatedSweets);
      setFilteredSweets(updatedSweets.filter(sweet => 
        Object.keys(searchParams).length === 0 || 
        matchesSearchParams(sweet, searchParams)
      ));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Purchase failed');
    }
  };

  const matchesSearchParams = (sweet, params) => {
    if (params.name && !sweet.name.toLowerCase().includes(params.name.toLowerCase())) {
      return false;
    }
    if (params.category && sweet.category !== params.category) {
      return false;
    }
    if (params.minPrice && sweet.price < parseFloat(params.minPrice)) {
      return false;
    }
    if (params.maxPrice && sweet.price > parseFloat(params.maxPrice)) {
      return false;
    }
    return true;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="text-4xl text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading sweets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-gray-600">
            Browse and purchase from our delicious collection of sweets
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar 
          onSearch={handleSearch} 
          categories={categories}
        />

        {/* Sweets Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Available Sweets ({filteredSweets.length})
          </h2>
          
          {filteredSweets.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow">
              <FaSadTear className="text-5xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No sweets found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSweets.map((sweet) => (
                <SweetCard
                  key={sweet._id}
                  sweet={sweet}
                  onPurchase={handlePurchase}
                  isAdmin={isAdmin()}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;