import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole, User } from '../types';
import {
  User as UserIcon,
  Mail,
  Phone,
  LogOut,
  ShoppingCart,
  Package,
  DollarSign,
  TrendingUp,
  Calendar,
  Award,
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(authUser);

  // Sync with latest user data from localStorage on mount
  useEffect(() => {
    if (authUser) {
      const users = JSON.parse(localStorage.getItem('payhero_users') || '[]');
      const currentUser = users.find((u: any) => u.id === authUser.id);
      if (currentUser) {
        setUser(currentUser);
      }
    }
  }, [authUser]);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isFarmer = user.role === UserRole.FARMER;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <UserIcon className="text-green-600" size={28} />
              </div>
              <div>
                <h1 className="text-lg font-bold">{user.name}</h1>
                <div className="flex items-center mt-1">
                  <span className="bg-white bg-opacity-20 px-2 py-0.5 rounded-full text-xs">
                    {isFarmer ? '🌾 Farmer' : '🛒 Buyer'}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-colors text-sm flex-shrink-0"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h2 className="text-base font-semibold mb-3 flex items-center">
            <UserIcon className="mr-2 text-green-600" size={18} />
            Contact Information
          </h2>
          <div className="space-y-2">
            <div className="flex items-center text-gray-700 text-sm">
              <Mail className="mr-2 text-gray-400 flex-shrink-0" size={16} />
              <span className="truncate">{user.email}</span>
            </div>
            <div className="flex items-center text-gray-700 text-sm">
              <Phone className="mr-2 text-gray-400 flex-shrink-0" size={16} />
              <span>{user.phone}</span>
            </div>
            <div className="flex items-center text-gray-700 text-sm">
              <Calendar className="mr-2 text-gray-400 flex-shrink-0" size={16} />
              <span>Member since {new Date(user.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg shadow-sm p-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-xs">Transactions</p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {user.totalTransactions}
                </p>
              </div>
              <div className="bg-blue-100 p-2 rounded-lg">
                <TrendingUp className="text-blue-600" size={18} />
              </div>
            </div>
          </div>

          {isFarmer ? (
            <>
              <div className="bg-white rounded-lg shadow-sm p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-xs">Earned</p>
                    <p className="text-lg font-bold text-green-600 mt-0.5">
                      {user.totalAmountEarned?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <div className="bg-green-100 p-2 rounded-lg">
                    <DollarSign className="text-green-600" size={18} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-3 col-span-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-xs">Total Quantity Sold</p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">
                      {user.totalQuantitySold?.toLocaleString() || '0'} kg
                    </p>
                  </div>
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Package className="text-purple-600" size={20} />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white rounded-lg shadow-sm p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-xs">Spent</p>
                    <p className="text-lg font-bold text-orange-600 mt-0.5">
                      {user.totalAmountSpent?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <DollarSign className="text-orange-600" size={18} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-3 col-span-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-xs">Total Quantity Bought</p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">
                      {user.totalQuantityBought?.toLocaleString() || '0'} kg
                    </p>
                  </div>
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <ShoppingCart className="text-indigo-600" size={20} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h2 className="text-base font-semibold mb-3 flex items-center">
            <Award className="mr-2 text-green-600" size={18} />
            Recent Activity
          </h2>
          
          {user.orders.length === 0 ? (
            <div className="text-center py-6">
              <Package className="mx-auto text-gray-300 mb-2" size={40} />
              <p className="text-gray-500 text-sm">No transactions yet</p>
              <p className="text-xs text-gray-400 mt-1">
                {isFarmer
                  ? 'Start listing your harvest to make sales'
                  : 'Start buying crops from the marketplace'}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {user.orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <div className={`p-1.5 rounded-lg ${
                      order.status === 'COMPLETED' ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      <Package
                        size={16}
                        className={
                          order.status === 'COMPLETED' ? 'text-green-600' : 'text-yellow-600'
                        }
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        Order #{order.id.slice(0, 8)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.quantity} kg
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 text-sm">
                      KSh {order.totalAmount.toLocaleString()}
                    </p>
                    <p className={`text-xs ${
                      order.status === 'COMPLETED' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {order.status.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Farmer-specific: Active Listings */}
        {isFarmer && (
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-base font-semibold mb-3 flex items-center">
              <Package className="mr-2 text-green-600" size={18} />
              My Listings
            </h2>
            
            {(!user.listings || user.listings.length === 0) ? (
              <div className="text-center py-6">
                <Package className="mx-auto text-gray-300 mb-2" size={40} />
                <p className="text-gray-500 text-sm">No active listings</p>
                <button
                  onClick={() => navigate('/farmer')}
                  className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  Create Listing
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {user.listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="p-3 border border-gray-200 rounded-lg hover:border-green-500 transition-colors"
                  >
                    <h3 className="font-semibold text-gray-900 text-sm">{listing.cropType}</h3>
                    <p className="text-xs text-gray-600 mt-0.5">{listing.location}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">{listing.quantityKg} kg</span>
                      <span className="font-semibold text-green-600 text-sm">
                        KSh {listing.pricePerKg}/kg
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
