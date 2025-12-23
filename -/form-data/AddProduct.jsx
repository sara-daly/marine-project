import React, { useState, useEffect } from "react";
import { createProduct } from "../../services/productService";
import { getUserID } from "../../utils/auth";
import { createCategory } from "../../services/categoryService";
import "./MyProfile.css";

const AddProduct = () => {
  const userID = getUserID();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [productImages, setProductImages] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryID, setCategoryID] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await createCategory(); 
        setCategories(res.categories || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleImagesChange = (e) => {
    setProductImages([...e.target.files]);
  };

  const handleMainImageChange = (e) => {
    setMainImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("artisanID", userID);
      formData.append("categoryID", "69301128973287d6117e0928");

      productImages.forEach((img) => {
        formData.append("images", img);
      });

      if (mainImage) {
        formData.append("images", mainImage);
      }

      console.log("FormData values:");
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const res = await createProduct(formData);
      console.log("Product created:", res);

      alert("✅ Product added successfully!");
      setTitle("");
      setDescription("");
      setPrice("");
      setProductImages([]);
      setMainImage(null);
      setCategoryID(""); 
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="form-container">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit} className="add-form">
          <label>Title:</label><br />
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required /><br />

          <label>Description:</label><br />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} /><br />

          <label>Price:</label><br />
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required /><br />

          <label>Category:</label>
          <select value={categoryID} onChange={(e) => setCategoryID(e.target.value)} >
            <option value="">-- Select Category --</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>{cat.categoryName}</option>
            ))}
          </select>

          <label>Product Images (multiple):</label><br />
          <input className="file-inputtt" type="file" multiple accept="image/*" onChange={handleImagesChange} /><br />

          <label>Main Image:</label><br />
          <input className="file-inputtt" type="file" accept="image/*" onChange={handleMainImageChange} /><br />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
