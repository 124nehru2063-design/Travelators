import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export function MapView() {
    return (
        <Card className="h-[400px] lg:h-full w-full overflow-hidden">
            <CardContent className="p-0 h-full">
                <Image
                    src="https://picsum.photos/1200/800"
                    width={1200}
                    height={800}
                    alt="Map of the city"
                    className="h-full w-full object-cover"
                    data-ai-hint="city map"
                />
            </CardContent>
        </Card>
    );
}
