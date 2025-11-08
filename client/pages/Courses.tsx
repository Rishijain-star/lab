import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  ChevronRight,
  BookOpen,
  Clock,
  BarChart3,
  Star,
} from "lucide-react";
import { ALL_COURSES } from "@shared/mockData";

type SkillLevel = "beginner" | "intermediate" | "advanced";
type Category = "AWS" | "Azure" | "GCP" | "DevOps" | "Development" | "Architecture" | "Security";

export default function Courses() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel | null>(null);

  const categories = Array.from(new Set(ALL_COURSES.map((c) => c.category))) as Category[];
  const skillLevels: SkillLevel[] = ["beginner", "intermediate", "advanced"];

  const filteredCourses = ALL_COURSES.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || course.category === selectedCategory;
    const matchesLevel = !selectedLevel || course.skillLevel === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const getLevelColor = (level: SkillLevel) => {
    switch (level) {
      case "beginner":
        return "bg-green-100 text-green-700";
      case "intermediate":
        return "bg-yellow-100 text-yellow-700";
      case "advanced":
        return "bg-red-100 text-red-700";
    }
  };

  const getCategoryColor = (category: Category) => {
    const colors: Record<Category, string> = {
      AWS: "bg-orange-100 text-orange-700",
      Azure: "bg-blue-100 text-blue-700",
      GCP: "bg-red-100 text-red-700",
      DevOps: "bg-purple-100 text-purple-700",
      Development: "bg-indigo-100 text-indigo-700",
      Architecture: "bg-cyan-100 text-cyan-700",
      Security: "bg-rose-100 text-rose-700",
    };
    return colors[category];
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 py-12 px-4 border-b">
          <div className="container mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Learning Courses
            </h1>
            <p className="text-slate-600">
              Explore our comprehensive collection of cloud training courses
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Search and Filters */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Search Courses
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search by course name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Category
              </label>
              <select
                value={selectedCategory || ""}
                onChange={(e) =>
                  setSelectedCategory(
                    (e.target.value as Category) || null,
                  )
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Level
              </label>
              <select
                value={selectedLevel || ""}
                onChange={(e) =>
                  setSelectedLevel((e.target.value as SkillLevel) || null)
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Levels</option>
                {skillLevels.map((level) => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-8">
            <p className="text-slate-600">
              Showing <strong>{filteredCourses.length}</strong> course
              {filteredCourses.length !== 1 ? "s" : ""}
              {selectedCategory || selectedLevel || searchTerm
                ? " matching your filters"
                : ""}
            </p>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-32 flex items-center justify-center p-4">
                    <BookOpen className="w-12 h-12 text-white" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {course.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                      {course.description}
                    </p>

                    {/* Meta Info */}
                    <div className="space-y-3 mb-4">
                      {/* Level and Category */}
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getLevelColor(course.skillLevel)}`}
                        >
                          {course.skillLevel.charAt(0).toUpperCase() +
                            course.skillLevel.slice(1)}
                        </span>
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(course.category as Category)}`}
                        >
                          {course.category}
                        </span>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-6 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.labs.length} labs</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>
                            {course.labs.reduce((sum, lab) => sum + lab.estimatedTime, 0)}h
                          </span>
                        </div>
                        {course.pointsReward && (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4" />
                            <span>{course.pointsReward} pts</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    {course.price && (
                      <div className="mb-4 pb-4 border-t border-slate-200">
                        <p className="text-2xl font-bold text-slate-900">
                          ${course.price.toFixed(2)}
                        </p>
                      </div>
                    )}

                    {/* Button */}
                    <Button
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
                    >
                      View Course
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                No courses found
              </h3>
              <p className="text-slate-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
