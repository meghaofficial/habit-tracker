import { useEffect, useRef, useState } from "react";
import { Search, Upload, X, ImagePlus } from "lucide-react";
import { Icon } from "@iconify/react";
import { ICON_LIBRARY } from "./staticData";
import type { IconAsset, Tab } from "./createRoadmap.types";

interface RoadmapIconPickerProps {
  selectedIcon: IconAsset | null;
  onSelect: (icon: IconAsset | null) => void;
}

const ICON_CATEGORIES = [
  "All",
  "Programming",
  "Development",
  "DSA & CS",
  "System Design",
  "Government Exams",
  "NEET",
  "JEE",
  "Science",
  "Mathematics",
  "Design",
  "Business",
  "Other Skills",
];

export default function RoadmapIconPicker({
  selectedIcon,
  onSelect,
}: RoadmapIconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("explore");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [url, setUrl] = useState("");
  const [urlPreview, setUrlPreview] = useState("");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredIcons = ICON_LIBRARY.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.icon.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSelect = (icon: IconAsset) => {
    onSelect(icon);
    setIsOpen(false);
  };

  const handleLibrarySelect = (item: (typeof ICON_LIBRARY)[number]) => {
    handleSelect({
      id: item.icon,
      name: item.name,
      type: "icon",
      icon: item.icon,
    });
  };

  const handleFileUpload = (file?: File) => {
    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/svg+xml",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload PNG, JPG, WEBP, or SVG.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB.");
      return;
    }

    handleSelect({
      id: crypto.randomUUID(),
      name: file.name,
      type: "upload",
      src: URL.createObjectURL(file),
      file,
    });
  };

  const handleUrlPreview = () => {
    try {
      const parsed = new URL(url);

      if (!["http:", "https:"].includes(parsed.protocol)) {
        alert("Only HTTP and HTTPS URLs are supported.");
        return;
      }

      setUrlPreview(url);
    } catch {
      alert("Please enter a valid image URL.");
    }
  };

  const handleUrlSelect = () => {
    if (!urlPreview) return;

    handleSelect({
      id: crypto.randomUUID(),
      name: "External image",
      type: "url",
      src: urlPreview,
    });
  };

  const renderIcon = (item: IconAsset, size = 22) => {
    if ((item.type === "url" || item.type === "upload") && item.src) {
      return (
        <img
          src={item.src}
          alt={item.name}
          className="w-full h-full object-contain"
        />
      );
    }

    if (item.icon) {
      return <Icon icon={item.icon} width={size} height={size} />;
    }

    return <ImagePlus size={size} />;
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "explore", label: "Explore" },
    { id: "upload", label: "Upload" },
    { id: "url", label: "URL" },
  ];

  return (
    <div ref={wrapperRef} className="relative inline-block mt-4">
      {/* Default selected icon */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Change roadmap icon"
        className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
      >
        {selectedIcon ? (
          renderIcon(selectedIcon, 24)
        ) : (
          <Icon icon="lucide:code-2" width={24} height={24} />
        )}
      </button>

      {/* Popover */}
      {isOpen && (
        <div className="absolute left-0 top-12 z-50 w-87.5 h-50 rounded-lg border border-white/15 bg-[#14151e] shadow-xl p-2 flex flex-col gap-1.5">
          {/* Header */}
          <div className="flex items-center justify-between shrink-0">
            <span className="text-xs font-semibold">Choose icon</span>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <X size={14} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-3 border-b border-gray-200 dark:border-gray-700 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-[11px] py-1 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-violet-300 text-violet-400 font-medium"
                    : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Explore */}
          {activeTab === "explore" && (
            <div className="flex-1 min-h-0 flex flex-col gap-1.5">
              {/* Search */}
              <div className="flex items-center gap-1.5 h-6 px-2 border border-gray-200 dark:border-gray-700 rounded-md shrink-0">
                <Search size={12} className="text-gray-400" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search icons..."
                  className="w-full h-full text-[11px] bg-transparent outline-none"
                />

                {search && (
                  <button type="button" onClick={() => setSearch("")}>
                    <X size={11} className="text-gray-400" />
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="flex gap-2 overflow-x-auto whitespace-nowrap hide-scrollbar shrink-0">
                {ICON_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`text-[10px] shrink-0 ${
                      activeCategory === category
                        ? "text-violet-400 font-semibold"
                        : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Icons */}
              <div className="flex-1 min-h-0 overflow-y-auto">
                <div className="grid grid-cols-10 gap-0.5">
                  {filteredIcons.map((item) => {
                    const isSelected = selectedIcon?.id === item.icon;

                    return (
                      <button
                        key={item.icon}
                        type="button"
                        title={item.name}
                        onClick={() => handleLibrarySelect(item)}
                        className={`w-7 h-7 flex items-center justify-center rounded transition-colors ${
                          isSelected
                            ? "bg-violet-50 dark:bg-violet-950/40 text-violet-400"
                            : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        <Icon icon={item.icon} width={17} height={17} />
                      </button>
                    );
                  })}

                  {filteredIcons.length === 0 && (
                    <p className="col-span-10 text-center text-[11px] text-gray-400 py-3">
                      No icons found.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Upload */}
          {activeTab === "upload" && (
            <div className="flex-1 flex flex-col items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-dashed border-gray-300 dark:border-violet-700 hover:bg-violet-500/50 text-[11px]"
              >
                <Upload size={13} />
                Choose image
              </button>

              <span className="text-[10px] text-gray-400">
                PNG, JPG, WEBP, SVG · Max 5MB
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="hidden"
                onChange={(e) => {
                  handleFileUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          )}

          {/* Image URL */}
          {activeTab === "url" && (
            <div className="flex-1 flex flex-col gap-2 justify-center">
              <div className="flex gap-1">
                <input
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setUrlPreview("");
                  }}
                  placeholder="Paste image URL..."
                  className="flex-1 min-w-0 h-7 px-2 text-[11px] border rounded-md bg-transparent border-gray-200 dark:border-gray-700 outline-none"
                />

                <button
                  type="button"
                  onClick={handleUrlPreview}
                  className="px-2 h-7 text-[10px] rounded-md bg-gray-100 dark:bg-violet-500"
                >
                  Preview
                </button>
              </div>

              {urlPreview && (
                <div className="flex items-center gap-2">
                  <img
                    src={urlPreview}
                    alt="Preview"
                    onError={() => setUrlPreview("")}
                    className="w-9 h-9 object-contain rounded border border-violet-500"
                  />

                  <button
                    type="button"
                    onClick={handleUrlSelect}
                    className="px-2 py-1 text-[10px] bg-violet-600 text-white rounded"
                  >
                    Use image
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
