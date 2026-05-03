import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useListEvents, getListEventsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, MapPin, Clock } from "lucide-react";
import { format, isPast, isToday } from "date-fns";
import { useLang } from "@/lib/i18n";

export default function Events() {
  const [filter, setFilter] = useState<string>("upcoming");
  const { t } = useLang();
  
  const params = filter === "upcoming" ? { upcoming: true } : {};
  const { data: events, isLoading } = useListEvents(params, { 
    query: { queryKey: getListEventsQueryKey(params) } 
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title={t.events.title} 
        description={t.events.subtitle}
      />
      
      <div className="mb-6">
        <Tabs value={filter} onValueChange={setFilter} className="w-full md:w-auto">
          <TabsList className="h-12 w-full md:w-auto grid grid-cols-2 bg-muted/50">
            <TabsTrigger value="upcoming" className="text-base data-[state=active]:bg-background">Upcoming</TabsTrigger>
            <TabsTrigger value="all" className="text-base data-[state=active]:bg-background">{t.events.all}</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : events?.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed">
            <p className="text-muted-foreground text-lg">{t.events.noEvents}</p>
          </div>
        ) : (
          events?.map((event) => {
            const eventDate = new Date(event.eventDate);
            const isEventPast = isPast(eventDate) && !isToday(eventDate);
            
            return (
              <Card key={event.id} className={`overflow-hidden transition-all ${isEventPast ? 'opacity-70 grayscale-[0.5]' : 'hover:shadow-md hover:border-primary/50'}`}>
                <div className="flex flex-col md:flex-row">
                  <div className={`md:w-48 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border/50 text-center ${isEventPast ? 'bg-muted' : 'bg-primary/5 text-primary'}`}>
                    <span className="text-sm font-bold uppercase tracking-wider mb-1">{format(eventDate, 'MMMM')}</span>
                    <span className="text-5xl font-black leading-none mb-1">{format(eventDate, 'd')}</span>
                    <span className="text-sm font-medium">{format(eventDate, 'EEEE')}</span>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={isEventPast ? "secondary" : "default"} className="capitalize">
                        {t.events[event.category as keyof typeof t.events] || event.category.replace("_", " ")}
                      </Badge>
                      {isToday(eventDate) && (
                        <Badge variant="destructive" className="animate-pulse">Today</Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-3">{event.title}</h3>
                    {event.description && (
                      <p className="text-muted-foreground mb-4 text-base">{event.description}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-auto pt-2">
                      <span className="flex items-center gap-1.5 font-medium text-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        {format(eventDate, 'h:mm a')}
                      </span>
                      {event.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-primary" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}