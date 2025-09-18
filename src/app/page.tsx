import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail } from "lucide-react";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center">
          {/* Profile Card */}
          <Card className="w-full max-w-md shadow-lg mb-8">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                  GP
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Ganesh Pilli
                </h1>
                <p className="text-lg text-gray-600 mb-6">
                  Full Stack Developer & Software Engineer
                </p>
                
                {/* Social Media Icons */}
                <div className="flex justify-center space-x-4 mb-6">
                  <a
                    href="https://github.com/ganeshpilli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Github className="w-6 h-6 text-gray-700" />
                  </a>
                  <a
                    href="https://linkedin.com/in/ganeshpilli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Linkedin className="w-6 h-6 text-gray-700" />
                  </a>
                  <a
                    href="mailto:ganesh@example.com"
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Mail className="w-6 h-6 text-gray-700" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Summary */}
          <div className="w-full max-w-2xl">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  About Me
                </h2>
                <p className="text-gray-700 leading-relaxed text-center">
                  I'm a passionate full-stack developer with expertise in modern web technologies. 
                  I love building scalable applications using React, Next.js, Node.js, and cloud platforms. 
                  With a strong foundation in both frontend and backend development, I enjoy creating 
                  seamless user experiences and robust server-side solutions. I'm always eager to learn 
                  new technologies and contribute to meaningful projects that make a difference.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
