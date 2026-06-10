import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductForm = ({ isOpen, onClose, product }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    salePrice: '',
    stock: '',
    slug: '',
    tags: '',
    status: 'Selling',
    published: true,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price || '',
        salePrice: product.salePrice || '',
        stock: product.stock || '',
        slug: product.slug || '',
        tags: product.tags ? product.tags.join(', ') : '',
        status: product.status || 'Selling',
        published: product.published !== undefined ? product.published : true,
      });
    }
  }, [product]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        price: parseFloat(formData.price),
        salePrice: formData.salePrice ? parseFloat(formData.salePrice) : null,
        stock: parseInt(formData.stock),
        slug: formData.slug,
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(t => t) : [],
        status: formData.status,
        published: formData.published,
      };

      if (product) {
        // Update existing product
        await axios.put(`${API}/products/${product.id}`, payload);
        toast.success('Product updated successfully');
      } else {
        // Create new product
        await axios.post(`${API}/products`, payload);
        toast.success('Product created successfully');
      }

      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="product-form-dialog">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div>
              <DialogTitle className="text-2xl font-semibold">
                {product ? 'Edit Product' : 'Add Product'}
              </DialogTitle>
              <p className="text-sm text-gray-500 mt-1">
                Add your product and necessary information from here
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              data-testid="close-form-btn"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Basic Info Section */}
          <div>
            <h3 className="text-lg font-medium text-emerald-600 mb-4 border-b-2 border-emerald-500 pb-2 inline-block">
              Basic Info
            </h3>

            <div className="space-y-4 mt-4">
              {/* Product Name */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="name" className="text-right">
                  Product Title/Name
                </Label>
                <div className="col-span-3">
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Product Title/Name"
                    required
                    data-testid="product-name-input"
                  />
                </div>
              </div>

              {/* Product Description */}
              <div className="grid grid-cols-4 gap-4 items-start">
                <Label htmlFor="description" className="text-right pt-2">
                  Product Description
                </Label>
                <div className="col-span-3">
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Product Description"
                    rows={4}
                    data-testid="product-description-input"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="category" className="text-right">
                  Category
                </Label>
                <div className="col-span-3">
                  <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                    <SelectTrigger data-testid="category-select">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Men">Men</SelectItem>
                      <SelectItem value="Women">Women</SelectItem>
                      <SelectItem value="Real Life Disney Princess">Real Life Disney Princess</SelectItem>
                      <SelectItem value="Skin Care">Skin Care</SelectItem>
                      <SelectItem value="Fresh Vegetable">Fresh Vegetable</SelectItem>
                      <SelectItem value="Fresh Fruits">Fresh Fruits</SelectItem>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Fashion">Fashion</SelectItem>
                      <SelectItem value="Home & Garden">Home & Garden</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Product Price */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="price" className="text-right">
                  Product Price
                </Label>
                <div className="col-span-3">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => handleChange('price', e.target.value)}
                      placeholder="0"
                      className="pl-7"
                      required
                      data-testid="product-price-input"
                    />
                  </div>
                </div>
              </div>

              {/* Sale Price */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="salePrice" className="text-right">
                  Sale Price
                </Label>
                <div className="col-span-3">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <Input
                      id="salePrice"
                      type="number"
                      step="0.01"
                      value={formData.salePrice}
                      onChange={(e) => handleChange('salePrice', e.target.value)}
                      placeholder="0"
                      className="pl-7"
                      data-testid="product-sale-price-input"
                    />
                  </div>
                </div>
              </div>

              {/* Product Quantity */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="stock" className="text-right">
                  Product Quantity
                </Label>
                <div className="col-span-3">
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => handleChange('stock', e.target.value)}
                    placeholder="0"
                    required
                    data-testid="product-stock-input"
                  />
                </div>
              </div>

              {/* Product Slug */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="slug" className="text-right">
                  Product Slug
                </Label>
                <div className="col-span-3">
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => handleChange('slug', e.target.value)}
                    placeholder="Product Slug"
                    required
                    data-testid="product-slug-input"
                  />
                </div>
              </div>

              {/* Product Tags */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="tags" className="text-right">
                  Product Tags
                </Label>
                <div className="col-span-3">
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => handleChange('tags', e.target.value)}
                    placeholder="Product Tag (Write then press enter to add new tag)"
                    data-testid="product-tags-input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              data-testid="cancel-btn"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
              disabled={loading}
              data-testid="submit-product-btn"
            >
              {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;