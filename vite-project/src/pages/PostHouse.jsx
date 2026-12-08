
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PostHouse.css";

export default function PostHouse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    description: "",
    whatsappNumber: "",
    phoneNumber: "",
  });

  const [pictures, setPictures] = useState([]);
  const [dragging, setDragging] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function addPictures(files) {
    const selectedFiles = Array.from(files).filter((file) =>
      file.type.startsWith("image/")
    );

    if (selectedFiles.length === 0) {
      alert("Please select image files.");
      return;
    }

    const remaining = 5 - pictures.length;

    if (remaining <= 0) {
      alert("You already selected 5 pictures.");
      return;
    }

    if (selectedFiles.length > remaining) {
      alert(`You can only add ${remaining} more picture(s).`);
    }

    setPictures((previous) => [
      ...previous,
      ...selectedFiles.slice(0, remaining),
    ]);
  }

  function handlePictures(e) {
    addPictures(e.target.files);
    e.target.value = "";
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    addPictures(e.dataTransfer.files);
  }

  function removePicture(index) {
    setPictures((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (pictures.length !== 5) {
      alert("Please upload exactly 5 pictures.");
      return;
    }

    const readerPromises = pictures.map((picture) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(picture);
      })
    );

    Promise.all(readerPromises)
      .then((images) => {
        const newHouse = {
          id: Date.now(),
          ...formData,
          pictures: images,
          coverPicture: images[0],
        };

        const savedHouses = JSON.parse(
          localStorage.getItem("myHouses") || "[]"
        );

        savedHouses.push(newHouse);

        localStorage.setItem(
          "myHouses",
          JSON.stringify(savedHouses)
        );

        alert("Your house has been posted successfully!");
        navigate("/my-houses");
      })
      .catch(() => {
        alert("There was a problem uploading your pictures.");
      });
  }

  return (
    <div className="post-house-page">
      <form className="post-house-form" onSubmit={handleSubmit}>
        <h1>Post Your House</h1>
        <p>Enter your house details below.</p>

        <label>House Name</label>
        <input
          type="text"
          name="title"
          placeholder="e.g. Luxury Modern Duplex"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          type="text"
          name="location"
          placeholder="e.g. Lekki, Lagos"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Rental Price (₦)</label>
        <input
          type="number"
          name="price"
          placeholder="Enter rental price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label>Number of Bedrooms</label>
        <input
          type="number"
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
          required
        />

        <label>Number of Bathrooms</label>
        <input
          type="number"
          name="bathrooms"
          value={formData.bathrooms}
          onChange={handleChange}
          required
        />

        <label>House Description</label>
        <textarea
          name="description"
          placeholder="Describe your house..."
          value={formData.description}
          onChange={handleChange}
          required
        />

        <div className="seller-contact-fields">
          <h2>Owner's Contact Details</h2>
          <p>Enter the contact details buyers can use to reach you.</p>

          <label>WhatsApp Number *</label>
          <input
            type="tel"
            name="whatsappNumber"
            placeholder="e.g. 09012345678"
            value={formData.whatsappNumber}
            onChange={handleChange}
            required
          />

          <label>Phone Number *</label>
          <input
            type="tel"
            name="phoneNumber"
            placeholder="e.g. 08012345678"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
        </div>

        <label>Upload 5 House Pictures</label>

        <div
          className={`house-drop-area ${dragging ? "dragging" : ""} ${
            pictures.length === 5 ? "upload-complete" : ""
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📸</div>

          {pictures.length < 5 ? (
            <>
              <h3>Drag and drop your pictures here</h3>
              <p>Or click below to choose pictures</p>

              <label className="choose-pictures">
                Choose Pictures
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePictures}
                />
              </label>
            </>
          ) : (
            <h3>All 5 pictures uploaded successfully!</h3>
          )}

          <p className="picture-progress">
            {pictures.length} / 5 pictures selected
          </p>
        </div>

        <div className="selected-pictures">
          {pictures.map((picture, index) => (
            <div className="selected-picture" key={index}>
              <span>
                {index === 0 ? "⭐ Cover: " : `Picture ${index + 1}: `}
                {picture.name}
              </span>

              <button
                type="button"
                onClick={() => removePicture(index)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button type="submit">Post House →</button>
      </form>
    </div>
  );
}
