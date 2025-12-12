import { Layout } from "@/components/layout/Layout";
import { usePosts } from "@/hooks/usePosts";
import { PostCard } from "@/components/PostCard";
import { CreatePostDialog } from "@/components/CreatePostDialog";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2, FileText } from "lucide-react";

export default function Posts() {
  const { user } = useAuth();
  const { data: posts = [], isLoading } = usePosts();

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Community <span className="gradient-text">Posts</span>
              </h1>
              <p className="text-muted-foreground">
                Latest updates and announcements from startups
              </p>
            </div>
            {user && <CreatePostDialog />}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {/* Posts List */}
          {!isLoading && posts.length > 0 && (
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && posts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-lg font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-6">
                Be the first to share something with the community!
              </p>
              {user && <CreatePostDialog />}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
