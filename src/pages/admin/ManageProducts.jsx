import React, { useState } from 'react'
import './ManageProducts.css'

const ManageProducts = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Organic Fertilizer',
      category: 'Fertilizers',
      price: 49.99,
      stock: 150,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Corn Seeds Premium',
      category: 'Seeds',
      price: 25.00,
      stock: 300,
      status: 'Active'
    },
    {
      id: 3,
      name: 'Irrigation Sprinkler',
      category: 'Equipment',
      price: 199.99,
      stock: 45,
      status: 'Active'
    },
    {
      id: 4,
      name: 'Pesticide Spray',
      category: 'Chemicals',
      price: 35.50,
      stock: 0,
      status: 'Out of Stock'
    },
    {
      id: 5,
      name: 'Soil pH Tester',
      category: 'Tools',
      price: 89.99,
      stock: 25,
      status: 'Active'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    status: 'Active'
  })

  const categories = ['All', 'Fertilizers', 'Seeds', 'Equipment', 'Chemicals', 'Tools']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'All' || product.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.category && newProduct.price && newProduct.stock) {
      const product = {
        id: products.length + 1,
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock)
      }
      setProducts([...products, product])
      setNewProduct({ name: '', category: '', price: '', stock: '', status: 'Active' })
      setShowAddForm(false)
    }
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setNewProduct(product)
    setShowAddForm(true)
  }

  const handleUpdateProduct = () => {
    setProducts(products.map(p => 
      p.id === editingProduct.id 
        ? { ...newProduct, price: parseFloat(newProduct.price), stock: parseInt(newProduct.stock) }
        : p
    ))
    setEditingProduct(null)
    setNewProduct({ name: '', category: '', price: '', stock: '', status: 'Active' })
    setShowAddForm(false)
  }

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id))
    }
  }

  return (
    <div className="manage-products">
      <div className="products-header">
        <h1>Manage Products</h1>
        <button 
          className="add-product-btn"
          onClick={() => setShowAddForm(true)}
        >
          + Add New Product
        </button>
      </div>

      <div className="products-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-dropdown">
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {showAddForm && (
        <div className="product-form-overlay">
          <div className="product-form">
            <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
              />
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
              >
                <option value="">Select Category</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
              />
              <input
                type="number"
                placeholder="Stock Quantity"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
              />
              <select
                value={newProduct.status}
                onChange={(e) => setNewProduct({...newProduct, status: e.target.value})}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            <div className="form-actions">
              <button 
                className="save-btn"
                onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
              >
                {editingProduct ? 'Update' : 'Add'} Product
              </button>
              <button 
                className="cancel-btn"
                onClick={() => {
                  setShowAddForm(false)
                  setEditingProduct(null)
                  setNewProduct({ name: '', category: '', price: '', stock: '', status: 'Active' })
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="products-table">
        <div className="table-header">
          <span>Product Name</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        
        {filteredProducts.map(product => (
          <div key={product.id} className="table-row">
            <span className="product-name">{product.name}</span>
            <span className="product-category">{product.category}</span>
            <span className="product-price">${product.price}</span>
            <span className="product-stock">{product.stock}</span>
            <span className={`product-status ${product.status.toLowerCase().replace(' ', '-')}`}>
              {product.status}
            </span>
            <div className="product-actions">
              <button 
                className="edit-btn"
                onClick={() => handleEditProduct(product)}
              >
                Edit
              </button>
              <button 
                className="delete-btn"
                onClick={() => handleDeleteProduct(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>No products found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default ManageProducts