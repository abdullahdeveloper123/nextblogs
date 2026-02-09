import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import prism from 'remark-prism';

/**
 * Get all blog posts from the content/posts directory
 * @returns {import('../types/blog').BlogPost[]} Array of blog posts sorted by date descending
 */
export function getAllPosts() {
  const postsDirectory = path.join(process.cwd(), 'content/posts');
  
  // Check if directory exists
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  
  const filenames = fs.readdirSync(postsDirectory);
  
  // Filter only markdown files
  const markdownFiles = filenames.filter(filename => filename.endsWith('.md'));
  
  const posts = markdownFiles.map(filename => {
    const slug = filename.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || '',
      date: data.date || '',
      author: data.author || '',
      excerpt: data.excerpt || '',
      content
    };
  });
  
  // Sort posts by date in descending order (newest first)
  return posts.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });
}

/**
 * Convert markdown content to HTML
 * @param {string} markdown - Raw markdown content
 * @returns {Promise<string>} HTML string
 */
async function markdownToHtml(markdown) {
  const result = await remark()
    .use(html, { sanitize: false })
    .use(prism)
    .process(markdown);
  
  return result.toString();
}

/**
 * Get a single blog post by its slug
 * @param {string} slug - The post slug (filename without .md extension)
 * @returns {Promise<import('../types/blog').BlogPost>} Blog post object with HTML content
 */
export async function getPostBySlug(slug) {
  const postsDirectory = path.join(process.cwd(), 'content/posts');
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  
  // Read the markdown file
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  // Convert markdown to HTML
  const contentHtml = await markdownToHtml(content);
  
  return {
    slug,
    title: data.title || '',
    date: data.date || '',
    author: data.author || '',
    excerpt: data.excerpt || '',
    content,
    contentHtml
  };
}
