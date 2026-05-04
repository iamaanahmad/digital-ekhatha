import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { 
  useListPosts, getListPostsQueryKey, useUpdatePostStatus, useDeletePost,
  useListAnnouncements, getListAnnouncementsQueryKey, useCreateAnnouncement, useDeleteAnnouncement,
  useListDirectoryEntries, getListDirectoryEntriesQueryKey, useCreateDirectoryEntry, useDeleteDirectoryEntry,
  useListEvents, getListEventsQueryKey, useCreateEvent, useDeleteEvent,
  useListJobListings, getListJobListingsQueryKey, useCreateJobListing, useDeleteJobListing,
  useListEmergencyContacts, getListEmergencyContactsQueryKey, useCreateEmergencyContact, useDeleteEmergencyContact,
  CreateAnnouncementBodyCategory, CreateDirectoryEntryBodyType, CreateEventBodyCategory, CreateJobListingBodyType, CreateEmergencyContactBodyRole,
  useGetNamazTimes, getGetNamazTimesQueryKey, useUpdateNamazTimes,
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
import { useUser, Show } from "@clerk/react";
import { useRole } from "@/lib/useRole";
import { useLang } from "@/lib/i18n";
import { Link } from "wouter";

export default function Admin() {
  const { isLoaded, isAdmin, isSuperAdmin, role } = useRole();
  const { t } = useLang();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <Show when="signed-out">
        <div className="flex items-center justify-center min-h-[70vh]">
          <Card className="w-full max-w-md shadow-xl border-primary/20">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <LockKeyhole className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-serif text-2xl">{t.admin.title}</CardTitle>
              <CardDescription>Please sign in to access the admin panel</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button asChild className="w-full h-12 text-lg">
                <Link href={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/sign-in`}>{t.admin.login}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </Show>

      <Show when="signed-in">
        {!isLoaded ? (
          <Skeleton className="h-64 w-full" />
        ) : !isAdmin ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <Card className="w-full max-w-md">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-destructive">Access Denied</CardTitle>
                <CardDescription>You do not have permission to view this page.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        ) : (
          <>
            <PageHeader 
              title={t.admin.title} 
              description={t.admin.subtitle}
            >
              <Badge variant={isSuperAdmin ? "destructive" : "default"} className="text-sm px-3 py-1">
                {isSuperAdmin ? "Super Admin" : "Admin"}
              </Badge>
            </PageHeader>
            
            <Tabs defaultValue="posts" className="w-full">
              <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
                <TabsList className="h-12 bg-muted/50 min-w-max">
                  <TabsTrigger value="posts" className="text-base px-6">{t.admin.posts}</TabsTrigger>
                  <TabsTrigger value="announcements" className="text-base px-6">{t.admin.announcements}</TabsTrigger>
                  <TabsTrigger value="directory" className="text-base px-6">{t.admin.directory}</TabsTrigger>
                  <TabsTrigger value="events" className="text-base px-6">{t.admin.events}</TabsTrigger>
                  <TabsTrigger value="jobs" className="text-base px-6">{t.admin.jobs}</TabsTrigger>
                  <TabsTrigger value="emergency" className="text-base px-6">{t.admin.emergency}</TabsTrigger>
                  <TabsTrigger value="namaz" className="text-base px-6">🕌 نمازٕ</TabsTrigger>
                  {isSuperAdmin && (
                    <TabsTrigger value="users" className="text-base px-6">{t.admin.users}</TabsTrigger>
                  )}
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
              <TabsContent value="namaz" className="mt-6 space-y-4">
                <NamazTimesAdmin />
              </TabsContent>
              {isSuperAdmin && (
                <TabsContent value="users" className="mt-6 space-y-4">
                  <UsersAdmin />
                </TabsContent>
              )}
            </Tabs>
          </>
        )}
      </Show>
    </div>
  );
}

function PendingPostsAdmin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useLang();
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
  if (posts?.length === 0) return <div className="text-center py-12 bg-muted/30 rounded-xl"><p className="text-muted-foreground text-lg">{t.admin.noItems}</p></div>;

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
                <CheckCircle2 className="w-4 h-4 mr-2" /> {t.admin.approve}
              </Button>
              <Button size="sm" variant="outline" className="flex-1 text-destructive hover:bg-destructive/10" onClick={() => updateStatus.mutate({ id: post.id, data: { status: "rejected" } })}>
                <XCircle className="w-4 h-4 mr-2" /> {t.admin.reject}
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
  const { t } = useLang();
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
          <Button><PlusCircle className="w-4 h-4 mr-2" /> {t.admin.add}</Button>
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
  const { t } = useLang();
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
          <Button><PlusCircle className="w-4 h-4 mr-2" /> {t.admin.add}</Button>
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
  const { t } = useLang();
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
          <Button><PlusCircle className="w-4 h-4 mr-2" /> {t.admin.add}</Button>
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
  const { t } = useLang();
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
          <Button><PlusCircle className="w-4 h-4 mr-2" /> {t.admin.add}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Job/Scheme</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => create.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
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
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="contactName" render={({ field }) => (
                  <FormItem><FormLabel>Contact Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="contactPhone" render={({ field }) => (
                  <FormItem><FormLabel>Contact Phone</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="deadline" render={({ field }) => (
                <FormItem><FormLabel>Deadline (Optional)</FormLabel><FormControl><Input type="date" {...field} /></FormControl></FormItem>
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
              <p className="text-sm text-muted-foreground">{item.contactName} {item.contactPhone && `(${item.contactPhone})`}</p>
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
const emergencySchema = z.object({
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
  const { t } = useLang();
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

  const form = useForm<z.infer<typeof emergencySchema>>({
    resolver: zodResolver(emergencySchema),
    defaultValues: { name: "", role: "other", phone: "", description: "", isBloodDonor: false, bloodGroup: "" },
  });

  return (
    <div className="space-y-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button><PlusCircle className="w-4 h-4 mr-2" /> {t.admin.add}</Button>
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
              </div>
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
              
              <div className="border p-4 rounded-md space-y-4">
                <FormField control={form.control} name="isBloodDonor" render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    <FormLabel>Is Blood Donor?</FormLabel>
                  </FormItem>
                )} />
                {form.watch("isBloodDonor") && (
                  <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                    <FormItem><FormLabel>Blood Group</FormLabel><FormControl><Input placeholder="O+" {...field} /></FormControl></FormItem>
                  )} />
                )}
              </div>

              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description (Optional)</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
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
              <Badge variant="secondary" className="mb-1">{item.role}</Badge>
              {item.isBloodDonor && <Badge variant="destructive" className="ml-2 mb-1">{item.bloodGroup || 'Blood Donor'}</Badge>}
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

// USERS ADMIN (Super Admin Only)
function UsersAdmin() {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { t } = useLang();

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/admin/users', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSetRole = async (userId: string, role: string) => {
    try {
      const res = await fetch('/api/admin/set-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ userId, role }),
      });
      if (res.ok) {
        toast({ title: "Role updated" });
        fetchUsers();
      } else {
        toast({ title: "Failed to update role", variant: "destructive" });
      }
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to update role", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-destructive/10 border border-destructive/20 rounded-md p-4 mb-4">
        <p className="text-sm font-medium text-destructive flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          You are the Super Admin. Be careful when changing roles.
        </p>
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)
        ) : users?.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">{t.admin.noItems}</p>
        ) : (
          users?.map(user => (
            <Card key={user.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-4">
              <div>
                <h3 className="font-bold">{user.firstName} {user.lastName}</h3>
                <p className="text-sm text-muted-foreground">{user.emailAddresses?.[0]?.emailAddress}</p>
                <div className="mt-2">
                  <Badge variant={user.publicMetadata?.role === 'superadmin' ? 'destructive' : user.publicMetadata?.role === 'admin' ? 'default' : 'secondary'}>
                    {user.publicMetadata?.role || 'user'}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Select 
                  defaultValue={user.publicMetadata?.role || 'user'} 
                  onValueChange={(val) => handleSetRole(user.id, val)}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">{t.admin.roleUser}</SelectItem>
                    <SelectItem value="admin">{t.admin.roleAdmin}</SelectItem>
                    <SelectItem value="superadmin">{t.admin.roleSuperAdmin}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

function NamazTimesAdmin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: current, isLoading } = useGetNamazTimes({
    query: { queryKey: getGetNamazTimesQueryKey() }
  });
  const [fajr, setFajr] = useState("");
  const [dhuhr, setDhuhr] = useState("");
  const [asr, setAsr] = useState("");
  const [maghrib, setMaghrib] = useState("");
  const [isha, setIsha] = useState("");

  useEffect(() => {
    if (current) {
      setFajr(current.fajr);
      setDhuhr(current.dhuhr);
      setAsr(current.asr);
      setMaghrib(current.maghrib);
      setIsha(current.isha);
    }
  }, [current]);

  const updateMutation = useUpdateNamazTimes({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetNamazTimesQueryKey() });
        toast({ title: "Prayer times updated", description: "The Masjid prayer times have been saved." });
      },
      onError: () => {
        toast({ title: "Failed to save", variant: "destructive" });
      },
    },
  });

  const handleSave = () => {
    updateMutation.mutate({ data: { fajr, dhuhr, asr, maghrib, isha } });
  };

  const PRAYERS = [
    { key: "fajr",    label: "فجر  Fajr",    icon: "🌙", value: fajr,    set: setFajr    },
    { key: "dhuhr",   label: "ظہر  Dhuhr",   icon: "☀️", value: dhuhr,   set: setDhuhr   },
    { key: "asr",     label: "عصر  Asr",     icon: "🌤️", value: asr,     set: setAsr     },
    { key: "maghrib", label: "مغرب  Maghrib", icon: "🌅", value: maghrib, set: setMaghrib },
    { key: "isha",    label: "عشاء  Isha",   icon: "🌃", value: isha,    set: setIsha    },
  ];

  return (
    <div className="max-w-lg space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-xl">🕌</span> Ekhatha Masjid — Prayer Times
          </CardTitle>
          <CardDescription>
            Set the local prayer times for Ekhatha Masjid. These are shown to all villagers on the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <div className="space-y-3">
              {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3">
                {PRAYERS.map((p) => (
                  <div key={p.key} className="flex items-center gap-3">
                    <span className="text-xl w-8 shrink-0 text-center">{p.icon}</span>
                    <label className="w-36 text-sm font-semibold shrink-0 text-right">{p.label}</label>
                    <Input
                      value={p.value}
                      onChange={(e) => p.set(e.target.value)}
                      placeholder="e.g. 4:30 AM"
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
              <Button
                onClick={handleSave}
                disabled={updateMutation.isPending}
                className="w-full mt-2"
              >
                {updateMutation.isPending ? "Saving..." : "Save Prayer Times"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Ensure AlertTriangle is imported for the users tab
import { AlertTriangle } from "lucide-react";