import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useBlogPosts } from "@/hooks/useBlogPosts";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

const BlogPreview = () => {
  const ruta = useLocalePath();
  const { t } = useTranslation();
  const { posts } = useBlogPosts();
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-foreground mb-4">
            {t('blog.title')}
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={ruta(`/blog/${post.id}`)}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                {post.image ? (
<img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
) : (
<div className="w-full h-full bg-primary" />
)}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-light text-foreground mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground font-light text-sm line-clamp-2">
                  {post.excerpt}
                </p>
                
                <div className="mt-4 flex items-center text-primary text-sm font-light group-hover:gap-2 transition-all">
                  {t('blog.readMore')}
                  <ArrowRight size={16} strokeWidth={1.5} className="ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>


        <div className="text-center">
          <Link to={ruta("/blog")}>
            <Button variant="outline" size="lg" className="font-light">
              {t('blog.viewAll')}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
