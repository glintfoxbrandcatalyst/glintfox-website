import fs from 'fs';
import path from 'path';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  author: string;
  content: string;
}

const dataFilePath = path.join(process.cwd(), 'lib', 'blogData.json');

export function getAllPosts(): BlogPost[] {
  try {
    const jsonData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(jsonData) as BlogPost[];
  } catch (error) {
    console.error('Error reading blog data:', error);
    return [];
  }
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug);
}
