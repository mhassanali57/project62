// app/page.tsx
"use client";

import React from "react";

const BlogPage = () => {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop"
          alt="Blog Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-5xl font-extrabold mb-4">Hassan’s Blog</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Thoughts, tutorials, and insights on web development, design, and
            technology.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-8 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Post</h2>
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop"
            alt="Featured Post"
            className="w-full h-72 object-cover"
          />
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-4">
              Why Next.js is the Future of Web Development
            </h3>
            <p className="text-gray-600 mb-6">
              Next.js has quickly become one of the most popular frameworks for
              building React applications. In this post, I share why I think it’s
              the best choice for modern web developers.
            </p>
            <a
              href="#"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Read More →
            </a>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="px-8 py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Recent Posts</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "10 Tips to Improve Your UI Design",
              desc: "Simple ways to make your user interfaces look clean and modern.",
              img: "https://images.unsplash.com/photo-1581276879432-15a19d654956?w=600&h=400&fit=crop",
            },
            {
              title: "Getting Started with Tailwind CSS",
              desc: "A beginner’s guide to building responsive designs faster with Tailwind.",
              img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
            },
            {
              title: "The Power of Teaching in Tech",
              desc: "How sharing knowledge can improve your own skills as a developer.",
              img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
            },
          ].map((post, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.desc}</p>
                <a
                  href="#"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="px-8 py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Subscribe to My Newsletter</h2>
        <p className="mb-6 text-lg">
          Get the latest articles, tutorials, and insights delivered straight to
          your inbox.
        </p>
        <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 p-3 rounded-lg text-gray-800"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="px-8 py-10 bg-gray-900 text-gray-300 text-center">
        <p>&copy; {new Date().getFullYear()} Hassan’s Blog. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default BlogPage;
