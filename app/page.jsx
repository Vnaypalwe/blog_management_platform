'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Monitor, Palette, DollarSign, Clock } from 'lucide-react';
import FeaturedPost from '@/components/FeaturedPost';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { API_BASE_URL } from '@/lib/api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/posts`);
        const posts = res.data.posts;
        setPosts(posts);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading posts...</p>;

  const featuredPost = posts.length ? posts[0] : null;
  const mini = Math.min(posts.length, 7);
  const recentPost = posts.slice(0, mini);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 bg-[#020213]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Hero Section */}
          <section className="text-center py-12 sm:py-16 border-b border-primary/30">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-green-500 font-['Press_Start_2P'] leading-tight">
              StackStories
            </h1>
            <p className="mt-4 mb-8 text-2xl text-green-500 font-['VT323']">Tech • Art • Finance</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/category/tech">
                <Button variant="outline" className="rounded-none border-2 border-green-500 hover:bg-green-500/20 font-['VT323'] text-lg text-green-500">
                  <Monitor className="mr-2 h-4 w-4" /> Tech
                </Button>
              </Link>
              <Link href="/category/art">
                <Button variant="outline" className="rounded-none border-2 border-purple-500 hover:bg-purple-500/20 font-['VT323'] text-lg text-green-500">
                  <Palette className="mr-2 h-4 w-4" /> Art
                </Button>
              </Link>
              <Link href="/category/finance">
                <Button variant="outline" className="rounded-none border-2 border-yellow-500 hover:bg-yellow-500/20 font-['VT323'] text-lg text-green-500">
                  <DollarSign className="mr-2 h-4 w-4" /> Finance
                </Button>
              </Link>
            </div>
            <div className="mt-6">
              <Link href="/about">
                <Button variant="ghost" className="font-['VT323'] text-lg text-green-500 hover:bg-[#6e6e6e33] hover:text-accent-foreground">
                  About Us
                </Button>
              </Link>
            </div>
          </section>

          {/* Latest Posts */}
          <section className="py-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 font-['Press_Start_2P'] text-green-400 leading-snug text-center sm:text-left">
              Latest Pixelated Wisdom
            </h2>

            {featuredPost && (
              <div className="mb-10">
                <FeaturedPost post={featuredPost} />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-green-500">
              {recentPost.map((post) => (
                <Card key={post.slug} className="rounded-none border-2 border-primary/50 hover:border-primary transition-colors bg-[#050524]">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge
                        variant="outline"
                        className={`
                          rounded-none font-['VT323'] text-base
                          ${post.category === 'tech' ? 'border-green-500 text-green-500' : ''}
                          ${post.category === 'art' ? 'border-purple-500 text-purple-500' : ''}
                          ${post.category === 'finance' ? 'border-yellow-500 text-yellow-500' : ''}
                        `}
                      >
                        {post.category}
                      </Badge>
                      <div className="flex items-center text-muted-foreground text-sm font-['VT323']">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{post.readingTime} min read</span>
                      </div>
                    </div>
                    <CardTitle className="mt-2 font-['Press_Start_2P'] text-base leading-snug">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3 font-['VT323'] text-lg text-green-300">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/blog/${post.slug}`} className="w-full">
                      <Button variant="outline" className="w-full rounded-none font-['VT323'] text-lg hover:bg-[#6e6e6e33]">
                        Read More
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/blog">
                <Button className="rounded-none font-['VT323'] text-lg bg-green-500">View All Posts</Button>
              </Link>
            </div>
          </section>

          {/* Newsletter */}
          <section className="py-12 border-t border-primary/30">
            <h2 className="text-2xl sm:text-3xl text-center font-bold mb-6 font-['Press_Start_2P'] text-green-400">Subscribe to Our Newsletter</h2>
            <div className="max-w-md mx-auto px-4">
              <p className="text-muted-foreground mb-4 text-center font-['VT323'] text-xl text-green-300">
                Get the latest pixelated wisdom delivered straight to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="h-10 w-full border-green-500 rounded-none border-2 bg-background px-3 py-2 text-lg font-['VT323'] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <Button type="submit" className="rounded-none font-['VT323'] text-lg bg-green-500">Subscribe</Button>
              </form>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
