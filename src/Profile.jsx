import React from "react";
import { 
  ArrowLeft, CheckCircle2, Mail, MapPin, Globe, 
  BookOpen, Users, Star, Award, Briefcase, GraduationCap 
} from "lucide-react";

export default function Profile({ courses = [], onBackToCourses }) {
  // Filtering only courses published by you (Dinesh)
  const instructorCourses = courses.filter(c => c.author.includes("You") || c.author === "Dinesh");

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased pb-12">
      
      {/* ─── BANNER HEADER BLOCK ─── */}
      <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#026AA2] via-blue-600 to-indigo-700 w-full shadow-inner">
        <div className="max-w-[1200px] mx-auto p-6 flex justify-between items-start">
          <button 
            onClick={onBackToCourses} 
            className="flex items-center gap-2 px-4 py-2 bg-white/10 blur-0 hover:bg-white/20 backdrop-blur-md rounded-xl text-white text-sm font-semibold border border-white/10 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
        </div>
      </div>

      {/* ─── MAIN CONTAINER BODY ─── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT COLUMN: INSTRUCTOR CARD */}
          <div className="lg:col-span-1 bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100/50 p-6 flex flex-col items-center text-center">
            {/* Avatar Profile Frame */}
            <div className="w-28 h-28 bg-gradient-to-tr from-slate-800 to-slate-950 border-4 border-white shadow-lg rounded-2xl flex items-center justify-center text-white text-5xl font-black tracking-wider">
              D
            </div>

            {/* Profile Info Summary */}
            <div className="mt-4 border-b border-slate-100 pb-5 w-full">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-1.5">
                Dinesh Kumar
                <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50" />
              </h2>
              <p className="text-sm font-medium text-blue-600 mt-0.5">Senior Platform Architect & Instructor</p>
              
              <div className="flex flex-col gap-2 mt-4 text-xs font-semibold text-slate-500 items-center justify-center">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Madurai, Tamil Nadu, India</span>
                <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> dinesh.kumar@edutrack.com</span>
                <span className="flex items-center gap-1.5 text-blue-600 hover:underline cursor-pointer"><Globe className="w-3.5 h-3.5 text-blue-400" /> dineshkumar.dev</span>
              </div>
            </div>

            {/* Teaching Metrics Cluster Statistics */}
            <div className="grid grid-cols-3 gap-2 w-full pt-5 text-center">
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <span className="block text-lg font-black text-slate-900">{instructorCourses.length + 3}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Courses</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <span className="block text-lg font-black text-slate-900">14.2K</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Students</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <span className="block text-lg font-black text-slate-900 flex items-center justify-center gap-0.5">4.9<Star className="w-3 h-3 text-amber-500 fill-amber-400" /></span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Rating</span>
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold tracking-wider uppercase rounded-xl shadow-md transition-all active:scale-98">
              Edit Professional Bio
            </button>
          </div>


          {/* RIGHT COLUMN: DETAILED INSIGHTS MATRIX */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. About / Executive Summary */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 md:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" /> Professional Summary
              </h3>
              <p className="text-sm font-medium text-slate-600 leading-relaxed">
                Passionate system architecture educator master with over 5+ years of real-world production development experience. 
                Specialize in React micro-frontend framework orchestration, cloud computing workflows, and scale automation strategies. 
                Dedicated to designing robust curriculum systems that help engineering teams convert raw concepts into production-ready platforms.
              </p>
              
              {/* Expert Domain Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                {["React.js", "Tailwind CSS", "Node.js", "System Architecture", "AWS Cloud", "Docker"].map((tag, i) => (
                  <span key={i} className="bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200/40">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Experience & Credentials Tracking */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 md:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" /> Credentials & Achievements
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl mt-0.5"><Award className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">AWS Certified Cloud Solutions Architect</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Amazon Web Services — Verified Token ID #849-AWS</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-xl mt-0.5"><BookOpen className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Former Staff Systems Engineer</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Core Tech Solutions Global Corporation (2021 - 2025)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. My Courses Section (Displays courses matching author ID) */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 pl-1">
                <BookOpen className="w-5 h-5 text-blue-600" /> My Active Course Catalog
              </h3>
              
              {instructorCourses.length === 0 ? (
                <div className="bg-white border border-slate-200 border-dashed rounded-2xl p-8 text-center">
                  <p className="text-sm font-medium text-slate-400">No custom courses published yet. Use the 'Add Course' system to see them stream here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {instructorCourses.map((course, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/80 hover:shadow-md transition-all flex flex-col justify-between">
                      <div>
                        <span className={`${course.color || 'bg-blue-600'} text-white text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider`}>
                          {course.category}
                        </span>
                        <h4 className="font-bold text-slate-800 text-sm mt-2 line-clamp-1">{course.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">Instructor: {course.author}</p>
                      </div>
                      <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-50 text-xs">
                        <span className="font-extrabold text-slate-900">{course.price}</span>
                        <span className="text-slate-400 font-medium">⏱ {course.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}