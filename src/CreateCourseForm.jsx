import React, { useState } from "react";

export default function CreateCourseForm({ onSaveCourse, goBack }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // ⭐ PUBLISH COURSE
  const handlePublish = () => {
    if (!title || !category || !price) {
      alert("Fill all fields");
      return;
    }

    const newCourse = {
      title,
      category,
      author: "You",
      price: `$${price}`,
      time: "10h",
      color: "bg-green-500",
    };

    onSaveCourse(newCourse);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* FORM CARD */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow">

        <h1 className="text-xl font-bold mb-4">Create Course</h1>

        {/* TITLE */}
        <input
          className="w-full border p-3 rounded mb-3"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* CATEGORY */}
        <select
          className="w-full border p-3 rounded mb-3"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option>Tech</option>
          <option>Science</option>
          <option>Math</option>
        </select>

        {/* PRICE */}
        <input
          className="w-full border p-3 rounded mb-3"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* DESCRIPTION */}
        <textarea
          className="w-full border p-3 rounded mb-3"
          rows={4}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="flex gap-3">
          <button
            onClick={handlePublish}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl"
          >
            Publish Course
          </button>

          <button
            onClick={goBack}
            className="flex-1 border py-3 rounded-xl"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}