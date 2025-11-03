// src/App.jsx
import React, { useEffect, useState, useMemo } from "react";
import FileExplorer from "./components/FileExplorer";
import SelectionCarousel from "./components/SelectionCarousel";
import SlidePlaceholder from "./components/SlidePlaceholder";
import LayoutPlaceholder from "./components/LayoutPlaceholder";
import MappingSummary from "./components/MappingSummary";
import MappingPanel from "./components/MappingPanel";
import { Zap, Layers, Layout } from "lucide-react";
import { listUploadedFiles, triggerGeneratePPT } from "./api";

// keep your original sample data for local prototype view
const initialFiles = [
  { id: "f1", name: "Project Brief.txt", folder: "Content_Sources", content: "Title Slide: Auto-PPT Generator\n\nKey Features:\n- Scrollable selections", slides: [
    { id: "s1", title: "Title Slide", subtitle: "Auto-PPT Generator" },
    { id: "s2", title: "Key Features", subtitle: "Scrollable selections" },
  ] }
];

const layoutOptions = [
  { id: "l1", title: "Text-Heavy", icon: null, description: "Detailed text focus." },
  { id: "l2", title: "Image + Text", icon: null, description: "Image on left, content on right." },
  { id: "l3", title: "Comparison", icon: null, description: "Two columns." }
];

const groupFilesByFolder = (arr) => {
  const out = { Uploads: [] };
  (arr || []).forEach(f => out.Uploads.push(f));
  return out;
};

const App = () => {
  const [files, setFiles] = useState(initialFiles);
  const [folders] = useState(["Uploads", "Content_Sources"]);
  const [activeFolder] = useState("Uploads");
  const [selectedFileName, setSelectedFileName] = useState(null);
  const [message, setMessage] = useState(null);
  const [backendFiles, setBackendFiles] = useState([]); // files returned by backend
  const [selectedSlideId, setSelectedSlideId] = useState(initialFiles[0].slides[0].id);
  const [mappings, setMappings] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch backend file list once component mounts / on refresh
  const refreshBackendFiles = async () => {
    try {
      const data = await listUploadedFiles(); // expected array or {files:[]}
      const filesArr = Array.isArray(data) ? data : data.files || [];
      setBackendFiles(filesArr);
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Failed to fetch files" });
    }
  };

  useEffect(() => { refreshBackendFiles(); }, []);

  // combined view for explorer (grouping function)
  const filesByFolder = useMemo(() => {
    return groupFilesByFolder(backendFiles);
  }, [backendFiles]);

  // map values from mapping panel
  const handleMappingUpdate = (mapObj) => {
    setMappings(mapObj);
  };

  const handleGenerate = async () => {
    setMessage({ type: "info", text: "Triggering generation on backend..." });
    setIsGenerating(true);
    try {
      const res = await triggerGeneratePPT();
      setMessage({ type: "success", text: res?.message || "PPT generated on server (generated/ folder)" });
      // optionally refresh list or state if you want to show the generated filename
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Generate failed" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-['Inter']">
      <header className="max-w-7xl mx-auto mb-6">
        <h1 className="text-4xl font-extrabold text-gray-900 flex items-center">
          <Zap className="w-8 h-8 text-indigo-500 mr-2" /> Professional Auto-PPT System
        </h1>
        <p className="text-gray-500 mt-1">Intelligent Content-to-Slide Mapping Interface</p>
      </header>

      {message && (
        <div className={`max-w-7xl mx-auto p-3 mb-6 rounded-xl text-sm font-medium ${message.type === "success" ? "bg-green-100 text-green-700" : message.type === "error" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>
          {message.text}
        </div>
      )}

      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 h-[80vh] flex">
        <FileExplorer
          folders={folders}
          activeFolder={activeFolder}
          onFileSelect={(name) => setSelectedFileName(name)}
          onFilesChange={() => filesByFolder}
          setMessage={setMessage}
          refreshFiles={refreshBackendFiles}
        />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Content Viewer: <span className="text-indigo-600">{selectedFileName || "No file selected"}</span></h2>
            <div className="bg-gray-50 p-4 rounded-xl border text-sm mb-4 max-h-36 overflow-y-auto">
              {/* show file content preview only for backend files (optional) */}
              {selectedFileName ? <pre className="whitespace-pre-wrap">{`(Backend file) ${selectedFileName}`}</pre> : "Please select a backend file to preview."}
            </div>
          </div>

          <SelectionCarousel title="Slides (example from local proto)" items={initialFiles[0].slides} selectedId={selectedSlideId} onSelect={setSelectedSlideId} RenderItem={SlidePlaceholder} Icon={Layers} />

          <SelectionCarousel title={`Layouts for: ${initialFiles[0].slides.find(s=>s.id===selectedSlideId)?.title || "select"}`} items={layoutOptions} selectedId={mappings[selectedSlideId]} onSelect={(id)=> {
            setMappings(prev => ({ ...prev, [selectedSlideId]: id }));
          }} RenderItem={LayoutPlaceholder} Icon={Layout} />
        </main>

        <aside className="w-80 bg-gray-50 border-l border-gray-200 p-6 flex flex-col">
          <MappingSummary slides={initialFiles[0].slides} mappings={mappings} onSelect={(id) => setSelectedSlideId(id)} />
          <div className="mt-4">
            <MappingPanel slides={initialFiles[0].slides} onMap={handleMappingUpdate} />
          </div>

          <button onClick={handleGenerate} disabled={isGenerating} className={`mt-6 py-3 rounded-xl text-white font-bold ${isGenerating ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"}`}>
            {isGenerating ? "Generating..." : "Generate PPT on Server"}
          </button>
        </aside>
      </div>
    </div>
  );
};

export default App;
