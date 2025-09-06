"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bike, Bus, Car, Footprints, Search } from "lucide-react";
import { useEffect, useState } from "react";

export function RoutePlanner() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Plan Your Journey</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Origin" className="pl-10" />
                    </div>
                    <div className="relative">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Destination" className="pl-10" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="border-primary text-primary"><Footprints /></Button>
                        <Button variant="outline" size="icon"><Bike /></Button>
                        <Button variant="outline" size="icon"><Bus /></Button>
                        <Button variant="outline" size="icon"><Car /></Button>
                        <Button className="flex-1 ml-auto">Find Route</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
