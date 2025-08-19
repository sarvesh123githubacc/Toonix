import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { Play, Upload, MessageCircle, Zap, ArrowRight, Sparkles, Video, Users } from 'lucide-react';
import logo from "../assets/logo.png"
import SignupUser from '../components/SignupUser';
import LoginUser from '../components/LoginUser';

const Landing = () => {
  return (
    // <div>
    //   {/* <Navbar /> */}

    // </div>
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-lg border-gray-800/50 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <Play className="w-6 h-6 text-black" fill="currentColor" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 bg-clip-text text-transparent">
                Toonix
              </span>
            </div> */}
            <div>
              <img src={logo} alt="" className='h-40 -mt-4 -mb-8' />
            </div>
            <div className="hidden md:flex space-x-18 items-center ">
              <div className='flex gap-6'>
              <a href="#features" className="text-gray-400 hover:text-white transition-colors duration-300">Features</a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors duration-300">About</a>
              </div>
              <div className='flex gap-1'>
              <SignupUser/>
              <LoginUser/>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/5 to-teal-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-gray-300">Now in Beta</span>
            </div>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
            Create.{' '}
            <span className="bg-gradient-to-br from-teal-700 to-[#5F78EA] bg-clip-text text-transparent">
              Share.
            </span>
            <br />
            Connect.
          </h1>

          <p className="text-xl lg:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
            The next-generation platform for creators. Upload videos, share quick thoughts,
            and build your community with powerful tools designed for the modern creator.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="group relative bg-gradient-to-br from-teal-700 to-[#5F78EA] px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105">
              <span className="flex items-center">
                Start Creating
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-teal-700 to-[#5F78EA] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
            </button>

            <button className="group border border-gray-700 hover:border-gray-600 bg-gray-900/50 backdrop-blur-sm px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-gray-800/50">
              <span className="flex items-center">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Watch Demo
              </span>
            </button>
          </div>

          <div className="flex justify-center items-center space-x-8 text-gray-500">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>10K+ Creators</span>
            </div>
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Video className="w-5 h-5" />
              <span>1M+ Videos</span>
            </div>
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Lightning Fast</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8">
              Built for{' '}
              <span className="bg-gradient-to-br from-teal-700 to-[#5F78EA] bg-clip-text text-transparent">
                Creators
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Everything you need to create, share, and grow your audience.
              Powerful features that scale with your creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video Upload Feature */}
            <div className="group relative bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-cyan-500/50 rounded-3xl p-8 transition-all duration-500 hover:bg-gray-900/50">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/25">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Video Upload</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Upload videos in any format with lightning-fast processing.
                  4K support, automatic optimization, and instant publishing.
                </p>
                <div className="flex items-center text-cyan-400 font-medium">
                  <span>Learn more</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>

            {/* Twitches Feature */}
            <div className="group relative bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-teal-500/50 rounded-3xl p-8 transition-all duration-500 hover:bg-gray-900/50">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-teal-500/25">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Quick Twitches</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Share thoughts, updates, and moments instantly.
                  Rich media support with real-time engagement.
                </p>
                <div className="flex items-center text-teal-400 font-medium">
                  <span>Learn more</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>

            {/* Streaming Feature */}
            <div className="group relative bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-cyan-500/50 rounded-3xl p-8 transition-all duration-500 hover:bg-gray-900/50">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/25">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Lightning Fast</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Experience blazing-fast streaming with adaptive quality.
                  Global CDN ensures smooth playback worldwide.
                </p>
                <div className="flex items-center text-cyan-400 font-medium">
                  <span>Learn more</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Ready to{' '}
            <span className="bg-gradient-to-br from-teal-700 to-[#5F78EA] bg-clip-text text-transparent">
              Transform
            </span>
            <br />
            Your Creative Journey?
          </h2>

          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of creators who are already building their communities
            and sharing their stories on Toonix.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative bg-gradient-to-br from-teal-700 to-[#5F78EA] px-12 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105">
              <span className="flex items-center">
                Get Started Free
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
            </button>
          </div>

          <p className="text-gray-500 mt-8">
            No credit card required • Free forever • Join in 30 seconds
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-8 md:mb-0">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <Play className="w-6 h-6 text-black" fill="currentColor" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Toonix
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Support</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Docs</a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800/50 text-center">
            <p className="text-gray-500">
              © 2024 Toonix. Built for creators, by creators.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
