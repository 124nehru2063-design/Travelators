'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
    intelligentRerouting,
    type IntelligentReroutingInput,
    type IntelligentReroutingOutput,
} from '@/ai/flows/intelligent-rerouting';
import { useEffect, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Route } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';

interface RerouteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  interruptedTravelator: string;
}

const rerouteInput: IntelligentReroutingInput = {
  origin: 'Central Station',
  destination: 'North Plaza',
  currentRoute: 'Take the Green Line metro to Downtown, then use the T3 - Skywalk Express travelator to reach North Plaza.',
  interruptedTravelator: 'T3 - Skywalk Express',
  userPreferences: 'Prefers fastest route, willing to walk up to 10 minutes.',
  realTimeUpdates: 'Moderate foot traffic around Downtown station. All other travelators are operational. Slight congestion on bus routes.',
};

export function RerouteDialog({ open, onOpenChange, interruptedTravelator }: RerouteDialogProps) {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<IntelligentReroutingOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setLoading(true);
      setError(null);
      setResult(null);
      
      const runRerouting = async () => {
        try {
          const output = await intelligentRerouting({
              ...rerouteInput,
              interruptedTravelator,
          });
          setResult(output);
        } catch (e: any) {
          setError('Failed to generate a new route. Please try again later.');
          console.error(e);
        } finally {
          setLoading(false);
        }
      };
      runRerouting();
    }
  }, [open, interruptedTravelator]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-lg">
        <DialogHeader>
          <DialogTitle>Intelligent Rerouting</DialogTitle>
          <DialogDescription>
            {interruptedTravelator} is currently out of service. We&apos;re finding the best alternative route for you.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            {loading && (
                 <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p>Analyzing alternatives...</p>
                 </div>
            )}
            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {result && (
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2 text-primary">
                             <Route /> New Route
                           </CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">{result.adjustedRoute}</p>
                        </CardContent>
                    </Card>
                    <Card>
                         <CardHeader>
                            <CardTitle className="text-base font-semibold">Reasoning</CardTitle>
                         </CardHeader>
                         <CardContent>
                            <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                         </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
