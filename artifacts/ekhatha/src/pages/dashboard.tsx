import { Card, CardContent } from "@/components/ui/card";
import { useGetDashboardSummary, useGetRecentActivity, useListAnnouncements, useListEvents } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Megaphone, Users, Phone, Calendar, Briefcase, ChevronRight, AlertTriangle, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { t } = useLang();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: announcements, isLoading: isLoadingAnnouncements } = useListAnnouncements({ limit: 3 });
  const { data: events, isLoading: isLoadingEvents } = useListEvents({ upcoming: true });
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity();

  const quickActions = [
    { label: t.dashboard.findShops, href: "/directory?type=shop", icon: Phone, color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
    { label: t.dashboard.postRequest, href: "/community", icon: Users, color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
    { label: t.dashboard.villageNews, href: "/announcements", icon: Megaphone, color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" },
    { label: t.dashboard.emergency, href: "/emergency", icon: AlertTriangle, color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300", outline: "ring-2 ring-destructive ring-offset-2" },
  ];

  return (
    <div className="space-y-8 py-4 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 rounded-3xl p-8 md:p-12 border border-primary/10 shadow-sm"
      >
        <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-primary mb-4">
          {t.dashboard.welcomeTitle}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
          {t.dashboard.welcomeSubtitle}
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {quickActions.map((action, i) => (
          <Link key={i} href={action.href} className="block group">
            <Card className={`hover:shadow-md transition-all h-full bg-card rounded-2xl ${action.outline || 'hover:border-primary/50'}`}>
              <CardContent className="p-6 md:p-8 flex flex-col items-center text-center gap-4">
                <div className={`p-4 rounded-full ${action.color} group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <span className="font-bold text-lg md:text-xl text-foreground">{action.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </motion.div>

      {isLoadingSummary ? (
        <Skeleton className="h-32 w-full rounded-2xl" />
      ) : summary ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex overflow-x-auto gap-6 pb-4 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory"
        >
          <div className="flex-none w-64 md:flex-1 bg-stone-100 dark:bg-stone-900 rounded-2xl p-6 text-center space-y-2 snap-center shrink-0">
            <div className="text-4xl font-serif font-bold text-stone-800 dark:text-stone-200">{summary.totalDirectoryEntries}</div>
            <div className="text-base font-medium text-stone-600 dark:text-stone-400">{t.dashboard.directoryListings}</div>
          </div>
          <div className="flex-none w-64 md:flex-1 bg-green-50 dark:bg-green-950 rounded-2xl p-6 text-center space-y-2 snap-center shrink-0">
            <div className="text-4xl font-serif font-bold text-green-800 dark:text-green-200">{summary.approvedPosts}</div>
            <div className="text-base font-medium text-green-600 dark:text-green-400">{t.dashboard.communityPosts}</div>
          </div>
          <div className="flex-none w-64 md:flex-1 bg-blue-50 dark:bg-blue-950 rounded-2xl p-6 text-center space-y-2 snap-center shrink-0">
            <div className="text-4xl font-serif font-bold text-blue-800 dark:text-blue-200">{summary.totalJobListings}</div>
            <div className="text-base font-medium text-blue-600 dark:text-blue-400">{t.dashboard.jobsSchemes}</div>
          </div>
          <div className="flex-none w-64 md:flex-1 bg-rose-50 dark:bg-rose-950 rounded-2xl p-6 text-center space-y-2 snap-center shrink-0">
            <div className="text-4xl font-serif font-bold text-rose-800 dark:text-rose-200">{summary.totalEmergencyContacts}</div>
            <div className="text-base font-medium text-rose-600 dark:text-rose-400">{t.dashboard.emergencyContacts}</div>
          </div>
        </motion.div>
      ) : null}

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-serif font-bold flex items-center gap-3">
              <Megaphone className="w-8 h-8 text-primary" />
              {t.dashboard.latestAnnouncements}
            </h2>
            <Link href="/announcements" className="text-base font-medium text-primary hover:underline flex items-center">
              {t.dashboard.viewAll} <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {isLoadingAnnouncements ? (
              Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)
            ) : announcements?.length === 0 ? (
              <p className="text-muted-foreground italic p-6 bg-muted/50 rounded-xl text-center text-lg">{t.dashboard.noAnnouncements}</p>
            ) : (
              announcements?.slice(0, 3).map((announcement) => (
                <Card key={announcement.id} className={`rounded-xl overflow-hidden ${announcement.isUrgent ? "border-l-4 border-l-destructive border-t-0 border-r-0 border-b-0 bg-destructive/5" : ""}`}>
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <Badge variant={announcement.isUrgent ? "destructive" : "secondary"} className="text-sm px-3 py-1">
                        {announcement.category.replace("_", " ")}
                      </Badge>
                      <span className="text-sm font-medium text-muted-foreground">{format(new Date(announcement.createdAt), 'MMM d')}</span>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{announcement.title}</h3>
                    <p className="text-base text-muted-foreground line-clamp-2">{announcement.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-serif font-bold flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              {t.dashboard.upcomingEvents}
            </h2>
            <Link href="/events" className="text-base font-medium text-primary hover:underline flex items-center">
              {t.dashboard.viewAll} <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {isLoadingEvents ? (
              Array(2).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)
            ) : events?.length === 0 ? (
              <p className="text-muted-foreground italic p-6 bg-muted/50 rounded-xl text-center text-lg">{t.dashboard.noEvents}</p>
            ) : (
              events?.slice(0, 3).map((event) => (
                <Card key={event.id} className="rounded-xl hover:shadow-md transition-shadow">
                  <CardContent className="p-0 flex items-stretch">
                    <div className="bg-primary/10 text-primary p-4 md:p-6 flex flex-col items-center justify-center min-w-[90px] border-r border-primary/10">
                      <div className="text-sm font-bold uppercase tracking-widest">{format(new Date(event.eventDate), 'MMM')}</div>
                      <div className="text-3xl md:text-4xl font-black">{format(new Date(event.eventDate), 'd')}</div>
                    </div>
                    <div className="p-4 md:p-6 flex-1 flex flex-col justify-center">
                      <h3 className="font-bold text-xl mb-2">{event.title}</h3>
                      <div className="flex items-center gap-2 mt-auto">
                        <Badge variant="outline" className="text-sm">{event.category}</Badge>
                        {event.location && <span className="text-sm text-muted-foreground line-clamp-1">• {event.location}</span>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="pt-8 mt-12 border-t"
      >
        <h2 className="text-2xl md:text-3xl font-serif font-bold flex items-center gap-3 mb-6">
          <Activity className="w-8 h-8 text-primary" />
          {t.dashboard.recentActivity}
        </h2>
        <div className="space-y-4">
          {isLoadingActivity ? (
            Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)
          ) : recentActivity?.length === 0 ? (
            <p className="text-muted-foreground italic p-6 bg-muted/50 rounded-xl text-center text-lg">{t.dashboard.noActivity}</p>
          ) : (
            <div className="relative border-l-2 border-muted ml-4 md:ml-6 space-y-8 py-2">
              {recentActivity?.map((activity, i) => (
                <div key={activity.id} className="relative pl-8 md:pl-10">
                  <div className="absolute -left-[17px] top-1 bg-background p-1.5 rounded-full border-2 border-muted shadow-sm">
                    {activity.type === 'announcement' && <Megaphone className="w-4 h-4 text-orange-500" />}
                    {activity.type === 'post' && <Users className="w-4 h-4 text-green-500" />}
                    {activity.type === 'event' && <Calendar className="w-4 h-4 text-primary" />}
                    {activity.type === 'job' && <Briefcase className="w-4 h-4 text-blue-500" />}
                    {activity.type === 'directory' && <Phone className="w-4 h-4 text-purple-500" />}
                  </div>
                  <div>
                    <p className="font-bold text-lg leading-snug">{activity.title}</p>
                    <p className="text-sm font-medium text-muted-foreground mt-1">{format(new Date(activity.createdAt), 'PPp')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}