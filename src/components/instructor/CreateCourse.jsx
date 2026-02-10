import React, { useState } from 'react';
import '../student/Dashboard.css';

const CreateCourse = () => {
  const [courseData, setCourseData] = useState({
    title: '',
    code: '',
    category: '',
    description: '',
    level: 'beginner',
    price: 0,
    duration: 0,
    modules: [],
    prerequisites: [],
    thumbnail: null
  });

  const [newModule, setNewModule] = useState({
    title: '',
    description: '',
    content: ''
  });

  const [newPrerequisite, setNewPrerequisite] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCourseData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddModule = () => {
    if (newModule.title.trim()) {
      setCourseData(prev => ({
        ...prev,
        modules: [...prev.modules, { ...newModule, id: Date.now() }]
      }));
      setNewModule({ title: '', description: '', content: '' });
    }
  };

  const handleAddPrerequisite = () => {
    if (newPrerequisite.trim()) {
      setCourseData(prev => ({
        ...prev,
        prerequisites: [...prev.prerequisites, newPrerequisite]
      }));
      setNewPrerequisite('');
    }
  };

  const handleRemoveModule = (moduleId) => {
    setCourseData(prev => ({
      ...prev,
      modules: prev.modules.filter(module => module.id !== moduleId)
    }));
  };

  const handleRemovePrerequisite = (index) => {
    setCourseData(prev => ({
      ...prev,
      prerequisites: prev.prerequisites.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Course created successfully!');
    // In real app, send data to backend
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Create New Course</h1>
          <p className="dashboard-subtitle">Design and launch your new course</p>
        </div>
        <div className="progress-steps">
          <span className="step active">1. Basic Info</span>
          <span className="step">2. Content</span>
          <span className="step">3. Pricing</span>
          <span className="step">4. Publish</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="course-form">
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Course Title *</label>
              <input
                type="text"
                name="title"
                value={courseData.title}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., Web Development Fundamentals"
                required
              />
            </div>

            <div className="form-group">
              <label>Course Code *</label>
              <input
                type="text"
                name="code"
                value={courseData.code}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., WD101"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={courseData.category}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="">Select Category</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Development</option>
                <option value="data">Data Science</option>
                <option value="design">UI/UX Design</option>
                <option value="business">Business</option>
                <option value="marketing">Digital Marketing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Difficulty Level *</label>
              <select
                name="level"
                value={courseData.level}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (weeks) *</label>
              <input
                type="number"
                name="duration"
                value={courseData.duration}
                onChange={handleInputChange}
                className="form-control"
                min="1"
                max="52"
                required
              />
            </div>

            <div className="form-group">
              <label>Price ($) *</label>
              <input
                type="number"
                name="price"
                value={courseData.price}
                onChange={handleInputChange}
                className="form-control"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Course Description *</label>
            <textarea
              name="description"
              value={courseData.description}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              placeholder="Describe what students will learn..."
              required
            ></textarea>
          </div>
        </div>

        <div className="form-section">
          <h3>Course Modules</h3>
          <div className="module-input">
            <div className="form-grid">
              <div className="form-group">
                <input
                  type="text"
                  value={newModule.title}
                  onChange={(e) => setNewModule({...newModule, title: e.target.value})}
                  className="form-control"
                  placeholder="Module Title"
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  value={newModule.description}
                  onChange={(e) => setNewModule({...newModule, description: e.target.value})}
                  className="form-control"
                  placeholder="Brief Description"
                />
              </div>
            </div>
            <div className="form-group">
              <textarea
                value={newModule.content}
                onChange={(e) => setNewModule({...newModule, content: e.target.value})}
                className="form-control"
                rows="2"
                placeholder="What will be taught in this module?"
              ></textarea>
            </div>
            <button type="button" className="btn btn-outline" onClick={handleAddModule}>
              + Add Module
            </button>
          </div>

          <div className="modules-list">
            {courseData.modules.map((module, index) => (
              <div key={module.id} className="module-item">
                <div className="module-header">
                  <div>
                    <h4>Module {index + 1}: {module.title}</h4>
                    <p>{module.description}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-icon delete"
                    onClick={() => handleRemoveModule(module.id)}
                  >
                    🗑️
                  </button>
                </div>
                <div className="module-content">
                  <p>{module.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3>Prerequisites</h3>
          <div className="prerequisites-input">
            <div className="form-group">
              <input
                type="text"
                value={newPrerequisite}
                onChange={(e) => setNewPrerequisite(e.target.value)}
                className="form-control"
                placeholder="e.g., Basic knowledge of HTML"
              />
            </div>
            <button type="button" className="btn btn-outline" onClick={handleAddPrerequisite}>
              + Add Prerequisite
            </button>
          </div>

          <div className="prerequisites-list">
            {courseData.prerequisites.map((prereq, index) => (
              <div key={index} className="prerequisite-item">
                <span>• {prereq}</span>
                <button
                  type="button"
                  className="btn-icon delete small"
                  onClick={() => handleRemovePrerequisite(index)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-outline">
            Save as Draft
          </button>
          <button type="submit" className="btn btn-primary">
            Create Course
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCourse;