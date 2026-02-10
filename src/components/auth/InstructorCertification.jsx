import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Certification.css';

const InstructorCertification = () => {
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState({
    degreeCertificate: null,
    teachingCertificate: null,
    idProof: null,
    experienceLetter: null
  });

  const [uploadProgress, setUploadProgress] = useState({});
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (certType, e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        alert('Please upload PDF, JPEG, or PNG files only');
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      setCertificates(prev => ({
        ...prev,
        [certType]: file
      }));
    }
  };

  const simulateUpload = (certType) => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(prev => ({ ...prev, [certType]: progress }));
        if (progress >= 100) {
          clearInterval(interval);
          resolve();
        }
      }, 100);
    });
  };

  const handleUpload = async () => {
    const requiredCerts = ['degreeCertificate', 'teachingCertificate', 'idProof'];
    const missingCerts = requiredCerts.filter(cert => !certificates[cert]);
    
    if (missingCerts.length > 0) {
      alert(`Please upload: ${missingCerts.map(c => c.replace(/([A-Z])/g, ' $1')).join(', ')}`);
      return;
    }

    setIsUploading(true);
    
    try {
      // Simulate upload for each certificate
      for (const certType of Object.keys(certificates)) {
        if (certificates[certType]) {
          await simulateUpload(certType);
        }
      }
      
      // Save certification status
      localStorage.setItem('instructorCertified', 'true');
      localStorage.setItem('certificationDate', new Date().toISOString());
      
      alert('Certificates uploaded successfully! Account under verification.');
      navigate('/instructor-dashboard');
    } catch (error) {
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSkip = () => {
    const confirmSkip = window.confirm(
      'You can skip for now, but you need to upload certificates before you can create courses. Continue?'
    );
    if (confirmSkip) {
      navigate('/instructor-dashboard');
    }
  };

  const CertificateCard = ({ title, description, certType, required }) => (
    <div className="certificate-card">
      <div className="certificate-header">
        <h3>{title}</h3>
        {required && <span className="required-badge">Required</span>}
      </div>
      <p className="certificate-description">{description}</p>
      
      <div className="file-upload-area">
        {certificates[certType] ? (
          <div className="file-preview">
            <span className="file-name">{certificates[certType].name}</span>
            <span className="file-size">
              {(certificates[certType].size / 1024 / 1024).toFixed(2)} MB
            </span>
            {uploadProgress[certType] && (
              <div className="upload-progress">
                <div 
                  className="progress-bar" 
                  style={{ width: `${uploadProgress[certType]}%` }}
                ></div>
              </div>
            )}
          </div>
        ) : (
          <label className="upload-label">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileChange(certType, e)}
              hidden
            />
            <div className="upload-placeholder">
              <span className="upload-icon">📄</span>
              <span>Click to upload or drag and drop</span>
              <small>PDF, JPG, PNG (Max 5MB)</small>
            </div>
          </label>
        )}
      </div>
      
      <div className="certificate-guidelines">
        <strong>Guidelines:</strong>
        <ul>
          <li>Clear, readable document</li>
          <li>All corners visible</li>
          <li>File size under 5MB</li>
          <li>No password protection</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="certification-page">
      <div className="certification-container">
        <div className="certification-header">
          <h1>Instructor Certification</h1>
          <p>
            Please upload the required documents to verify your credentials. 
            This helps us maintain quality standards for our platform.
          </p>
        </div>

        <div className="certificates-grid">
          <CertificateCard
            title="Degree Certificate"
            description="Official degree certificate from recognized university"
            certType="degreeCertificate"
            required={true}
          />
          
          <CertificateCard
            title="Teaching Certificate"
            description="Teaching license or certification"
            certType="teachingCertificate"
            required={true}
          />
          
          <CertificateCard
            title="ID Proof"
            description="Government issued ID (Passport, Driver's License, etc.)"
            certType="idProof"
            required={true}
          />
          
          <CertificateCard
            title="Experience Letter"
            description="Previous employment experience letter (Optional but recommended)"
            certType="experienceLetter"
            required={false}
          />
        </div>

        <div className="certification-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleUpload}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Upload Documents'}
          </button>
          
          <button
            className="btn btn-outline btn-lg"
            onClick={handleSkip}
            disabled={isUploading}
          >
            Skip for Now
          </button>
        </div>

        <div className="verification-info">
          <h3>Verification Process</h3>
          <div className="verification-steps">
            <div className="step">
              <span className="step-number">1</span>
              <div className="step-content">
                <h4>Upload Documents</h4>
                <p>Submit required certificates and ID proof</p>
              </div>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <div className="step-content">
                <h4>Review Process</h4>
                <p>Our team verifies your documents (24-48 hours)</p>
              </div>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <div className="step-content">
                <h4>Account Activation</h4>
                <p>Start creating courses after verification</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorCertification;