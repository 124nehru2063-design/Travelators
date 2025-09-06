"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RerouteDialog } from './reroute-dialog';
import { Separator } from '../ui/separator';

const travelators = [
    { id: "T1", name: "T1 - Metro Link", status: "Operational", speed: "1.5 m/s", energy: "Solar Powered" },
    { id: "T2", name: "T2 - Concourse Connector", status: "Operational", speed: "1.2 m/s", energy: "Grid" },
    { id: "T3", name: "T3 - Skywalk Express", status: "Interrupted", speed: "2.0 m/s", energy: "Solar Powered" },
    { id: "T4", name: "T4 - Plaza Runner", status: "Maintenance", speed: "1.8 m/s", energy: "Grid" },
];

export function TravelatorStatus() {
    const [rerouteDialogOpen, setRerouteDialogOpen] = useState(false);
    const [selectedTravelator, setSelectedTravelator] = useState('');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);


    const handleRerouteClick = (name: string) => {
        setSelectedTravelator(name);
        setRerouteDialogOpen(true);
    };

    const getStatusVariant = (status: string) => {
        switch (status) {
            case "Operational": return "default";
            case "Interrupted": return "destructive";
            case "Maintenance": return "secondary";
            default: return "outline";
        }
    };
    
    if (!isClient) {
        return null;
    }

    return (
        <>
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Travelator Status</CardTitle>
                    <CardDescription>Real-time updates on moving walkways.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {travelators.map((t, index) => (
                            <li key={t.id}>
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold">{t.name}</p>
                                        <Badge variant={getStatusVariant(t.status)} className={`${t.status === 'Operational' ? 'bg-green-500' : ''}`}>
                                            {t.status}
                                        </Badge>
                                    </div>
                                    <div className="text-sm text-muted-foreground flex justify-between">
                                        <span>Speed: {t.speed}</span>
                                        <span>Energy: {t.energy}</span>
                                    </div>
                                    {t.status === "Interrupted" && (
                                        <Button 
                                            size="sm" 
                                            variant="outline"
                                            onClick={() => handleRerouteClick(t.name)}
                                            className="mt-2 w-full"
                                        >
                                            Find Alternative Route
                                        </Button>
                                    )}
                                </div>
                                {index < travelators.length - 1 && <Separator className="mt-4" />}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <RerouteDialog 
                open={rerouteDialogOpen} 
                onOpenChange={setRerouteDialogOpen}
                interruptedTravelator={selectedTravelator}
            />
        </>
    );
}
