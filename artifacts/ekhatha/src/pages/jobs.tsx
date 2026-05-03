import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useListJobListings, getListJobListingsQueryKey, JobListingType } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Landmark, BookOpen, GraduationCap, Phone, User, CalendarDays } from "lucide-react";
import { format } from "date-fns";

export default function Jobs() {
  const [type, setType] = useState<string>("all");
  
  const params: any = type === "all" ? {} : { type };
  const { data: jobs, isLoading } = useListJobListings(params, { 
    query: { queryKey: getListJobListingsQueryKey(params) } 
  });

  const getTypeIcon = (jobType: string) => {
    switch (jobType) {
      case "job": return <Briefcase className="w-5 h-5 text-blue-600" />;
      case "govt_scheme": return <Landmark className="w-5 h-5 text-orange-600" />;
      case "tuition": return <BookOpen className="w-5 h-5 text-green-600" />;
      case "training": return <GraduationCap className="w-5 h-5 text-purple-600" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  const getTypeName = (jobType: string) => {
    switch (jobType) {
      case "job": return "Local Job";
      case "govt_scheme": return "Govt Scheme";
      case "tuition": return "Tuition";
      case "training": return "Training";
      default: return jobType.replace("_", " ");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Jobs & Education" 
        description="Local employment opportunities, government schemes, and educational resources."
      />
      
      <div className="mb-6 overflow-x-auto pb-2">
        <Tabs value={type} onValueChange={setType} className="w-full min-w-max">
          <TabsList className="h-12 w-full bg-muted/50">
            <TabsTrigger value="all" className="text-base flex-1 data-[state=active]:bg-background">All</TabsTrigger>
            <TabsTrigger value="job" className="text-base flex-1 data-[state=active]:bg-background">Jobs</TabsTrigger>
            <TabsTrigger value="govt_scheme" className="text-base flex-1 data-[state=active]:bg-background">Schemes</TabsTrigger>
            <TabsTrigger value="tuition" className="text-base flex-1 data-[state=active]:bg-background">Tuitions</TabsTrigger>
            <TabsTrigger value="training" className="text-base flex-1 data-[state=active]:bg-background">Trainings</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-48 w-full" />)
        ) : jobs?.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-muted/30 rounded-xl border border-dashed">
            <p className="text-muted-foreground text-lg">No listings found for this category.</p>
          </div>
        ) : (
          jobs?.map((job) => (
            <Card key={job.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-muted p-2.5 rounded-xl border">
                      {getTypeIcon(job.type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl leading-tight line-clamp-2">{job.title}</h3>
                      <div className="text-sm font-medium text-muted-foreground mt-1">
                        {getTypeName(job.type)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-base mb-6 flex-1 whitespace-pre-wrap line-clamp-3">
                  {job.description}
                </p>
                
                <div className="mt-auto space-y-3 pt-4 border-t bg-muted/20 -mx-6 px-6 -mb-6 pb-6 rounded-b-xl">
                  {job.deadline && (
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarDays className="w-4 h-4 text-destructive" />
                      <span className="font-medium text-destructive">Deadline: {format(new Date(job.deadline), 'MMM d, yyyy')}</span>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground">
                    {job.contactName && (
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{job.contactName}</span>
                      </div>
                    )}
                    {job.contactPhone && (
                      <a href={`tel:${job.contactPhone}`} className="flex items-center gap-2 text-primary hover:underline font-bold">
                        <Phone className="w-4 h-4" />
                        {job.contactPhone}
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
