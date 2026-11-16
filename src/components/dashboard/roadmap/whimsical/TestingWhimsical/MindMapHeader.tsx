import React, { useState } from "react";
import {
  Search,
  Download,
  Upload,
  Sparkles,
  LayoutTemplate,
  ChevronDown,
  X,
  ChevronUp,
  FileDown,
  FileCode,
  Check,
  CheckCircle2,
} from "lucide-react";
import { TEMPLATES } from "./constants";

interface MindMapHeaderProps {
  title: string;
  totalNodes: number;
  completedTasks: number;
  totalTasks: number;
  searchQuery: string;
  searchResultsCount: number;
  currentMatchIndex: number;
  onSearchChange: (query: string) => void;
  onNextMatch: () => void;
  onPrevMatch: () => void;
  onSelectTemplate: (templateKey: string) => void;
  onExportJson: () => void;
  onExportMarkdown: () => void;
  onExportPng: () => void;
  onImportJson: (file: File) => void;
  onAiAutoExpand: () => void;
}

export const MindMapHeader: React.FC<MindMapHeaderProps> = ({
  title,
  totalNodes,
  completedTasks,
  totalTasks,
  searchQuery,
  searchResultsCount,
  currentMatchIndex,
  onSearchChange,
  onNextMatch,
  onPrevMatch,
  onSelectTemplate,
  onExportJson,
  onExportMarkdown,
  onExportPng,
  onImportJson,
  onAiAutoExpand,
}) => {
  const [showTemplates, setShowTemplates] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
    }
  };

  return (
    <div className="absolute top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-none select-none">
      {/* Left side: Title & Stats */}
      <div className="flex items-center gap-2.5 bg-[#182030]/90 light:bg-white/90 p-2 px-3.5 rounded-2xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md pointer-events-auto">
        <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
        <span className="font-semibold text-white light:text-slate-900 text-sm tracking-wide">
          {title}
        </span>
        <div className="h-4 w-[1px] bg-white/15 light:bg-slate-300 mx-1" />

        {/* Stats Pill */}
        <span className="text-xs text-gray-400 light:text-slate-500">
          {totalNodes} nodes
        </span>
        {totalTasks > 0 && (
          <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
            <CheckCircle2 size={12} />
            {completedTasks}/{totalTasks}
          </span>
        )}
      </div>

      {/* Center: Search Bar */}
      <div className="flex items-center gap-1 bg-[#182030]/90 light:bg-white/90 px-3 py-1.5 rounded-2xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md pointer-events-auto w-64 sm:w-72">
        <Search size={14} className="text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search mind map (Ctrl+F)..."
          className="bg-transparent border-none outline-none text-xs text-white light:text-slate-800 placeholder-gray-400 flex-1 px-1"
        />
        {searchQuery && (
          <>
            <span className="text-[10px] text-gray-400">
              {searchResultsCount > 0
                ? `${currentMatchIndex + 1}/${searchResultsCount}`
                : "0 found"}
            </span>
            <div className="flex items-center">
              <button
                type="button"
                onClick={onPrevMatch}
                className="p-0.5 hover:bg-white/10 rounded cursor-pointer text-gray-300"
              >
                <ChevronUp size={12} />
              </button>
              <button
                type="button"
                onClick={onNextMatch}
                className="p-0.5 hover:bg-white/10 rounded cursor-pointer text-gray-300"
              >
                <ChevronDown size={12} />
              </button>
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="p-0.5 hover:bg-white/10 rounded cursor-pointer text-gray-300 ml-0.5"
              >
                <X size={12} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Right side: Templates, AI, Export & Import */}
      <div className="flex items-center gap-2 pointer-events-auto">
        {/* AI Auto-Expand Button */}
        <button
          type="button"
          onClick={onAiAutoExpand}
          className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium px-3 py-2 rounded-xl shadow-lg transition cursor-pointer"
          title="Auto-generate idea branches with AI"
        >
          <Sparkles size={14} />
          <span className="hidden sm:inline">AI Expand</span>
        </button>

        {/* Templates Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowTemplates(!showTemplates);
              setShowExport(false);
            }}
            className="flex items-center gap-1.5 bg-[#182030]/90 light:bg-white/90 hover:bg-[#222d42] text-white light:text-slate-800 text-xs font-medium px-3 py-2 rounded-xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md transition cursor-pointer"
          >
            <LayoutTemplate size={14} />
            <span className="hidden md:inline">Templates</span>
            <ChevronDown size={12} />
          </button>

          {showTemplates && (
            <div className="absolute right-0 top-11 bg-[#1e293b] light:bg-white p-2 rounded-xl shadow-2xl border border-white/10 light:border-slate-200 w-52 flex flex-col gap-1 z-50">
              {Object.entries(TEMPLATES).map(([key, t]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onSelectTemplate(key);
                    setShowTemplates(false);
                  }}
                  className="flex items-center gap-2 px-2.5 py-2 text-left text-xs rounded-lg hover:bg-white/10 light:hover:bg-slate-100 text-gray-200 light:text-slate-800 cursor-pointer transition"
                >
                  <span className="text-sm">{t.icon}</span>
                  <span className="font-medium truncate">{t.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Export Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowExport(!showExport);
              setShowTemplates(false);
            }}
            className="flex items-center gap-1.5 bg-[#182030]/90 light:bg-white/90 hover:bg-[#222d42] text-white light:text-slate-800 text-xs font-medium px-3 py-2 rounded-xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md transition cursor-pointer"
          >
            <Download size={14} />
            <span className="hidden md:inline">Export</span>
            <ChevronDown size={12} />
          </button>

          {showExport && (
            <div className="absolute right-0 top-11 bg-[#1e293b] light:bg-white p-2 rounded-xl shadow-2xl border border-white/10 light:border-slate-200 w-48 flex flex-col gap-1 z-50">
              <button
                type="button"
                onClick={() => {
                  onExportPng();
                  setShowExport(false);
                }}
                className="flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-white/10 light:hover:bg-slate-100 text-gray-200 light:text-slate-800 cursor-pointer"
              >
                <FileDown size={14} className="text-indigo-400" />
                <span>Export as Image (PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onExportJson();
                  setShowExport(false);
                }}
                className="flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-white/10 light:hover:bg-slate-100 text-gray-200 light:text-slate-800 cursor-pointer"
              >
                <FileCode size={14} className="text-emerald-400" />
                <span>Download JSON</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onExportMarkdown();
                  setCopiedMd(true);
                  setTimeout(() => setCopiedMd(false), 2000);
                  setShowExport(false);
                }}
                className="flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-white/10 light:hover:bg-slate-100 text-gray-200 light:text-slate-800 cursor-pointer"
              >
                {copiedMd ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <FileDown size={14} className="text-amber-400" />
                )}
                <span>Copy Markdown Outline</span>
              </button>
            </div>
          )}
        </div>

        {/* Import JSON button */}
        <label className="flex items-center gap-1.5 bg-[#182030]/90 light:bg-white/90 hover:bg-[#222d42] text-white light:text-slate-800 text-xs font-medium px-3 py-2 rounded-xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md transition cursor-pointer">
          <Upload size={14} />
          <span className="hidden md:inline">Import</span>
          <input
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};

