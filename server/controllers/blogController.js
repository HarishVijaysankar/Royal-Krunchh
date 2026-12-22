const Blog = require('../models/Blog');

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
};

// @desc    Get all blogs (published for public, all for admin)
// @route   GET /api/blogs
// @access  Public
const getBlogs = async (req, res, next) => {
  try {
    const { all, category } = req.query;
    const filter = {};

    if (all !== 'true') {
      filter.published = true;
    }

    if (category) {
      filter.category = category;
    }

    const blogs = await Blog.find(filter).sort({ publishedAt: -1, createdAt: -1 });

    res.json({
      success: true,
      count: blogs.length,
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
const getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug.toLowerCase().trim(),
      published: true,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
        errors: ['Blog not found with specified slug'],
      });
    }

    res.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private (Admin)
const createBlog = async (req, res, next) => {
  try {
    const { title, excerpt, content, featuredImage, category, author, published, readTime } =
      req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required',
        errors: ['Title and content must be provided'],
      });
    }

    const slug = req.body.slug ? slugify(req.body.slug) : slugify(title);

    const blogExists = await Blog.findOne({ slug });
    if (blogExists) {
      return res.status(400).json({
        success: false,
        message: 'A blog with this title/slug already exists',
        errors: ['Duplicate slug'],
      });
    }

    const blog = await Blog.create({
      title: title.trim(),
      slug,
      excerpt: excerpt ? excerpt.trim() : '',
      content,
      featuredImage: featuredImage || '',
      category: category || 'Industry Guides',
      author: author || 'Royal Krunchh Team',
      readTime: readTime || '4 min read',
      published: published !== undefined ? published : true,
      publishedAt: published ? new Date() : null,
    });

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private (Admin)
const updateBlog = async (req, res, next) => {
  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
        errors: ['Blog not found with specified ID'],
      });
    }

    const allowed = ['title','excerpt','content','featuredImage','category','author','published','readTime'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
    if (updates.title && updates.title !== blog.title) updates.slug = slugify(updates.title);
    if (updates.published === true && !blog.published) updates.publishedAt = new Date();

    blog = await Blog.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private (Admin)
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
        errors: ['Blog not found with specified ID'],
      });
    }

    await blog.deleteOne();

    res.json({
      success: true,
      message: 'Blog post deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
};
