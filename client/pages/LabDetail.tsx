import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  Lock,
} from "lucide-react";
import { getLabById, getCourseById } from "@shared/mockData";

export default function LabDetail() {
  const { labId } = useParams<{ labId: string }>();
  const navigate = useNavigate();
  const lab = labId ? getLabById(labId) : null;
  const course = lab ? getCourseById(lab.courseId) : null;

  if (!lab || !course) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Lab Not Found
            </h1>
            <p className="text-slate-600 mb-6">
              The lab you're looking for doesn't exist
            </p>
            <Button
              onClick={() => navigate("/courses")}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Back to Courses
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-12 px-4">
          <div className="container mx-auto">
            <button
              onClick={() => navigate(`/courses/${course.id}`)}
              className="flex items-center gap-2 text-blue-100 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {course.title}
            </button>
            <h1 className="text-4xl font-bold mb-3">{lab.title}</h1>
            <p className="text-blue-100 text-lg mb-6">{lab.description}</p>

            <div className="flex flex-wrap gap-6 text-blue-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>{lab.lessons.length} Lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{lab.estimatedTime} minutes</span>
              </div>
              <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                {lab.format}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Lab Info */}
              <div className="bg-white border border-slate-200 rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Lab Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Skill Level
                    </h3>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        lab.skillLevel === "beginner"
                          ? "bg-green-100 text-green-700"
                          : lab.skillLevel === "intermediate"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {lab.skillLevel.charAt(0).toUpperCase() +
                        lab.skillLevel.slice(1)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Format
                    </h3>
                    <p className="text-slate-600 capitalize">{lab.format}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Status</h3>
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      {lab.status === "published" ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Lessons List */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Lessons
                </h2>
                <div className="space-y-4">
                  {lab.lessons.map((lesson, index) => {
                    const isLocked = false; // Replace with actual user access logic
                    const hasLockedContent = lesson.sections.some(
                      (s) => s.protection.accessLevel === "locked",
                    );

                    return (
                      <div
                        key={lesson.id}
                        className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4 flex-1">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold flex-shrink-0 mt-1">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-slate-900">
                                {lesson.title}
                              </h3>
                              {lesson.description && (
                                <p className="text-slate-600 text-sm mt-1">
                                  {lesson.description}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-3 mt-3 text-sm text-slate-600">
                                <div className="flex items-center gap-1">
                                  <BookOpen className="w-4 h-4" />
                                  <span>{lesson.sections.length} sections</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{lesson.estimatedTime} min</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Content Preview */}
                        <div className="mb-4 p-4 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 font-semibold mb-2">
                            Content Sections:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {lesson.sections.map((section) => (
                              <span
                                key={section.id}
                                className="inline-block px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs font-medium"
                              >
                                {section.type}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Lock Warning */}
                        {hasLockedContent && (
                          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                            <Lock className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-yellow-700">
                              This lesson contains locked content. Purchase the
                              course to unlock all sections.
                            </p>
                          </div>
                        )}

                        {/* Button */}
                        <Button
                          onClick={() => navigate(`/lessons/${lesson.id}`)}
                          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                        >
                          Open Lesson
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 sticky top-20">
                {/* Price */}
                {lab.price && (
                  <div className="mb-6">
                    <p className="text-slate-600 text-sm mb-1">Lab Price</p>
                    <p className="text-4xl font-bold text-slate-900">
                      ${lab.price.toFixed(2)}
                    </p>
                  </div>
                )}

                {/* Progress */}
                <div className="mb-6 pb-6 border-b border-slate-200">
                  <p className="text-sm font-semibold text-slate-900 mb-2">
                    Progress
                  </p>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <p className="text-xs text-slate-600 mt-2">0 of 2 lessons</p>
                </div>

                {/* Stats */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">
                        Lessons
                      </p>
                      <p className="text-lg font-bold text-slate-900">
                        {lab.lessons.length}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">
                        Duration
                      </p>
                      <p className="text-lg font-bold text-slate-900">
                        {lab.estimatedTime}m
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 mb-3 text-base font-semibold">
                  Enroll Lab
                </Button>
                <Button variant="outline" className="w-full h-12">
                  Save Lab
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
