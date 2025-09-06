import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, History } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const passes = [
    {
        name: "Daily Commuter",
        price: "$2.99",
        period: "/ day",
        features: ["Unlimited Travelator rides", "Standard route planning", "Email support"],
        primary: false
    },
    {
        name: "Urban Explorer",
        price: "$19.99",
        period: "/ month",
        features: ["All Daily Commuter features", "Premium optimized routes", "Real-time crowd data", "Priority support"],
        primary: true
    },
    {
        name: "Annual Pass",
        price: "$199.99",
        period: "/ year",
        features: ["All Urban Explorer features", "2 months free", "Exclusive partner discounts"],
        primary: false
    }
];

const transactionHistory = [
    { id: "txn_1", date: "2023-10-26", plan: "Urban Explorer", amount: "$19.99", status: "Success" },
    { id: "txn_2", date: "2023-09-26", plan: "Urban Explorer", amount: "$19.99", status: "Success" },
    { id: "txn_3", date: "2023-08-26", plan: "Daily Commuter", amount: "$2.99", status: "Failed" },
];


export default function PassesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Travel Passes</h1>
                <p className="text-muted-foreground">Unlock premium features and enjoy unlimited travel.</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {passes.map(pass => (
                    <Card key={pass.name} className={`flex flex-col ${pass.primary ? 'border-primary' : ''}`}>
                        <CardHeader>
                            <CardTitle>{pass.name}</CardTitle>
                            <CardDescription>
                                <span className="text-3xl font-bold">{pass.price}</span>
                                <span className="text-muted-foreground">{pass.period}</span>
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="space-y-2">
                                {pass.features.map(feature => (
                                    <li key={feature} className="flex items-center gap-2 text-sm">
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant={pass.primary ? 'default' : 'outline'}>
                                {pass.primary ? "Get Started" : "Choose Plan"}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <History className="text-primary"/>
                        Transaction History
                    </CardTitle>
                    <CardDescription>A record of your payments and subscriptions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactionHistory.map(txn => (
                                <TableRow key={txn.id}>
                                    <TableCell>{txn.date}</TableCell>
                                    <TableCell>{txn.plan}</TableCell>
                                    <TableCell>{txn.amount}</TableCell>
                                    <TableCell>
                                        <Badge variant={txn.status === 'Success' ? 'default' : 'destructive'} className={`${txn.status === 'Success' ? 'bg-green-500' : ''}`}>{txn.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
