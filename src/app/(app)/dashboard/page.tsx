import { MapView } from '@/components/dashboard/map-view';
import { RoutePlanner } from '@/components/dashboard/route-planner';
import { TravelatorStatus } from '@/components/dashboard/travelator-status';

export default function DashboardPage() {
  return (
    <div className="grid h-full w-full grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <RoutePlanner />
        <MapView />
      </div>
      <div className="lg:col-span-1">
        <TravelatorStatus />
      </div>
    </div>
  );
}
