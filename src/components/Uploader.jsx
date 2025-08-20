import { useState, useRef } from 'react';
import { Upload, Camera, X, AlertCircle, CheckCircle } from 'lucide-react';

function Uploader({ maxFiles = 5, acceptedTypes = ['image/jpeg', 'image/png'], onUpload }) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    processFiles(selectedFiles);
  };

  const processFiles = async (newFiles) => {
    // Validate file types and sizes
    const validFiles = newFiles.filter(file => {
      if (!acceptedTypes.includes(file.type)) {
        alert(`File ${file.name} is not a supported format`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert(`File ${file.name} is too large (max 5MB)`);
        return false;
      }
      return true;
    });

    // Check total file limit
    if (files.length + validFiles.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    setUploading(true);

    // Process each file
    const processedFiles = await Promise.all(
      validFiles.map(async (file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            // Extract EXIF data (mock implementation)
            const hasLocation = Math.random() > 0.5; // Mock EXIF location check
            
            resolve({
              id: Date.now() + Math.random(),
              file,
              preview: e.target.result,
              name: file.name,
              size: file.size,
              hasLocation,
              uploaded: false
            });
          };
          reader.readAsDataURL(file);
        });
      })
    );

    const updatedFiles = [...files, ...processedFiles];
    setFiles(updatedFiles);
    setUploading(false);

    // Simulate upload process
    processedFiles.forEach((fileObj, index) => {
      setTimeout(() => {
        setFiles(prev => 
          prev.map(f => 
            f.id === fileObj.id ? { ...f, uploaded: true } : f
          )
        );
        
        // Call onUpload after all files are processed
        if (index === processedFiles.length - 1) {
          onUpload(updatedFiles);
        }
      }, 1000 + index * 500);
    });
  };

  const removeFile = (fileId) => {
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    onUpload(updatedFiles);
  };

  const openCamera = () => {
    // In a real app, this would open camera capture
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="flex justify-center space-x-4">
            <Upload className="w-12 h-12 text-gray-400" />
            <Camera className="w-12 h-12 text-gray-400" />
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload Photos
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your images here, or click to browse
            </p>
            
            <div className="flex justify-center space-x-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn btn-primary"
                disabled={uploading || files.length >= maxFiles}
              >
                <Upload className="w-4 h-4" />
                Browse Files
              </button>
              
              <button
                type="button"
                onClick={openCamera}
                className="btn btn-outline"
                disabled={uploading || files.length >= maxFiles}
              >
                <Camera className="w-4 h-4" />
                Take Photo
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-500">
            Supported formats: JPEG, PNG • Max size: 5MB • Max files: {maxFiles}
          </p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Upload Progress */}
      {uploading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="loading mr-3"></div>
            <span className="text-blue-800">Processing files...</span>
          </div>
        </div>
      )}

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">
            Uploaded Files ({files.length}/{maxFiles})
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {files.map((fileObj) => (
              <div key={fileObj.id} className="relative group">
                <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-square">
                  <img
                    src={fileObj.preview}
                    alt={fileObj.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Upload Status */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    {fileObj.uploaded ? (
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    ) : (
                      <div className="loading border-white"></div>
                    )}
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFile(fileObj.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* EXIF Location Indicator */}
                  {fileObj.hasLocation && (
                    <div className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      Location ✓
                    </div>
                  )}
                </div>
                
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {fileObj.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(fileObj.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <strong>Photo Tips:</strong>
            <ul className="mt-1 space-y-1 list-disc list-inside">
              <li>Include photos of rooms, common areas, and building exterior</li>
              <li>Take photos in good lighting conditions</li>
              <li>Enable location services to verify photo authenticity</li>
              <li>Avoid blurry or dark images</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Uploader;