import { PageHeader } from "@/components/page-header";
import { useListEmergencyContacts, getListEmergencyContactsQueryKey, EmergencyContactRole } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { PhoneCall, HeartPulse, Shield, Zap, Stethoscope, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/lib/i18n";

export default function Emergency() {
  const { t } = useLang();
  const { data: contacts, isLoading } = useListEmergencyContacts({ 
    query: { queryKey: getListEmergencyContactsQueryKey() } 
  });

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "doctor": return <Stethoscope className="w-6 h-6" />;
      case "ambulance": return <Truck className="w-6 h-6" />;
      case "police": return <Shield className="w-6 h-6" />;
      case "blood_donor": return <HeartPulse className="w-6 h-6" />;
      case "electrician": return <Zap className="w-6 h-6" />;
      default: return <PhoneCall className="w-6 h-6" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "doctor": return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-900";
      case "ambulance": return "bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-900";
      case "police": return "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
      case "blood_donor": return "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-900";
      case "electrician": return "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-900";
      default: return "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700";
    }
  };

  const groupedContacts = contacts?.reduce((acc, contact) => {
    if (!acc[contact.role]) acc[contact.role] = [];
    acc[contact.role].push(contact);
    return acc;
  }, {} as Record<string, typeof contacts>);

  const rolesOrder = ["ambulance", "doctor", "police", "electrician", "blood_donor", "other"];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-destructive/10 border-b-4 border-destructive px-4 md:px-8 py-8 -mx-4 md:-mx-6 rounded-b-xl mb-8">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <div className="bg-destructive text-white p-4 rounded-full shadow-lg shrink-0">
            <PhoneCall className="w-8 h-8" />
          </div>
          <div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-destructive">{t.emergency.title}</h1>
            <p className="text-lg text-destructive/80 mt-2 font-medium">{t.emergency.subtitle}</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-8">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : contacts?.length === 0 ? (
        <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed">
          <p className="text-muted-foreground text-lg">{t.emergency.noContacts}</p>
        </div>
      ) : (
        <div className="space-y-10">
          {rolesOrder.map((role) => {
            const roleContacts = groupedContacts?.[role];
            if (!roleContacts || roleContacts.length === 0) return null;

            return (
              <div key={role} className="space-y-4">
                <h2 className="text-2xl font-serif font-bold capitalize flex items-center gap-3 border-b pb-2">
                  <div className={`p-2 rounded-md ${getRoleColor(role)}`}>
                    {getRoleIcon(role)}
                  </div>
                  {t.emergency[role as keyof typeof t.emergency] || role.replace("_", " ")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {roleContacts.map((contact) => (
                    <a key={contact.id} href={`tel:${contact.phone}`} className="block group">
                      <Card className={`h-full border-2 transition-all hover:shadow-md ${getRoleColor(contact.role)} bg-card text-card-foreground`}>
                        <CardContent className="p-6 flex flex-col justify-between h-full relative overflow-hidden">
                          <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none transform group-hover:scale-110 transition-transform duration-500">
                            {getRoleIcon(contact.role)}
                          </div>
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-bold text-xl group-hover:text-destructive transition-colors">{contact.name}</h3>
                              {contact.isBloodDonor && contact.bloodGroup && (
                                <Badge variant="destructive" className="font-bold text-sm px-2">
                                  {contact.bloodGroup}
                                </Badge>
                              )}
                            </div>
                            {contact.description && (
                              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{contact.description}</p>
                            )}
                          </div>
                          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-destructive font-black text-2xl font-mono tracking-tight">
                            {contact.phone}
                            <PhoneCall className="w-6 h-6 animate-pulse" />
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}