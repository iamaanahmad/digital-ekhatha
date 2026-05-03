import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useListDirectoryEntries, getListDirectoryEntriesQueryKey, DirectoryEntryType } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Phone, Clock, Store, User, Wrench } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebounce } from "use-debounce";
import { useLang } from "@/lib/i18n";

export default function Directory() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);
  const [type, setType] = useState<string>("all");
  const { t } = useLang();
  
  const params: any = {};
  if (debouncedSearch) params.search = debouncedSearch;
  if (type !== "all") params.type = type;
  
  const { data: entries, isLoading } = useListDirectoryEntries(params, { 
    query: { queryKey: getListDirectoryEntriesQueryKey(params) } 
  });

  const getIcon = (entryType: string) => {
    switch (entryType) {
      case "shop": return <Store className="w-5 h-5 text-blue-600" />;
      case "person": return <User className="w-5 h-5 text-green-600" />;
      case "service": return <Wrench className="w-5 h-5 text-orange-600" />;
      default: return <Store className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title={t.directory.title} 
        description={t.directory.subtitle}
      />
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder={t.directory.search} 
            className="pl-10 h-12 text-base md:text-lg bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Tabs value={type} onValueChange={setType} className="w-full md:w-auto">
          <TabsList className="h-12 w-full md:w-auto grid grid-cols-4 bg-muted/50">
            <TabsTrigger value="all" className="text-base data-[state=active]:bg-background">{t.directory.all}</TabsTrigger>
            <TabsTrigger value="shop" className="text-base data-[state=active]:bg-background">{t.directory.shop}</TabsTrigger>
            <TabsTrigger value="service" className="text-base data-[state=active]:bg-background">{t.directory.service}</TabsTrigger>
            <TabsTrigger value="person" className="text-base data-[state=active]:bg-background">{t.directory.person}</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-48 w-full" />)
        ) : entries?.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-muted/30 rounded-xl border border-dashed">
            <p className="text-muted-foreground text-lg">{t.directory.noEntries}</p>
          </div>
        ) : (
          entries?.map((entry) => (
            <Card key={entry.id} className="hover:border-primary/30 transition-colors flex flex-col h-full">
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-muted p-2 rounded-lg">
                      {getIcon(entry.type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{entry.name}</h3>
                      <Badge variant="secondary" className="mt-1 font-normal text-xs">{entry.category}</Badge>
                    </div>
                  </div>
                </div>
                
                {entry.description && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{entry.description}</p>
                )}
                
                <div className="mt-auto space-y-2 pt-4 border-t border-border/50 text-sm">
                  {entry.phone && (
                    <a href={`tel:${entry.phone}`} className="flex items-center gap-2 text-primary hover:underline font-medium">
                      <Phone className="w-4 h-4" />
                      {entry.phone}
                    </a>
                  )}
                  {entry.address && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{entry.address}</span>
                    </div>
                  )}
                  {entry.workingHours && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{entry.workingHours}</span>
                    </div>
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