import React, { useState } from "react";
import "./css/FeedbackForm.css";



function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    rating: "",
    comments: "",
    file: null,
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.course || !formData.rating || !formData.comments || !formData.file) {
      alert("Please fill all fields and upload a file before submission.");
      return;
    }

    console.log("Feedback Submitted:", formData);
    setSuccess(true);
    setFormData({
      name: "",
      course: "",
      rating: "",
      comments: "",
      file: null,
    });
  };

  return (
    <div className="container">
      <h2>Student Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />

        <label>Course:</label>
        <input type="text" name="course" value={formData.course} onChange={handleChange} />

        <label>Rating (1-5):</label>
        <input type="number" name="rating" min="1" max="5" value={formData.rating} onChange={handleChange} />

        <label>Comments:</label>
        <textarea name="comments" value={formData.comments} onChange={handleChange}></textarea>

        <label>Upload File:</label>
        <input type="file" name="file" onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>

      {success && <p className="success-message">✅ Feedback submitted successfully!</p>}
    </div>
  );
}

export default FeedbackForm;
