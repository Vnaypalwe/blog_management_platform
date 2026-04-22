"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Plus } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { API_BASE_URL } from '@/lib/api';

export default function DashboardBlogs() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/posts`);
        setPosts(res.data.posts);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleLogout = () => {
    signOut({ callbackUrl: '/' }); 
  };

  if (loading) return <p className="text-center text-gray-500">Loading posts...</p>;

  return (
    <div className='min-h-screen bg-[#020213] px-4 py-6 relative'>
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-500 font-['Press_Start_2P']">Dashboard</h1>
        <Button onClick={handleLogout} variant="outline" className="text-green-500 border-green-500 rounded-none font-['VT323'] hover:bg-green-500 hover:text-[#020213] transition-colors cursor-pointer">
          Logout
        </Button>
      </div>
      <div className='text-green-500 text-3xl mb-4'>Hi {session?.user?.name || 'there'} 👋</div>
      
      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-green-500">
        {posts.map((post) => (
          <Card key={post.slug} className="rounded-none border-2 border-primary/50 hover:border-primary transition-colors bg-[#050524]">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge
                  variant="outline"
                  className={`rounded-none font-['VT323'] text-base ${post.category === 'tech' ? 'border-green-500 text-green-500' : post.category === 'art' ? 'border-purple-500 text-purple-500' : 'border-yellow-500 text-yellow-500'}`}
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

      <Link
        href="/dashboard/create"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-[#020213] p-4 rounded-full shadow-lg transition-colors"
      >
        <Plus className="w-6 h-6" />
      </Link>
    </div>
  );
}
