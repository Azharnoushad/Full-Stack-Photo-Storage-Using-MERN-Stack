import { CloudUploadIcon, PlayIcon, UploadIcon, XIcon } from "lucide-react";
import React, { useRef, useState } from "react";
import Loading from "../common/Loading";

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setDragging] = useState(false);

  const fileInputRef = useRef();

  if (!isOpen) return null;

  const addFiles = (fileList) => {
    const files = Array.from(fileList).filter(
      (file) =>
        file.type.startsWith("image/") || file.type.startsWith("video/"),
    );
    if (files.length === 0) return;

    const newPreviews = files.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video/") ? "video" : "image",
      name: file.name,
    }));

    setSelectedFiles((prev) => [...prev, ...files]);
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleFileChange = (e) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {
    URL.revokeObjectURL(previews[index].url);
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClose = () => {
    previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    setSelectedFiles([]);
    setPreviews([]);
    setDragging(false);
    setUploading(false);
    onClose();
  };

  const handleUpload = () => {
    console.log(selectedFiles);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box-lg">
        {/* header */}
        <div className="modal-header">
          <div className="flex items-center gap-2.5">
            <UploadIcon className="size-5 text-red-600" />
            <h3 className="font-medium text-slate-700 text-base">
              Upload Photos & Videos
            </h3>
          </div>

          <button className="p-1.5 cursor-pointer" onClick={handleClose}>
            <XIcon className="size-5 text-slate-400 hover:text-slate-600" />
          </button>
        </div>

        {/* body */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`upload-dropzone ${isDragging ? "upload-dropzone-active" : "upload-dropzone-idle"}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              hidden
              onChange={handleFileChange}
            />
            <div className="size-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <CloudUploadIcon className="size-7 text-red-600" />
            </div>
            <p className="text-sm font-medium text-slate-800">
              Drag & drop files here, or{" "}
              <span className="text-red-600">browse</span>
            </p>
            <p className="text-xs text-slate-400 mt-1.5">
              JPG, PNG, WEBP, GIF or MP4 · up to 100MB each
            </p>
          </div>

          {previews.length > 0 && (
            <div>
              <p className="text-xs font-medium text-slate-700 mb-3">
                {previews.length} file(s) selected
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {previews.map((preview, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 group"
                  >
                    {preview.type === "video" ? (
                      <>
                        <video
                          src={preview.url}
                          className="size-full object-cover"
                          muted
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <PlayIcon className="size-5 text-white fill-white" />
                        </div>
                      </>
                    ) : (
                      <img
                        src={preview.url}
                        alt={preview.name}
                        className="size-full object-cover"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    >
                      <XIcon className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* footer */}
        <div className="modal-footer gap-2">
          <button type="button" onClick={handleClose} className="btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={handleUpload}
            disabled={uploading || selectedFiles.length === 0}
          >
            {uploading ? (
              <Loading />
            ) : (
              <>
                <UploadIcon className="size-4" />
                Upload
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
