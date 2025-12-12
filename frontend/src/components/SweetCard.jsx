import React from 'react';
import { FaShoppingCart, FaEdit, FaTrash, FaBox } from 'react-icons/fa';
import toast from 'react-hot-toast';

const SweetCard = ({ sweet, onPurchase, onEdit, onDelete, onRestock, isAdmin }) => {
  const handlePurchase = () => {
    if (sweet.quantity > 0) {
      onPurchase(sweet._id);
      toast.success(`Purchased ${sweet.name}!`);
    } else {
      toast.error('Out of stock!');
    }
  };

  const getStockColor = (quantity) => {
    if (quantity === 0) return 'text-red-600';
    if (quantity < 10) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Sweet Image */}
      <div className="h-48 overflow-hidden">
        <img
          src={sweet.imageUrl}
          alt={sweet.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Sweet Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">{sweet.name}</h3>
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
            {sweet.category}
          </span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{sweet.description}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ${sweet.price.toFixed(2)}
          </span>
          <div className="flex items-center space-x-1">
            <FaBox className="text-gray-500" />
            <span className={`font-semibold ${getStockColor(sweet.quantity)}`}>
              {sweet.quantity} in stock
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={handlePurchase}
            disabled={sweet.quantity === 0}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition cursor-pointer ${
              sweet.quantity > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <FaShoppingCart />
            <span>{sweet.quantity > 0 ? 'Purchase' : 'Out of Stock'}</span>
          </button>

          {isAdmin && (
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(sweet)}
                className="p-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                title="Edit"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => onDelete(sweet._id)}
                className="p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                title="Delete"
              >
                <FaTrash />
              </button>
              <button
                onClick={() => onRestock(sweet._id)}
                className="p-3 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition"
                title="Restock"
              >
                Restock
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SweetCard;