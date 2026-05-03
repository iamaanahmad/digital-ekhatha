import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useListAnnouncements, getListAnnouncementsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock } from "lucide-react";
import { format } from "date-fns";

const CATEGORIES = ["All", "panchayat", "electricity", "water", "government_scheme", "school", "general"];

export default function Announcements() {
  const [category, setCategory] = useState<string>("All");
  
  const params = category === "All" ? undefined : { category };
  const { data: announcements, isLoading } = useListAnnouncements(params, { 
    query: { queryKey: getListAnnouncementsQueryKey(params) } 
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Announcements" 
        description="Official updates from the panchayat and village authorities."
      />
      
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
        ) : announcements?.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl">
            <p className="text-muted-foreground">No announcements found for this category.</p>
          </div>
        ) : (
          announcements?.map((announcement) => (
            <Card key={announcement.id} className={`overflow-hidden ${announcement.isUrgent ? 'border-destructive/50 ring-1 ring-destructive/20' : ''}`}>
              {announcement.isUrgent && (
                <div className="bg-destructive text-destructive-foreground px-4 py-1.5 text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Urgent Notice
                </div>
              )}
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{announcement.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Badge variant="secondary" className="capitalize">
                        {announcement.category.replace("_", " ")}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {format(new Date(announcement.createdAt), 'PPP p')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap text-base">{announcement.content}</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
