import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useListAnnouncements, getListAnnouncementsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock } from "lucide-react";
import { format } from "date-fns";
import { useLang } from "@/lib/i18n";

const CATEGORIES = ["All", "panchayat", "electricity", "water", "government_scheme", "school", "general"];

export default function Announcements() {
  const [category, setCategory] = useState<string>("All");
  const { t } = useLang();
  
  const params = category === "All" ? undefined : { category };
  const { data: announcements, isLoading } = useListAnnouncements(params, { 
    query: { queryKey: getListAnnouncementsQueryKey(params) } 
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title={t.announcements.title} 
        description={t.announcements.subtitle}
      />
      
      <div className="flex flex-wrap gap-2 pb-4 border-b">
        {CATEGORIES.map(cat => (
          <Badge 
            key={cat}
            variant={category === cat ? "default" : "outline"}
            className="cursor-pointer text-base py-1.5 px-4"
            onClick={() => setCategory(cat)}
          >
            {cat === "All" ? t.announcements.all : t.announcements[cat as keyof typeof t.announcements] || cat.replace("_", " ")}
          </Badge>
        ))}
      </div>

      <div className="space-y-4">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : announcements?.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl">
            <p className="text-muted-foreground text-lg">{t.announcements.noAnnouncements}</p>
          </div>
        ) : (
          announcements?.map((announcement) => (
            <Card key={announcement.id} className={`overflow-hidden ${announcement.isUrgent ? 'border-destructive/50 ring-1 ring-destructive/20' : ''}`}>
              {announcement.isUrgent && (
                <div className="bg-destructive text-destructive-foreground px-4 py-1.5 text-sm font-bold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  {t.announcements.urgent}
                </div>
              )}
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{announcement.title}</h3>
                    <div className="flex items-center gap-3 text-base text-muted-foreground">
                      <Badge variant="secondary" className="capitalize text-sm px-2">
                        {t.announcements[announcement.category as keyof typeof t.announcements] || announcement.category.replace("_", " ")}
                      </Badge>
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-4 h-4" />
                        {format(new Date(announcement.createdAt), 'PPP p')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap text-lg">{announcement.content}</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
