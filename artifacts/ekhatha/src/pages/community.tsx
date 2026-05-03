import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { 
  useListPosts, getListPostsQueryKey, 
  useCreatePost, getCreatePostMutationOptions,
  PostCategory, CreatePostBodyCategory 
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { User, Phone, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const CATEGORIES = ["All", ...Object.values(PostCategory)];

const formSchema = z.object({
  authorName: z.string().min(2, "Name must be at least 2 characters"),
  authorPhone: z.string().optional(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Content must be at least 10 characters"),
  category: z.nativeEnum(CreatePostBodyCategory),
});

export default function Community() {
  const [category, setCategory] = useState<string>("All");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const params = category === "All" ? { status: "approved" as const } : { status: "approved" as const, category };
  
  // Need to cast to any to bypass strict Orval types for params, or just use what we have
  const { data: posts, isLoading } = useListPosts(params as any, { 
    query: { queryKey: getListPostsQueryKey(params as any) } 
  });

  const createPost = useCreatePost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });
        toast({
          title: "Post submitted!",
          description: "Your post has been submitted and will appear after admin approval.",
        });
        setIsDialogOpen(false);
        form.reset();
      },
    }
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      authorName: "",
      authorPhone: "",
      title: "",
      content: "",
      category: "news",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createPost.mutate({ data: values });
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Community Posts" 
        description="Share news, ask for help, or post updates to the village."
      >
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="w-full md:w-auto font-semibold">
              Create New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create a Community Post</DialogTitle>
              <DialogDescription>
                Your post will be reviewed by the village admin before it is published.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="What is your post about?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.values(CreatePostBodyCategory).map(cat => (
                            <SelectItem key={cat} value={cat}>
                              {cat.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Write the details here..." className="min-h-[100px]" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="authorName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="authorPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="9876543210" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full mt-4" disabled={createPost.isPending}>
                  {createPost.isPending ? "Submitting..." : "Submit for Approval"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </PageHeader>
      
      <div className="flex flex-wrap gap-2 pb-4 border-b">
        {CATEGORIES.map(cat => (
          <Badge 
            key={cat}
            variant={category === cat ? "default" : "outline"}
            className="cursor-pointer text-sm py-1 px-3"
            onClick={() => setCategory(cat)}
          >
            {cat.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}
          </Badge>
        ))}
      </div>

      <div className="space-y-4">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : posts?.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed">
            <p className="text-muted-foreground text-lg">No posts found in this category.</p>
          </div>
        ) : (
          posts?.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <CardContent className="p-5 md:p-6">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="secondary" className="capitalize text-xs">
                    {post.category.replace("_", " ")}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {format(new Date(post.createdAt), 'MMM d, yyyy')}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{post.title}</h3>
                <p className="text-muted-foreground mb-4 whitespace-pre-wrap">{post.content}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-4 border-t">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">{post.authorName}</span>
                  </span>
                  {post.authorPhone && (
                    <a href={`tel:${post.authorPhone}`} className="flex items-center gap-1 hover:text-primary transition-colors">
                      <Phone className="w-4 h-4" />
                      {post.authorPhone}
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
