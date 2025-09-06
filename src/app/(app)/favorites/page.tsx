import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { List, MapPin, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const favoriteRoutes = [
    { id: 1, name: "Home to Work", from: "123 Green St", to: "456 Business Ave", modes: "Walk + Travelator T1" },
    { id: 2, name: "Weekend Jog", from: "City Park", to: "Lakefront", modes: "Bike" },
    { id: 3, name: "Shopping Trip", from: "Uptown Station", to: "Mega Mall", modes: "Bus + Travelator T4" },
];

const favoriteStations = [
    { id: 1, name: "Central Station", lines: "Red, Blue" },
    { id: 2, name: "North Plaza", lines: "Green" },
    { id: 3, name: "Tech Park Hub", lines: "Express 1, Shuttle B" },
];

export default function FavoritesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Favorites</h1>
                <p className="text-muted-foreground">Your saved routes and stations for quick access.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <List className="text-primary"/>
                        Favorite Routes
                    </CardTitle>
                    <CardDescription>Quickly start navigation for your most frequent trips.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {favoriteRoutes.map((route, index) => (
                            <li key={route.id}>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                                            <p className="font-semibold">{route.name}</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{route.from} → {route.to}</p>
                                        <p className="text-xs text-muted-foreground">{route.modes}</p>
                                    </div>
                                    <Button size="sm">Start</Button>
                                </div>
                                {index < favoriteRoutes.length - 1 && <Separator className="mt-4" />}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="text-primary"/>
                        Favorite Stations
                    </CardTitle>
                    <CardDescription>Your frequently used stations and hubs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {favoriteStations.map((station, index) => (
                           <li key={station.id}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">{station.name}</p>
                                        <p className="text-sm text-muted-foreground">Lines: {station.lines}</p>
                                    </div>
                                    <Button variant="outline" size="sm">View on Map</Button>
                                </div>
                                {index < favoriteStations.length - 1 && <Separator className="mt-4" />}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
