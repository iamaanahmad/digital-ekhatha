import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetDashboardSummary, useGetRecentActivity, useListAnnouncements, useListEvents } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Megaphone, Users, Phone, Calendar, Briefcase, ChevronRight, AlertTriangle, ArrowRight, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: announcements, isLoading: isLoadingAnnouncements } = useListAnnouncements({ limit: 3 });
  const { data: events, isLoading: isLoadingEvents } = useListEvents({ upcoming: true });
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity();

  const quickActions = [
    { label: "Find Shops", href: "/directory?type=shop", icon: Phone, color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
    { label: "Post Request", href: "/community", icon: Users, color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
    { label: "Village News", href: "/announcements", icon: Megaphone, color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" },
    { label: "Emergency", href: "/emergency", icon: AlertTriangle, color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 py-4">
      <div className="bg-primary/5 rounded-2xl p-6 md:p-8 border border-primary/10">
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary mb-3">
          Welcome to Ekhatha
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          The digital home for our village. Find local services, stay updated with panchayat news, and connect with neighbors.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action, i) => (
          <Link key={i} href={action.href} className="block group">
            <Card className="hover:border-primary/50 transition-colors h-full bg-card">
              <CardContent className="p-4 md:p-6 flex flex-col items-center text-center gap-3">
                <div className={`p-3 rounded-full ${action.color} group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-6 h-6" />
                </div>
                <span className="font-medium text-foreground">{action.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
              <Megaphone className="w-6 h-6 text-primary" />
              Latest Announcements
            </h2>
            <Link href="/announcements" className="text-sm font-medium text-primary hover:underline flex items-center">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {isLoadingAnnouncements ? (
              Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)
            ) : announcements?.length === 0 ? (
              <p className="text-muted-foreground italic p-4 bg-muted/50 rounded-lg text-center">No recent announcements.</p>
            ) : (
              announcements?.slice(0, 3).map((announcement) => (
                <Card key={announcement.id} className={announcement.isUrgent ? "border-destructive/50 bg-destructive/5" : ""}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={announcement.isUrgent ? "destructive" : "secondary"}>
                        {announcement.category.replace("_", " ")}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{format(new Date(announcement.createdAt), 'MMM d')}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{announcement.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{announcement.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              Upcoming Events
            </h2>
            <Link href="/events" className="text-sm font-medium text-primary hover:underline flex items-center">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {isLoadingEvents ? (
              Array(2).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)
            ) : events?.length === 0 ? (
              <p className="text-muted-foreground italic p-4 bg-muted/50 rounded-lg text-center">No upcoming events.</p>
            ) : (
              events?.slice(0, 3).map((event) => (
                <Card key={event.id}>
                  <CardContent className="p-4 flex gap-4 items-center">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 text-center min-w-[70px]">
                      <div className="text-xs font-bold uppercase">{format(new Date(event.eventDate), 'MMM')}</div>
                      <div className="text-2xl font-black">{format(new Date(event.eventDate), 'd')}</div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{event.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs font-normal">{event.category}</Badge>
                        {event.location && <span className="ml-2">• {event.location}</span>}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
      
      <div className="pt-8 mt-8 border-t">
        <h2 className="text-2xl font-serif font-bold flex items-center gap-2 mb-4">
          <Activity className="w-6 h-6 text-primary" />
          Recent Activity
        </h2>
        <div className="space-y-4">
          {isLoadingActivity ? (
            Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)
          ) : recentActivity?.length === 0 ? (
            <p className="text-muted-foreground italic p-4 bg-muted/50 rounded-lg text-center">No recent activity.</p>
          ) : (
            recentActivity?.map((activity) => (
              <div key={activity.id} className="flex gap-4 items-start p-4 bg-muted/30 rounded-lg">
                <div className="bg-background p-2 rounded-full shadow-sm">
                  {activity.type === 'announcement' && <Megaphone className="w-4 h-4 text-orange-500" />}
                  {activity.type === 'post' && <Users className="w-4 h-4 text-green-500" />}
                  {activity.type === 'event' && <Calendar className="w-4 h-4 text-primary" />}
                  {activity.type === 'job' && <Briefcase className="w-4 h-4 text-blue-500" />}
                  {activity.type === 'directory' && <Phone className="w-4 h-4 text-purple-500" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm md:text-base">{activity.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{format(new Date(activity.createdAt), 'PPp')}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {isLoadingSummary ? (
        <Skeleton className="h-32 w-full" />
      ) : summary ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 border-t pt-8">
          <div className="text-center space-y-1">
            <div className="text-3xl font-bold text-primary">{summary.totalDirectoryEntries}</div>
            <div className="text-sm text-muted-foreground">Directory Listings</div>
          </div>
          <div className="text-center space-y-1">
            <div className="text-3xl font-bold text-primary">{summary.approvedPosts}</div>
            <div className="text-sm text-muted-foreground">Community Posts</div>
          </div>
          <div className="text-center space-y-1">
            <div className="text-3xl font-bold text-primary">{summary.totalJobListings}</div>
            <div className="text-sm text-muted-foreground">Jobs & Schemes</div>
          </div>
          <div className="text-center space-y-1">
            <div className="text-3xl font-bold text-primary">{summary.totalEmergencyContacts}</div>
            <div className="text-sm text-muted-foreground">Emergency Contacts</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
