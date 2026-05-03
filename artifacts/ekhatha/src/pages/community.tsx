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
import { useLang } from "@/lib/i18n";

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
  const { t } = useLang();
  
  const params = category === "All" ? { status: "approved" as const } : { status: "approved" as const, category };
  
  const { data: posts, isLoading } = useListPosts(params as any, { 
    query: { queryKey: getListPostsQueryKey(params as any) } 
  });

  const createPost = useCreatePost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });
        toast({
          title: t.community.submitSuccess,
          description: t.community.submitSuccessDesc,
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
        title={t.community.title} 
        description={t.community.subtitle}
      >
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="w-full md:w-auto font-bold text-lg">
              {t.community.submitPost}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{t.community.submitPost}</DialogTitle>
              <DialogDescription>
                {t.community.submitSuccessDesc}
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.community.postTitle}</FormLabel>
                      <FormControl>
                        <Input placeholder="" {...field} className="text-lg h-12" />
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
                      <FormLabel>{t.community.category}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="text-lg h-12">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.values(CreatePostBodyCategory).map(cat => (
                            <SelectItem key={cat} value={cat}>
                              {t.community[cat as keyof typeof t.community] || cat}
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
                      <FormLabel>{t.community.content}</FormLabel>
                      <FormControl>
                        <Textarea placeholder="" className="min-h-[120px] text-lg" {...field} />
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
                        <FormLabel>{t.community.authorName}</FormLabel>
                        <FormControl>
                          <Input placeholder="" {...field} className="text-lg h-12" />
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
                        <FormLabel>{t.community.phone}</FormLabel>
                        <FormControl>
                          <Input placeholder="" {...field} className="text-lg h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full mt-4 h-12 text-lg font-bold" disabled={createPost.isPending}>
                  {createPost.isPending ? t.community.submitting : t.community.submit}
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
            className="cursor-pointer text-base py-1.5 px-4"
            onClick={() => setCategory(cat)}
          >
            {cat === "All" ? t.community.all : t.community[cat as keyof typeof t.community] || cat.replace("_", " ")}
          </Badge>
        ))}
      </div>

      <div className="space-y-4">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : posts?.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed">
            <p className="text-muted-foreground text-lg">{t.community.noPosts}</p>
          </div>
        ) : (
          posts?.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <CardContent className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="secondary" className="capitalize text-sm px-2">
                    {t.community[post.category as keyof typeof t.community] || post.category.replace("_", " ")}
                  </Badge>
                  <span className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {format(new Date(post.createdAt), 'MMM d, yyyy')}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">{post.title}</h3>
                <p className="text-muted-foreground text-lg mb-6 whitespace-pre-wrap">{post.content}</p>
                <div className="flex flex-wrap items-center gap-6 text-base font-medium text-muted-foreground pt-4 border-t">
                  <span className="flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{post.authorName}</span>
                  </span>
                  {post.authorPhone && (
                    <a href={`tel:${post.authorPhone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Phone className="w-5 h-5" />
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
