import { Card, CardContent } from "@/components/ui/card";
import { useGetDashboardSummary, useGetRecentActivity, useListAnnouncements, useListEvents } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Megaphone, Users, Phone, Calendar, Briefcase, ChevronRight, AlertTriangle, Activity, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";
import { NamazTimes } from "@/components/namaz-times";

export default function Dashboard() {
  const { t, language } = useLang();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: announcements, isLoading: isLoadingAnnouncements } = useListAnnouncements({ limit: 3 });
  const { data: events, isLoading: isLoadingEvents } = useListEvents({ upcoming: true });
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity();

  const islamicGreeting =
    language === "ur" ? "السلام عليكم" :
    language === "hi" ? "السلام عليكم — अस्सलामु अलैकुम" :
    "السلام عليكم — Assalamualaikum";

  const quickActions = [
    { label: t.dashboard.findShops, href: "/directory", icon: Phone, bg: "bg-blue-50 dark:bg-blue-950", iconColor: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200" },
    { label: t.dashboard.postRequest, href: "/community", icon: Users, bg: "bg-emerald-50 dark:bg-emerald-950", iconColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200" },
    { label: t.dashboard.masjid, href: "/directory?type=masjid", icon: MapPin, bg: "bg-teal-50 dark:bg-teal-950", iconColor: "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-200" },
    { label: t.dashboard.emergency, href: "/emergency", icon: AlertTriangle, bg: "bg-red-50 dark:bg-red-950", iconColor: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200", outline: "ring-2 ring-destructive/50" },
  ];

  return (
    <div className="space-y-6 py-4 overflow-hidden">

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-gradient-to-br from-primary/15 via-primary/8 to-accent/15 rounded-3xl p-6 md:p-10 border border-primary/15 shadow-sm"
      >
        {/* decorative crescent */}
        <div className="absolute top-4 right-4 md:top-6 md:right-8 opacity-10 text-7xl md:text-9xl select-none pointer-events-none leading-none">
          ☽
        </div>
        <p className="text-base md:text-lg font-medium text-primary/70 mb-2 font-serif tracking-wide">
          {islamicGreeting}
        </p>
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary mb-3 leading-tight">
          {t.dashboard.welcomeTitle}
        </h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          {t.dashboard.welcomeSubtitle}
        </p>
      </motion.div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {quickActions.map((action, i) => (
          <Link key={i} href={action.href} className="block group">
            <div className={`rounded-2xl border ${action.bg} ${action.outline || "hover:border-primary/40"} hover:shadow-md transition-all p-4 md:p-6 flex flex-col items-center text-center gap-3 h-full`}>
              <div className={`p-3 md:p-4 rounded-full ${action.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="font-bold text-base md:text-lg text-foreground leading-tight">{action.label}</span>
            </div>
          </Link>
        ))}
      </motion.div>

      {/* Namaz times */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18 }}
      >
        <NamazTimes />
      </motion.div>

      {/* Stats */}
      {isLoadingSummary ? (
        <Skeleton className="h-24 w-full rounded-2xl" />
      ) : summary ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {[
            { label: t.dashboard.directoryListings, value: summary.totalDirectoryEntries, color: "text-stone-700 dark:text-stone-200", bg: "bg-stone-100 dark:bg-stone-900" },
            { label: t.dashboard.communityPosts, value: summary.approvedPosts, color: "text-green-700 dark:text-green-200", bg: "bg-green-50 dark:bg-green-950" },
            { label: t.dashboard.jobsSchemes, value: summary.totalJobListings, color: "text-blue-700 dark:text-blue-200", bg: "bg-blue-50 dark:bg-blue-950" },
            { label: t.dashboard.emergencyContacts, value: summary.totalEmergencyContacts, color: "text-rose-700 dark:text-rose-200", bg: "bg-rose-50 dark:bg-rose-950" },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-2xl p-4 text-center`}>
              <div className={`text-3xl font-serif font-black ${s.color}`}>{s.value}</div>
              <div className="text-xs font-medium text-muted-foreground mt-1 leading-snug">{s.label}</div>
            </div>
          ))}
        </motion.div>
      ) : null}

      {/* Announcements + Events grid */}
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-serif font-bold flex items-center gap-2">
              <Megaphone className="w-6 h-6 text-primary shrink-0" />
              {t.dashboard.latestAnnouncements}
            </h2>
            <Link href="/announcements" className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5">
              {t.dashboard.viewAll} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {isLoadingAnnouncements
              ? Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)
              : announcements?.length === 0
              ? <p className="text-muted-foreground italic p-5 bg-muted/50 rounded-xl text-center">{t.dashboard.noAnnouncements}</p>
              : announcements?.slice(0, 3).map((a) => (
                <Card key={a.id} className={`rounded-xl overflow-hidden ${a.isUrgent ? "border-l-4 border-l-destructive bg-destructive/5" : ""}`}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={a.isUrgent ? "destructive" : "secondary"} className="text-xs">
                        {a.category.replace("_", " ")}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{format(new Date(a.createdAt), "MMM d")}</span>
                    </div>
                    <h3 className="font-bold text-base mb-1 leading-snug">{a.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{a.content}</p>
                  </CardContent>
                </Card>
              ))
            }
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.32 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-serif font-bold flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary shrink-0" />
              {t.dashboard.upcomingEvents}
            </h2>
            <Link href="/events" className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5">
              {t.dashboard.viewAll} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {isLoadingEvents
              ? Array(2).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)
              : events?.length === 0
              ? <p className="text-muted-foreground italic p-5 bg-muted/50 rounded-xl text-center">{t.dashboard.noEvents}</p>
              : events?.slice(0, 3).map((event) => (
                <Card key={event.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <CardContent className="p-0 flex items-stretch">
                    <div className="bg-primary/10 text-primary p-4 flex flex-col items-center justify-center min-w-[72px] border-r border-primary/10 shrink-0">
                      <div className="text-xs font-bold uppercase tracking-widest">{format(new Date(event.eventDate), "MMM")}</div>
                      <div className="text-2xl font-black">{format(new Date(event.eventDate), "d")}</div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-center min-w-0">
                      <h3 className="font-bold text-base leading-snug mb-1">{event.title}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">{event.category}</Badge>
                        {event.location && <span className="text-xs text-muted-foreground truncate">• {event.location}</span>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            }
          </div>
        </motion.div>
      </div>

      {/* Recent activity */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.38 }}
        className="pt-6 mt-8 border-t"
      >
        <h2 className="text-xl md:text-2xl font-serif font-bold flex items-center gap-2 mb-4">
          <Activity className="w-6 h-6 text-primary shrink-0" />
          {t.dashboard.recentActivity}
        </h2>
        <div className="space-y-3">
          {isLoadingActivity
            ? Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-xl" />)
            : recentActivity?.length === 0
            ? <p className="text-muted-foreground italic p-5 bg-muted/50 rounded-xl text-center">{t.dashboard.noActivity}</p>
            : (
              <div className="relative border-l-2 border-muted ml-5 space-y-6 py-1">
                {recentActivity?.map((activity) => (
                  <div key={activity.id} className="relative pl-7">
                    <div className="absolute -left-[17px] top-0.5 bg-background p-1 rounded-full border-2 border-muted shadow-sm">
                      {activity.type === "announcement" && <Megaphone className="w-3.5 h-3.5 text-orange-500" />}
                      {activity.type === "post"         && <Users      className="w-3.5 h-3.5 text-green-500" />}
                      {activity.type === "event"        && <Calendar   className="w-3.5 h-3.5 text-primary" />}
                      {activity.type === "job"          && <Briefcase  className="w-3.5 h-3.5 text-blue-500" />}
                      {activity.type === "directory"    && <Phone      className="w-3.5 h-3.5 text-purple-500" />}
                    </div>
                    <p className="font-semibold text-sm leading-snug">{activity.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{format(new Date(activity.createdAt), "PPp")}</p>
                  </div>
                ))}
              </div>
            )
          }
        </div>
      </motion.div>
    </div>
  );
}
