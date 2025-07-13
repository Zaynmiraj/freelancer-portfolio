import React from 'react';
import { BlogPost } from '../../types';
import Card from './Card';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <Card className="h-full flex flex-col overflow-hidden group" interactive>
      <Link to={`/blog/${post.id}`} className="block h-full">
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
            <Calendar size={16} className="mr-1" />
            <span>{post.date}</span>
          </div>
          
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
            {post.title}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
            {post.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            {post.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </Card>
  );
};

export default BlogCard;