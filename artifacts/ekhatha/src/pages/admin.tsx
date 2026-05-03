import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { 
  useListPosts, getListPostsQueryKey, useUpdatePostStatus, useDeletePost,
  useListAnnouncements, getListAnnouncementsQueryKey, useCreateAnnouncement, useDeleteAnnouncement,
  useListDirectoryEntries, getListDirectoryEntriesQueryKey, useCreateDirectoryEntry, useDeleteDirectoryEntry,
  useListEvents, getListEventsQueryKey, useCreateEvent, useDeleteEvent,
  useListJobListings, getListJobListingsQueryKey, useCreateJobListing, useDeleteJobListing,
  useListEmergencyContacts, getListEmergencyContactsQueryKey, useCreateEmergencyContact, useDeleteEmergencyContact,
  CreateAnnouncementBodyCategory, CreateDirectoryEntryBodyType, CreateEventBodyCategory, CreateJobListingBodyType, CreateEmergencyContactBodyRole
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { CheckCircle2, XCircle, Trash2, PlusCircle, LockKeyhole } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("ekhatha_admin") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "ekhatha2024") {
      localStorage.setItem("ekhatha_admin", "true");
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ekhatha_admin");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Card className="w-full max-w-md shadow-xl border-primary/20">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <LockKeyhole className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="font-serif text-2xl">Village Admin Panel</CardTitle>
            <CardDescription>Enter password to manage village portal content</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Enter admin password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-center text-lg"
                />
                {error && <p className="text-sm text-destructive text-center font-medium">{error}</p>}
              </div>
              <Button type="submit" className="w-full h-12 text-lg">Login</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Admin Dashboard" 
        description="Manage all content for the Ekhatha Village Portal."
      >
        <Button variant="outline" onClick={handleLogout} className="font-semibold text-destructive hover:text-destructive">
          Logout
        </Button>
      </PageHeader>
      
      <Tabs defaultValue="posts" className="w-full">
        <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <TabsList className="h-12 bg-muted/50 min-w-max">
            <TabsTrigger value="posts" className="text-base px-6">Pending Posts</TabsTrigger>
            <TabsTrigger value="announcements" className="text-base px-6">Announcements</TabsTrigger>
            <TabsTrigger value="directory" className="text-base px-6">Directory</TabsTrigger>
            <TabsTrigger value="events" className="text-base px-6">Events</TabsTrigger>
            <TabsTrigger value="jobs" className="text-base px-6">Jobs</TabsTrigger>
            <TabsTrigger value="emergency" className="text-base px-6">Emergency</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="posts" className="mt-6 space-y-4">
          <PendingPostsAdmin />
        </TabsContent>
        <TabsContent value="announcements" className="mt-6 space-y-4">
          <AnnouncementsAdmin />
        </TabsContent>
        <TabsContent value="directory" className="mt-6 space-y-4">
          <DirectoryAdmin />
        </TabsContent>
        <TabsContent value="events" className="mt-6 space-y-4">
          <EventsAdmin />
        </TabsContent>
        <TabsContent value="jobs" className="mt-6 space-y-4">
          <JobsAdmin />
        </TabsContent>
        <TabsContent value="emergency" className="mt-6 space-y-4">
          <EmergencyAdmin />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PendingPostsAdmin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: posts, isLoading } = useListPosts({ status: "pending" }, { query: { queryKey: getListPostsQueryKey({ status: "pending" }) } });
  
  const updateStatus = useUpdatePostStatus({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey({ status: "pending" }) });
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey({ status: "approved" }) });
        toast({ title: "Post status updated" });
      }
    }
  });

  const deletePost = useDeletePost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey({ status: "pending" }) });
        toast({ title: "Post deleted" });
      }
    }
  });

  if (isLoading) return <Skeleton className="h-48 w-full" />;
  if (posts?.length === 0) return <div className="text-center py-12 bg-muted/30 rounded-xl"><p className="text-muted-foreground text-lg">No pending posts to review.</p></div>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts?.map((post) => (
        <Card key={post.id}>
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-3">
              <Badge variant="outline" className="capitalize">{post.category.replace("_", " ")}</Badge>
              <span className="text-xs text-muted-foreground">{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
            </div>
            <h3 className="font-bold text-lg mb-2">{post.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{post.content}</p>
            <div className="text-sm font-medium mb-4">By: {post.authorName} {post.authorPhone && `(${post.authorPhone})`}</div>
            <div className="flex gap-2 border-t pt-4">
              <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => updateStatus.mutate({ id: post.id, data: { status: "approved" } })}>
                <CheckCircle2 className="w-4 h-4 mr-2" /> Approve
              </Button>
              <Button size="sm" variant="outline" className="flex-1 text-destructive hover:bg-destructive/10" onClick={() => updateStatus.mutate({ id: post.id, data: { status: "rejected" } })}>
                <XCircle className="w-4 h-4 mr-2" /> Reject
              </Button>
              <Button size="icon" variant="outline" className="shrink-0 text-destructive" onClick={() => deletePost.mutate({ id: post.id })}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ANNOUNCEMENTS ADMIN
const announcementSchema = z.object({
  title: z.string().min(5),
  content: z.string().min(10),
  category: z.nativeEnum(CreateAnnouncementBodyCategory),
  isUrgent: z.boolean().default(false),
});

function AnnouncementsAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: items, isLoading } = useListAnnouncements({}, { query: { queryKey: getListAnnouncementsQueryKey() } });
  
  const create = useCreateAnnouncement({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAnnouncementsQueryKey() });
        toast({ title: "Created successfully" });
        setIsOpen(false);
        form.reset();
      }
    }
  });

  const remove = useDeleteAnnouncement({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAnnouncementsQueryKey() });
        toast({ title: "Deleted successfully" });
      }
    }
  });

  const form = useForm<z.infer<typeof announcementSchema>>({
    resolver: zodResolver(announcementSchema),
    defaultValues: { title: "", content: "", category: "general", isUrgent: false },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> Add Announcement</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Announcement</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="category" render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      {Object.values(CreateAnnouncementBodyCategory).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )} />
              <FormField control={form.control} name="content" render={({ field }) => (
                <FormItem><FormLabel>Content</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="isUrgent" render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel>Mark as Urgent</FormLabel>
                </FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full">Create</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {isLoading ? <Skeleton className="h-24 w-full" /> : items?.map(item => (
          <Card key={item.id} className="flex justify-between items-center p-4">
            <div>
              <div className="flex gap-2 items-center mb-1">
                {item.isUrgent && <Badge variant="destructive">Urgent</Badge>}
                <Badge variant="secondary">{item.category}</Badge>
              </div>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{item.content}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => remove.mutate({ id: item.id })}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// DIRECTORY ADMIN
const dirSchema = z.object({
  name: z.string().min(2),
  type: z.nativeEnum(CreateDirectoryEntryBodyType),
  category: z.string().min(2),
  description: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  workingHours: z.string().optional(),
});

function DirectoryAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: items, isLoading } = useListDirectoryEntries({}, { query: { queryKey: getListDirectoryEntriesQueryKey() } });
  
  const create = useCreateDirectoryEntry({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListDirectoryEntriesQueryKey() });
        toast({ title: "Created successfully" });
        setIsOpen(false);
        form.reset();
      }
    }
  });

  const remove = useDeleteDirectoryEntry({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListDirectoryEntriesQueryKey() });
        toast({ title: "Deleted successfully" });
      }
    }
  });

  const form = useForm<z.infer<typeof dirSchema>>({
    resolver: zodResolver(dirSchema),
    defaultValues: { name: "", type: "shop", category: "", description: "", phone: "", address: "", workingHours: "" },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> Add Directory Entry</Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Directory Entry</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {Object.values(CreateDirectoryEntryBodyType).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem><FormLabel>Category (e.g. Grocery)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="workingHours" render={({ field }) => (
                <FormItem><FormLabel>Working Hours</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full">Create</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {isLoading ? <Skeleton className="h-24 w-full" /> : items?.map(item => (
          <Card key={item.id} className="flex justify-between items-center p-4">
            <div>
              <div className="flex gap-2 items-center mb-1">
                <Badge variant="outline">{item.type}</Badge>
                <Badge variant="secondary">{item.category}</Badge>
              </div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-sm text-muted-foreground">{item.phone}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => remove.mutate({ id: item.id })}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// EVENTS ADMIN
const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  eventDate: z.string(),
  location: z.string().optional(),
  category: z.nativeEnum(CreateEventBodyCategory),
});

function EventsAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: items, isLoading } = useListEvents({}, { query: { queryKey: getListEventsQueryKey() } });
  
  const create = useCreateEvent({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListEventsQueryKey() });
        toast({ title: "Created successfully" });
        setIsOpen(false);
        form.reset();
      }
    }
  });

  const remove = useDeleteEvent({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListEventsQueryKey() });
        toast({ title: "Deleted successfully" });
      }
    }
  });

  const form = useForm<z.infer<typeof eventSchema>>({
    resolver: zodResolver(eventSchema),
    defaultValues: { title: "", description: "", eventDate: new Date().toISOString().substring(0, 16), location: "", category: "other" },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> Add Event</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Event</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {Object.values(CreateEventBodyCategory).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )} />
                <FormField control={form.control} name="eventDate" render={({ field }) => (
                  <FormItem><FormLabel>Date & Time</FormLabel><FormControl><Input type="datetime-local" {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="location" render={({ field }) => (
                <FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full">Create</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {isLoading ? <Skeleton className="h-24 w-full" /> : items?.map(item => (
          <Card key={item.id} className="flex justify-between items-center p-4">
            <div>
              <Badge variant="secondary" className="mb-1">{item.category}</Badge>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{format(new Date(item.eventDate), 'PPP p')}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => remove.mutate({ id: item.id })}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// JOBS ADMIN
const jobSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  type: z.nativeEnum(CreateJobListingBodyType),
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
  deadline: z.string().optional().transform(val => val ? val : undefined),
});

function JobsAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: items, isLoading } = useListJobListings({}, { query: { queryKey: getListJobListingsQueryKey() } });
  
  const create = useCreateJobListing({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJobListingsQueryKey() });
        toast({ title: "Created successfully" });
        setIsOpen(false);
        form.reset();
      }
    }
  });

  const remove = useDeleteJobListing({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJobListingsQueryKey() });
        toast({ title: "Deleted successfully" });
      }
    }
  });

  const form = useForm<z.infer<typeof jobSchema>>({
    resolver: zodResolver(jobSchema),
    defaultValues: { title: "", description: "", type: "job", contactName: "", contactPhone: "", deadline: "" },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> Add Job/Scheme</Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Job or Scheme</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {Object.values(CreateJobListingBodyType).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )} />
                <FormField control={form.control} name="deadline" render={({ field }) => (
                  <FormItem><FormLabel>Deadline (Optional)</FormLabel><FormControl><Input type="date" {...field} value={field.value || ""} /></FormControl></FormItem>
                )} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="contactName" render={({ field }) => (
                  <FormItem><FormLabel>Contact Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="contactPhone" render={({ field }) => (
                  <FormItem><FormLabel>Contact Phone</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full">Create</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {isLoading ? <Skeleton className="h-24 w-full" /> : items?.map(item => (
          <Card key={item.id} className="flex justify-between items-center p-4">
            <div>
              <Badge variant="secondary" className="mb-1">{item.type}</Badge>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => remove.mutate({ id: item.id })}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// EMERGENCY ADMIN
const emSchema = z.object({
  name: z.string().min(2),
  role: z.nativeEnum(CreateEmergencyContactBodyRole),
  phone: z.string().min(5),
  description: z.string().optional(),
  isBloodDonor: z.boolean().default(false),
  bloodGroup: z.string().optional(),
});

function EmergencyAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: items, isLoading } = useListEmergencyContacts({ query: { queryKey: getListEmergencyContactsQueryKey() } });
  
  const create = useCreateEmergencyContact({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListEmergencyContactsQueryKey() });
        toast({ title: "Created successfully" });
        setIsOpen(false);
        form.reset();
      }
    }
  });

  const remove = useDeleteEmergencyContact({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListEmergencyContactsQueryKey() });
        toast({ title: "Deleted successfully" });
      }
    }
  });

  const form = useForm<z.infer<typeof emSchema>>({
    resolver: zodResolver(emSchema),
    defaultValues: { name: "", role: "other", phone: "", description: "", isBloodDonor: false, bloodGroup: "" },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> Add Emergency Contact</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Emergency Contact</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="role" render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      {Object.values(CreateEmergencyContactBodyRole).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )} />
              <FormField control={form.control} name="isBloodDonor" render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0 mt-4">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel>Is Blood Donor?</FormLabel>
                </FormItem>
              )} />
              {form.watch("isBloodDonor") && (
                <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                  <FormItem><FormLabel>Blood Group</FormLabel><FormControl><Input {...field} placeholder="e.g. O+" /></FormControl></FormItem>
                )} />
              )}
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description (Optional)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full">Create</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4">
        {isLoading ? <Skeleton className="h-24 w-full" /> : items?.map(item => (
          <Card key={item.id} className="flex justify-between items-center p-4 border-l-4 border-l-destructive">
            <div>
              <div className="flex gap-2 items-center mb-1">
                <Badge variant="destructive">{item.role}</Badge>
                {item.isBloodDonor && <Badge variant="outline" className="text-red-500 border-red-200">Blood Donor</Badge>}
              </div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-sm font-mono text-destructive font-bold">{item.phone}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => remove.mutate({ id: item.id })}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
