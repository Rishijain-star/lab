import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  Save,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { ContentSection, ContentSectionType } from "@shared/api";

interface DraftLesson {
  id: string;
  title: string;
  description: string;
  courseId: string;
  labId: string;
  estimatedTime: number;
  sections: ContentSection[];
}

export default function ContentEditor() {
  const [currentLesson, setCurrentLesson] = useState<DraftLesson>({
    id: `lesson-${Date.now()}`,
    title: "New Lesson",
    description: "",
    courseId: "course-aws-1",
    labId: "lab-aws-1-1",
    estimatedTime: 30,
    sections: [],
  });

  const [editingSection, setEditingSection] = useState<ContentSection | null>(null);
  const [sectionType, setSectionType] = useState<ContentSectionType>("text");
  const [showAddSection, setShowAddSection] = useState(false);

  // Form state for new section
  const [sectionData, setSectionData] = useState({
    title: "",
    description: "",
    content: "",
    code: "",
    language: "javascript",
    fileName: "",
    locked: false,
    allowCopy: true,
    allowDownload: false,
    requiresPurchase: false,
    applyWatermark: false,
  });

  const sectionTypes: ContentSectionType[] = [
    "text",
    "code",
    "image",
    "video",
    "pdf",
    "audio",
    "note",
    "challenge",
  ];

  const handleAddSection = () => {
    if (!sectionData.title.trim()) {
      alert("Please enter a section title");
      return;
    }

    const newSection: ContentSection = {
      id: `section-${Date.now()}`,
      order: currentLesson.sections.length + 1,
      type: sectionType,
      title: sectionData.title,
      description: sectionData.description,
      content: ["text", "note"].includes(sectionType) ? sectionData.content : undefined,
      code:
        sectionType === "code"
          ? {
              id: `code-${Date.now()}`,
              language: sectionData.language,
              code: sectionData.code,
              fileName: sectionData.fileName,
            }
          : undefined,
      media:
        ["image", "video", "pdf", "audio"].includes(sectionType)
          ? {
              id: `media-${Date.now()}`,
              url: sectionData.content || "https://placeholder.com/image",
              fileName: sectionData.fileName || "file",
              fileSize: 0,
              mimeType: "image/png",
              uploadedAt: new Date().toISOString(),
              type: sectionType as any,
            }
          : undefined,
      protection: {
        allowCopy: sectionData.allowCopy && !sectionData.locked,
        allowDownload: sectionData.allowDownload && !sectionData.locked,
        allowPrint: !sectionData.locked,
        requiresPurchase: sectionData.requiresPurchase,
        applyWatermark: sectionData.applyWatermark || sectionData.locked,
        accessLevel: sectionData.locked ? "locked" : "public",
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setCurrentLesson({
      ...currentLesson,
      sections: [...currentLesson.sections, newSection],
    });

    // Reset form
    setSectionData({
      title: "",
      description: "",
      content: "",
      code: "",
      language: "javascript",
      fileName: "",
      locked: false,
      allowCopy: true,
      allowDownload: false,
      requiresPurchase: false,
      applyWatermark: false,
    });
    setShowAddSection(false);
  };

  const handleDeleteSection = (sectionId: string) => {
    setCurrentLesson({
      ...currentLesson,
      sections: currentLesson.sections.filter((s) => s.id !== sectionId),
    });
  };

  const handleMoveSectionUp = (index: number) => {
    if (index === 0) return;
    const newSections = [...currentLesson.sections];
    [newSections[index - 1], newSections[index]] = [
      newSections[index],
      newSections[index - 1],
    ];
    setCurrentLesson({
      ...currentLesson,
      sections: newSections.map((s, i) => ({ ...s, order: i + 1 })),
    });
  };

  const handleMoveSectionDown = (index: number) => {
    if (index === currentLesson.sections.length - 1) return;
    const newSections = [...currentLesson.sections];
    [newSections[index + 1], newSections[index]] = [
      newSections[index],
      newSections[index + 1],
    ];
    setCurrentLesson({
      ...currentLesson,
      sections: newSections.map((s, i) => ({ ...s, order: i + 1 })),
    });
  };

  const handleSaveLesson = () => {
    if (!currentLesson.title.trim()) {
      alert("Please enter a lesson title");
      return;
    }

    // Save to localStorage as demo
    localStorage.setItem(`lesson-${currentLesson.id}`, JSON.stringify(currentLesson));
    alert("Lesson saved successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 py-12 px-4 border-b">
          <div className="container mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Content Editor
            </h1>
            <p className="text-slate-600">Create and manage lesson content</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Editor */}
            <div className="lg:col-span-2">
              {/* Lesson Info */}
              <div className="bg-white rounded-xl border border-slate-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Lesson Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Lesson Title
                    </label>
                    <Input
                      value={currentLesson.title}
                      onChange={(e) =>
                        setCurrentLesson({
                          ...currentLesson,
                          title: e.target.value,
                        })
                      }
                      placeholder="Enter lesson title"
                      className="h-11"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Description
                    </label>
                    <textarea
                      value={currentLesson.description}
                      onChange={(e) =>
                        setCurrentLesson({
                          ...currentLesson,
                          description: e.target.value,
                        })
                      }
                      placeholder="Enter lesson description"
                      rows={3}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Estimated Time (minutes)
                    </label>
                    <Input
                      type="number"
                      value={currentLesson.estimatedTime}
                      onChange={(e) =>
                        setCurrentLesson({
                          ...currentLesson,
                          estimatedTime: parseInt(e.target.value) || 0,
                        })
                      }
                      className="h-11"
                    />
                  </div>
                </div>
              </div>

              {/* Content Sections */}
              <div className="bg-white rounded-xl border border-slate-200 p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Content Sections ({currentLesson.sections.length})
                  </h2>
                  <Button
                    onClick={() => setShowAddSection(true)}
                    className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Section
                  </Button>
                </div>

                {showAddSection && (
                  <div className="bg-slate-50 border border-blue-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-slate-900">
                        Add New Section
                      </h3>
                      <button
                        onClick={() => setShowAddSection(false)}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-900 mb-2">
                          Section Type
                        </label>
                        <select
                          value={sectionType}
                          onChange={(e) =>
                            setSectionType(e.target.value as ContentSectionType)
                          }
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {sectionTypes.map((type) => (
                            <option key={type} value={type}>
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-900 mb-2">
                          Section Title *
                        </label>
                        <Input
                          value={sectionData.title}
                          onChange={(e) =>
                            setSectionData({ ...sectionData, title: e.target.value })
                          }
                          placeholder="Enter section title"
                          className="h-11"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-900 mb-2">
                          Description
                        </label>
                        <Input
                          value={sectionData.description}
                          onChange={(e) =>
                            setSectionData({
                              ...sectionData,
                              description: e.target.value,
                            })
                          }
                          placeholder="Optional description"
                          className="h-11"
                        />
                      </div>

                      {(sectionType === "text" || sectionType === "note") && (
                        <div>
                          <label className="block text-sm font-medium text-slate-900 mb-2">
                            Content
                          </label>
                          <textarea
                            value={sectionData.content}
                            onChange={(e) =>
                              setSectionData({
                                ...sectionData,
                                content: e.target.value,
                              })
                            }
                            placeholder="Enter text content"
                            rows={4}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      )}

                      {sectionType === "code" && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-slate-900 mb-2">
                              Language
                            </label>
                            <select
                              value={sectionData.language}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  language: e.target.value,
                                })
                              }
                              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="javascript">JavaScript</option>
                              <option value="python">Python</option>
                              <option value="java">Java</option>
                              <option value="bash">Bash</option>
                              <option value="yaml">YAML</option>
                              <option value="sql">SQL</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-900 mb-2">
                              Code
                            </label>
                            <textarea
                              value={sectionData.code}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  code: e.target.value,
                                })
                              }
                              placeholder="Enter code"
                              rows={6}
                              className="w-full px-4 py-2 font-mono text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </>
                      )}

                      {["image", "video", "pdf", "audio"].includes(sectionType) && (
                        <div>
                          <label className="block text-sm font-medium text-slate-900 mb-2">
                            Media URL
                          </label>
                          <Input
                            value={sectionData.content}
                            onChange={(e) =>
                              setSectionData({
                                ...sectionData,
                                content: e.target.value,
                              })
                            }
                            placeholder={`Enter ${sectionType} URL`}
                            className="h-11"
                          />
                        </div>
                      )}

                      {/* Protection Settings */}
                      <div className="border-t border-slate-200 pt-4">
                        <h4 className="font-semibold text-slate-900 mb-3">
                          Access Control
                        </h4>
                        <div className="space-y-2">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={sectionData.locked}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  locked: e.target.checked,
                                })
                              }
                              className="w-4 h-4"
                            />
                            <span className="text-sm text-slate-700">
                              Lock this content (requires purchase)
                            </span>
                          </label>

                          {!sectionData.locked && (
                            <>
                              <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={sectionData.allowCopy}
                                  onChange={(e) =>
                                    setSectionData({
                                      ...sectionData,
                                      allowCopy: e.target.checked,
                                    })
                                  }
                                  className="w-4 h-4"
                                />
                                <span className="text-sm text-slate-700">
                                  Allow copying
                                </span>
                              </label>
                              <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={sectionData.allowDownload}
                                  onChange={(e) =>
                                    setSectionData({
                                      ...sectionData,
                                      allowDownload: e.target.checked,
                                    })
                                  }
                                  className="w-4 h-4"
                                />
                                <span className="text-sm text-slate-700">
                                  Allow downloading
                                </span>
                              </label>
                            </>
                          )}

                          <label className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={sectionData.applyWatermark}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  applyWatermark: e.target.checked,
                                })
                              }
                              className="w-4 h-4"
                            />
                            <span className="text-sm text-slate-700">
                              Apply watermark
                            </span>
                          </label>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end pt-4">
                        <Button
                          variant="outline"
                          onClick={() => setShowAddSection(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleAddSection}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Add Section
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sections List */}
                <div className="space-y-3">
                  {currentLesson.sections.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <p>No sections yet. Add one to get started!</p>
                    </div>
                  ) : (
                    currentLesson.sections.map((section, index) => (
                      <div
                        key={section.id}
                        className="border border-slate-200 rounded-lg p-4 flex items-start justify-between hover:bg-slate-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                              {section.type}
                            </span>
                            <h4 className="font-semibold text-slate-900">
                              {section.title}
                            </h4>
                            {section.protection.accessLevel === "locked" && (
                              <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">
                                Locked
                              </span>
                            )}
                          </div>
                          {section.description && (
                            <p className="text-sm text-slate-600 mt-1">
                              {section.description}
                            </p>
                          )}
                        </div>

                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => handleMoveSectionUp(index)}
                            disabled={index === 0}
                            className="p-2 hover:bg-slate-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleMoveSectionDown(index)
                            }
                            disabled={index === currentLesson.sections.length - 1}
                            className="p-2 hover:bg-slate-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleDeleteSection(section.id)
                            }
                            className="p-2 hover:bg-red-100 text-red-600 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 sticky top-20">
                <h3 className="font-bold text-slate-900 mb-4">Actions</h3>
                <div className="space-y-2">
                  <Button
                    onClick={handleSaveLesson}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Lesson
                  </Button>
                  <Button variant="outline" className="w-full">
                    Preview
                  </Button>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h4 className="font-semibold text-slate-900 mb-3">
                    Lesson Stats
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-600">Total Sections:</span>
                      <span className="float-right font-bold text-slate-900">
                        {currentLesson.sections.length}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-600">Locked Content:</span>
                      <span className="float-right font-bold text-slate-900">
                        {currentLesson.sections.filter(
                          (s) => s.protection.accessLevel === "locked",
                        ).length}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-600">Est. Time:</span>
                      <span className="float-right font-bold text-slate-900">
                        {currentLesson.estimatedTime} min
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
