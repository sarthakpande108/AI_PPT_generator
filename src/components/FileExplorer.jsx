// src/components/FileExplorer.jsx
import React, { useState } from "react";
import { UploadCloud, Folder, File as FileIc, Trash2, HardDrive } from "lucide-react";
import { uploadFileToBackend, listUploadedFiles, deleteUploadedFile } from "../api";

const FileExplorer = ({ folders, activeFolder, onFileSelect, onFilesChange, setMessage, refreshFiles }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setSelectedFile(f);
  };

  const handleUploadClick = async () => {
    if (!selectedFile) {
      setMessage({ type: "error", text: "Select a .txt file first." });
      return;
    }
    setUploading(true);
    setMessage({ type: "info", text: `Uploading ${selectedFile.name} ...` });
    try {
      await uploadFileToBackend(selectedFile);
      setMessage({ type: "success", text: `Uploaded ${selectedFile.name}` });
      setSelectedFile(null);
      // refresh list from backend
      await refreshFiles();
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Upload failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (filename, e) => {
    e.stopPropagation();
    try {
      await deleteUploadedFile(filename);
      setMessage({ type: "success", text: `Deleted ${filename}` });
      await refreshFiles();
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Delete failed" });
    }
  };

  return (
    <div className="w-72 bg-gray-50 border-r border-gray-200 p-6 flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-800 flex items-center mb-4 border-b pb-3">
        <HardDrive className="w-5 h-5 text-indigo-500 mr-2" />
        Source File Explorer
      </h2>

      <div className="mb-4">
        <p className="text-xs text-gray-600 mb-2">Upload Destination: <strong className="text-indigo-600">{activeFolder}</strong></p>

        <label className="flex items-center bg-indigo-500 text-white py-2 px-3 rounded-lg cursor-pointer justify-center gap-2 hover:bg-indigo-600">
          <UploadCloud className="w-4 h-4" />
          <span className="text-sm">Choose File</span>
          <input type="file" accept=".txt" className="hidden" onChange={handleFileChange} />
        </label>

        <div className="mt-2 flex gap-2">
          <button
            onClick={handleUploadClick}
            disabled={!selectedFile || uploading}
            className={`flex-1 py-2 rounded-md text-white font-semibold ${uploading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"}`}
          >
            {uploading ? "Uploading..." : "Upload & Save"}
          </button>
          <button
            onClick={() => { setSelectedFile(null); setMessage(null); }}
            className="py-2 px-3 rounded-md bg-gray-200 text-gray-700 font-medium"
          >
            Clear
          </button>
        </div>
        {selectedFile && (
          <div className="mt-2 text-sm text-gray-700">
            Selected: <strong>{selectedFile.name}</strong>
          </div>
        )}
      </div>

      <div className="overflow-y-auto flex-1">
        {folders.map(folder => (
          <div key={folder} className="mb-3">
            <div className={`p-2 rounded-lg ${folder === activeFolder ? "bg-indigo-200 text-indigo-800" : "bg-gray-100 text-gray-700"}`}>
              <Folder className="inline mr-2 w-4 h-4" />
              {folder}
            </div>
            <div className="pl-4 mt-2 space-y-1">
              {/* file list is managed by parent via refresh */}
              {onFilesChange && onFilesChange()[folder]?.length ? (
                onFilesChange()[folder].map(f => (
                  <div key={f} className="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => onFileSelect(f)}>
                      <FileIc className="w-4 h-4" />
                      <span className="text-sm truncate">{f}</span>
                    </div>
                    <button onClick={(e) => handleDelete(f, e)} className="text-gray-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-400 pl-1">No files</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileExplorer;
