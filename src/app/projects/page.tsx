import { Card, CardContent } from "@/components/ui/card";

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h1>
          <p className="text-xl text-gray-600">
            Here are some of the projects I've worked on
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project Card 1 */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                E-Commerce Platform
              </h3>
              <p className="text-gray-600 mb-4">
                A full-stack e-commerce solution built with Next.js, Node.js, and PostgreSQL.
                Features include user authentication, payment processing, and admin dashboard.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                  Next.js
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">
                  Node.js
                </span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-sm rounded">
                  PostgreSQL
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Project Card 2 */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Task Management App
              </h3>
              <p className="text-gray-600 mb-4">
                A collaborative task management application with real-time updates,
                drag-and-drop functionality, and team collaboration features.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                  React
                </span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-sm rounded">
                  TypeScript
                </span>
                <span className="px-2 py-1 bg-red-100 text-red-800 text-sm rounded">
                  Firebase
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Project Card 3 */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Weather Dashboard
              </h3>
              <p className="text-gray-600 mb-4">
                A responsive weather dashboard that displays current weather conditions,
                forecasts, and interactive maps with location-based data.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                  Vue.js
                </span>
                <span className="px-2 py-1 bg-orange-100 text-orange-800 text-sm rounded">
                  Tailwind CSS
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">
                  API Integration
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
