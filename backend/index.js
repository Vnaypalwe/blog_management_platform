const express = require('express');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

// Initialize Supabase client
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_API_KEY);

// Middleware
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());



// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .eq('password', password) 
    .single();

  if (error || !user) {
    return res.status(401).json({ message: 'Invalid credentials',success:false });
  }

  res.json({ id: user.id, name: user.name, email: user.email ,success:true});
});


// Add this route after your existing routes
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email and password are required' 
      });
    }

    // Check if user already exists
    const { data: existingUser, error: searchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'User already exists with this email' 
      });
    }

    // Insert new user
    const { data: newUser, error } = await supabase
      .from('users')
      .insert([
        {
          name,
          email,
          password,
          created_at: new Date().toISOString()
        }
      ])
      .select()
      .single();

    if (error) throw error;

    // Return success without password
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      }
    });

  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({
      success: false,
      message: 'Error creating user',
      error: err.message
    });
  }
});


// Route 1: Get All Posts
app.get('/api/posts', async (req, res) => {
  console.log("Hie");
  
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
console.log("Data:",data);

    res.json({ posts: data ,success:true});
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ message: 'Failed to fetch posts', error: err.message,success:false });
  }
});

// Route 2: Get Post by Slug
app.get('/api/posts/slug/:slug', async (req, res) => {
  const { slug } = req.params;
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .single(); // Only fetch one post, because `slug` is unique

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ message: 'Post not found' ,success:false});
    }

    res.json({ post: data ,success:true});
  } catch (err) {
    console.error("Error fetching post:", err);
    res.status(500).json({ message: 'Failed to fetch post', error: err.message ,success:false});
  }
});

// Route 3: Get Post by Category
app.get('/api/posts/category/:category', async (req, res) => {
    const { category } = req.params;
    console.log(category);
    
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('category', category)
  
      if (error) throw error;
  
      if (!data) {
        return res.status(404).json({ message: 'Post not found' ,success:false});
      }
      console.log("Data:",data);
  
      res.json({ post: data,success:true });
    } catch (err) {
      console.error("Error fetching post:", err);
      res.status(500).json({ message: 'Failed to fetch post', error: err.message,success:false });
    }
  });
  
// Route 3: Create a New Post
app.post('/api/posts', async (req, res) => {
  const { slug, title, excerpt, content, date, author, category, readingTime } = req.body;

  try {
    const { data, error } = await supabase
      .from('posts')
      .insert([{
        slug,
        title,
        excerpt,
        content,
        date,
        author,
        category,
        readingtime: readingTime,
      }])
      .select();

console.log(data);

    if (error) throw error;

    res.status(201).json({ message: 'Post created successfully', data ,success:true});
  } catch (err) {
    console.error("Error inserting post:", err);
    res.status(500).json({ message: 'Error inserting post', error: err.message,success:false });
  }
});

// Route 4: Update an Existing Post
app.put('/api/posts/:slug', async (req, res) => {
  const { slug } = req.params;
  const { title, excerpt, content, date, author, category, readingTime } = req.body;

  try {
    const { data, error } = await supabase
      .from('posts')
      .update({
        title,
        excerpt,
        content,
        date,
        author,
        category,
        readingtime: readingTime,
      })
      .eq('slug', slug);

      console.log(data);
      
    if (error) throw error;

    res.json({ message: 'Post updated successfully', data ,success:true});
  } catch (err) {
    console.error("Error updating post:", err);
    res.status(500).json({ message: 'Error updating post', error: err.message,success:false });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
