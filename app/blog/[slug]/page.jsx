"use client"
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Calendar, User, Share2 } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/lib/api';

function removeAngleBracketContent(input) {
  return input.replace(/<[^>]*>/g, '');
}


function BlogContent({ content }) {
  const cleanedContent =removeAngleBracketContent(content)
  const paragraphs = cleanedContent 
    .split(/\n\s*\n/) 
    .map(p => p.trim()) 
    .filter(p => p.length > 0); 

  return (
    <article className="prose prose-invert max-w-2xl mx-auto mb-12">
      <div className="font-['VT323'] text-xl leading-relaxed blog-content">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  );
}


export default function BlogPost() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/posts/slug/${params.slug}`, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        });       
        console.log(res.status);
         

        if (res.status!=200) {
          throw new Error('Failed to fetch post data');
        }

        setPost(res.data.post);
        console.log(post);
        
      } catch (err) {
        console.error('Error fetching post:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params?.slug) {
      fetchPost();
    }
  }, [params?.slug]);

  if (loading) {
    return <div className="container mx-auto px-4 py-12">Loading...</div>;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-red-500/10 border border-red-500 p-4 rounded-md text-red-500">
            <p>Error: {error}</p>
            <Link href="/blog">
              <Button variant="ghost" className="mt-4">
                ← Back to all posts
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!loading && !post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 text-green-500">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="ghost" className="mb-4 font-['VT323'] text-lg cursor-pointer">← Back to all posts</Button>
          </Link>

          <Badge variant="outline" className={`
            mb-4 rounded-none font-['VT323'] text-base
            ${post.category === 'tech' ? 'border-green-500 text-green-500' : ''}
            ${post.category === 'art' ? 'border-purple-500 text-purple-500' : ''}
            ${post.category === 'finance' ? 'border-yellow-500 text-yellow-500' : ''}
          `}>
            {post.category}
          </Badge>

          <h1 className="text-3xl font-bold mb-4 font-['Press_Start_2P'] text-primary leading-relaxed">{post.title}</h1>

          <div className="flex flex-wrap gap-4 text-muted-foreground mb-8 font-['VT323'] text-lg text-green-300">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{post.readingtime} min read</span>
            </div>
          </div>
        </div>

        <BlogContent content={post.content} />

        <div className="border-t border-primary/30 pt-8">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-medium mb-2 font-['Press_Start_2P'] text-sm">Share this post</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-none">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Link href={`/category/${post.category}`}>
              <Button variant="outline" className="rounded-none font-['VT323'] text-lg">
                More in {post.category}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
