'use client';

import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Pill, 
  Package, 
  AlertTriangle, 
  TrendingUp,
  Plus,
  Edit
} from 'lucide-react';
import { mockMedicines } from '@/lib/data';

export default function PharmacyDashboard() {
  const { t } = useTranslation();

  const totalMedicines = mockMedicines.length;
  const inStock = mockMedicines.filter(med => med.stock > 0).length;
  const lowStock = mockMedicines.filter(med => med.stock > 0 && med.stock < 50).length;
  const outOfStock = mockMedicines.filter(med => med.stock === 0).length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Medicines</p>
                <p className="text-3xl font-bold">{totalMedicines}</p>
              </div>
              <Pill className="w-10 h-10 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">In Stock</p>
                <p className="text-3xl font-bold">{inStock}</p>
              </div>
              <Package className="w-10 h-10 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Low Stock</p>
                <p className="text-3xl font-bold">{lowStock}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-orange-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Out of Stock</p>
                <p className="text-3xl font-bold">{outOfStock}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-500">
              <Plus className="w-5 h-5 mr-3" />
              Add New Medicine
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Edit className="w-5 h-5 mr-3" />
              Update Stock
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Package className="w-5 h-5 mr-3" />
              View Inventory
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <TrendingUp className="w-5 h-5 mr-3" />
              Sales Report
            </Button>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <span>Low Stock Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockMedicines
                .filter(med => med.stock > 0 && med.stock < 50)
                .map((medicine) => (
                  <div key={medicine.id} className="bg-orange-50 rounded-lg p-3">
                    <div className="font-medium text-orange-800">{medicine.name}</div>
                    <div className="text-sm text-gray-600">Stock: {medicine.stock} units</div>
                    <div className="text-xs text-orange-600">{medicine.category}</div>
                  </div>
                ))}
              {lowStock === 0 && (
                <p className="text-gray-500 text-center py-4">No low stock items</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Out of Stock */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span>Out of Stock</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockMedicines
                .filter(med => med.stock === 0)
                .map((medicine) => (
                  <div key={medicine.id} className="bg-red-50 rounded-lg p-3">
                    <div className="font-medium text-red-800">{medicine.name}</div>
                    <div className="text-sm text-gray-600">Price: ₹{medicine.price}</div>
                    <div className="text-xs text-red-600">{medicine.category}</div>
                  </div>
                ))}
              {outOfStock === 0 && (
                <p className="text-gray-500 text-center py-4">All items in stock</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medicine Inventory */}
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-blue-500" />
            <span>{t('medicineStock')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mockMedicines.map((medicine) => (
              <div key={medicine.id} className={`rounded-lg p-4 ${
                medicine.stock === 0 ? 'bg-red-50 border border-red-200' :
                medicine.stock < 50 ? 'bg-orange-50 border border-orange-200' :
                'bg-green-50 border border-green-200'
              }`}>
                <div className={`font-medium mb-2 ${
                  medicine.stock === 0 ? 'text-red-800' :
                  medicine.stock < 50 ? 'text-orange-800' :
                  'text-green-800'
                }`}>
                  {medicine.name}
                </div>
                <div className="text-sm text-gray-600 mb-1">{medicine.category}</div>
                <div className="text-sm text-gray-600 mb-2">₹{medicine.price}</div>
                <div className={`text-sm font-medium ${
                  medicine.stock === 0 ? 'text-red-600' :
                  medicine.stock < 50 ? 'text-orange-600' :
                  'text-green-600'
                }`}>
                  {medicine.stock === 0 ? t('outOfStock') : `${medicine.stock} units`}
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Expires: {medicine.expiryDate}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}