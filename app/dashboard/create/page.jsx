"use client";
import { useState} from 'react';
import { User, Calendar, Clock,ArrowLeft } from 'lucide-react'; 
import axios from 'axios';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { API_BASE_URL } from '@/lib/api';

export default function BlogPost() {
  const initialState = {
    title: "Enter Blog Title Here",
    author: "Author Name",
    category: "Art",
    readingTime: 0,
    excerpt: " ",
    content: "",
    date: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  };

  const [title, setTitle] = useState(initialState.title);
  const [author, setAuthor] = useState(initialState.author);
  const [category, setCategory] = useState(initialState.category);
  const [readingTime, setReadingTime] = useState(initialState.readingTime);
  const [excerpt, setExcerpt] = useState(initialState.excerpt);
  const [content, setContent] = useState(initialState.content);
  const [date, setDate] = useState(initialState.date);
  const router = useRouter();
  
  const categories = ['Art', 'Finance', 'Tech'];

  const generateSlug = (title) => {
    return title
      .toLowerCase()                     
      .replace(/[^a-z0-9\s-]/g, '')       
      .trim()                             
      .replace(/\s+/g, '-')               
      .replace(/-+/g, '-');               
  };
  const handlePostBlog = async () => {
    if (!title || title === initialState.title) {
      alert("Please enter a title for your blog post");
      return;
    }
  
    if (!excerpt || excerpt === initialState.excerpt) {
      alert("Please provide a short excerpt for your blog post");
      return;
    }
  
    if (!content || content === initialState.content) {
      alert("Please write some content for your blog post");
      return;
    }
  
    if (!author || author === initialState.author) {
      alert("Please enter author name");
      return;
    }
    if (!readingTime || readingTime === initialState.readingTime || readingTime < 1) {
      alert("Please enter a valid reading time");
      return;
    }
  
    const slug = generateSlug(title); 
  
    const postData = {
      slug,
      title:title.toLowerCase(),
      excerpt,
      date,
      author,
      category,
      readingTime: parseInt(readingTime, 10),
      content,
    };
    console.log(postData);
    
    try {
      const res = await axios.post(`${API_BASE_URL}/api/posts`, postData);
      console.log(res.data);
        
      if (res.data.success) {
        setTitle(initialState.title);
        setExcerpt(initialState.excerpt);
        setAuthor(initialState.author);
        setCategory(initialState.category);
        setReadingTime(initialState.readingTime);
        setContent(initialState.content);
        setDate(initialState.date);
        editor.commands.setContent('<p></p>');
        router.push('/dashboard');
      } else {
        console.error(result.error);
      }
    } catch (err) {
      console.error(err);
    }
  };
  

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Write your blog post here...',
      }),
      Link.configure({
        openOnClick: false,
      }),
      Underline,
    ],
    content: '<p></p>',
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-invert min-h-[300px] outline-none p-4',
      },
    },
    editable: true,
    injectCSS: true,
    immediatelyRender: false
  });
  const MenuBar = () => {
    if (!editor) {
      return (
        <div className="border-b border-green-500/30 p-2 mb-4 bg-[#0a0a2e]">
          <p className="text-green-500/50">Loading editor...</p>
        </div>
      );
    }
    return (
      <div className="border-b border-green-500/30 p-2 mb-4 flex flex-wrap gap-2 bg-[#0a0a2e]">
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/20 
            ${editor.isActive('heading', { level: 1 }) ? 'bg-green-500/20' : ''}`}
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/20 
            ${editor.isActive('bold') ? 'bg-green-500/20' : ''}`}
        >
          Bold
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/20 
            ${editor.isActive('italic') ? 'bg-green-500/20' : ''}`}
        >
          Italic
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/20 
            ${editor.isActive('bulletList') ? 'bg-green-500/20' : ''}`}
        >
          List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/20 
            ${editor.isActive('codeBlock') ? 'bg-green-500/20' : ''}`}
        >
          Code
        </button>
        </div>
    );
  };

  const handleBackClick = () => {
    router.back(); 
  };

  return (
    <div className="min-h-screen bg-[#020213] py-6">
        <div className="flex items-center justify-center  py-4">
            <button
                onClick={handleBackClick}
                className="absolute left-10 text-green-500 hover:text-green-400 transition-colors cursor-pointer"
            >
                <ArrowLeft size={30} />
            </button>

            <h1 className="text-green-500 font-['Press_Start_2P'] text-3xl sm:text-4xl font-bold">
                Create Blog
            </h1>
        </div>
        <div className="container mx-auto px-4 py-12 text-green-500">
            <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 p-6 rounded-lg shadow-lg bg-[#050524] text-green-500">
                <h2 className="text-sm font-bold mb-8"><u>Write Mode</u></h2>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-3xl font-bold text-center mb-4 bg-transparent border-none focus:outline-none text-green-500"
                />

                <div className="mb-4 space-y-4">
                <div className="flex space-x-4">
                    <p><strong>Date:</strong> {date}</p>
                    <p><strong>By:</strong>
                    <input
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="border px-2 py-1 rounded-md bg-[#0a0a2e]"
                    />
                    </p>
                </div>
                
                <div className="flex space-x-4">
                    <p><strong>Category:</strong>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border px-2 py-1 rounded-md bg-[#0a0a2e]"
                    >
                        {categories.map((cat, index) => (
                        <option key={index} value={cat}>{cat}</option>
                        ))}
                    </select>
                    </p>
                    <p><strong>Reading Time:</strong>
                    <input
                        type="number"
                        value={readingTime}
                        onChange={(e) => setReadingTime(e.target.value)}
                        className="border px-2 py-1 rounded-md w-20 bg-[#0a0a2e]"
                        placeholder="Minutes"
                    /> min
                    </p>
                </div>

                <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Short about your blog..."
                    className="w-full p-4 border rounded-md h-[calc(20vh-40px)] bg-[#0a0a2e] text-green-500"
                />
                </div>
                <div className="border rounded-md overflow-hidden">
                    <MenuBar />
                    <EditorContent 
                    editor={editor} 
                    className="min-h-[300px] prose-sm prose-invert bg-[#0a0a2e] p-4"
                    />
                </div>
                </div>

            {/* Right Side - Preview Mode */}
            <div className="w-full md:w-1/2 p-6 rounded-lg shadow-lg bg-[#050524] text-green-500">
                <h2 className="text-sm font-bold mb-8"><u>Preview Mode</u></h2>
                <div className="p-6 bg-[#0a0a2e] rounded-md shadow-md">
                {/* Category Badge */}
                <div className={`inline-block px-3 py-1 mb-4 border rounded-none font-['VT323'] text-base
                    ${category === 'Tech' ? 'border-green-500 text-green-500' : ''}
                    ${category === 'Art' ? 'border-purple-500 text-purple-500' : ''}
                    ${category === 'Finance' ? 'border-yellow-500 text-yellow-500' : ''}
                `}>
                    {category}
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold mb-4 font-['Press_Start_2P'] text-primary leading-relaxed">
                    {title}
                </h1>

                {/* Metadata */}
                <div className="flex flex-wrap gap-4 text-muted-foreground mb-8 font-['VT323'] text-lg text-green-300">
                    <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>{author}</span>
                    </div>
                    <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{date}</span>
                    </div>
                    <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{readingTime} min read</span>
                    </div>
                </div>

                {/* Content */}
                <div 
                className="prose prose-invert max-w-none mb-12 font-['VT323'] text-xl"
                dangerouslySetInnerHTML={{ __html: content }} 
                />
                </div>
            </div>
            </div>

            {/* Post Blog Button */}
            <div className="flex justify-center mt-8">
            <button
                onClick={handlePostBlog}
                className="px-6 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition duration-300"
            >
                Post Blog
            </button>
            </div>
        </div>
    </div>
  );
}