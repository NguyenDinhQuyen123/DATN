'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { SignalREvents, DriverLocationUpdatedPayload } from '@/src/shared/types/signalr.types';
import { MapPin, Navigation, Radio } from 'lucide-react';

const MapContainer = dynamic(
  () => import('react-leaflet').then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((m) => m.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((m) => m.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((m) => m.Popup),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then((m) => m.Polyline),
  { ssr: false }
);

type DriverPosition = [number, number];

const formatTime = (d: Date): string =>
  d.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

type Props = {
  shipmentId: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  receiverLat?: number;
  receiverLng?: number;
  receiverAddress?: string;
  initialDriverLat?: number;
  initialDriverLng?: number;
  hasActiveStatus: boolean;
};

export default function DriverTrackingMap({
  shipmentId,
  driverId,
  driverName,
  receiverLat,
  receiverLng,
  receiverAddress,
  initialDriverLat,
  initialDriverLng,
  hasActiveStatus,
}: Props) {
  const [driverPos, setDriverPos] = useState<DriverPosition | null>(
    initialDriverLat != null && initialDriverLng != null
      ? [initialDriverLat, initialDriverLng]
      : null
  );
  const [lastUpdated, setLastUpdated] = useState<Date | null>(
    initialDriverLat != null ? new Date() : null
  );
  const [isLive, setIsLive] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Subscribe to SignalR DriverLocationUpdated events + join shipment group
  useEffect(() => {
    if (!driverId) return;

    import('@/src/shared/providers/signalr-hub-manager').then(async ({ hubManager }) => {
      const shipmentGroup = `shipment:${shipmentId}`;
      await hubManager.joinGroup(shipmentGroup);

      const unsubscribe = hubManager.onDispatch((envelope) => {
        if (envelope.eventType !== SignalREvents.DriverLocationUpdated) return;
        const data = envelope.data as DriverLocationUpdatedPayload;

        // Only update if this is the relevant driver
        if (data.driverId !== driverId) return;

        setDriverPos([data.latitude, data.longitude]);
        setLastUpdated(new Date(data.updatedAt));
        setIsLive(true);
      });

      return () => {
        unsubscribe();
        hubManager.leaveGroup(shipmentGroup);
      };
    });
  }, [driverId, shipmentId]);

  if (!hasActiveStatus || receiverLat == null || receiverLng == null) {
    return null;
  }

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
        <div className="flex items-center gap-2 bg-blue-50 px-4 py-3 border-b border-blue-100">
          <Navigation className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-800">Theo dõi tài xế</span>
        </div>
        <div className="h-72 bg-gray-100 flex items-center justify-center">
          <span className="text-sm text-gray-400">Đang tải bản đồ...</span>
        </div>
      </div>
    );
  }

  const center: DriverPosition = driverPos ?? [receiverLat, receiverLng];;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between bg-blue-50 px-4 py-3 border-b border-blue-100">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-800">
            {driverName ? `Theo dõi tài xế: ${driverName}` : 'Theo dõi tài xế'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-blue-600">
              Cập nhật: {formatTime(lastUpdated)}
            </span>
          )}
          {isLive && (
            <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
              <Radio className="w-3 h-3" />
              LIVE
            </span>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="relative h-80">
        <MapContainer
          center={center}
          zoom={14}
          scrollWheelZoom
          className="h-full w-full z-0"
          style={{ minHeight: '320px' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Destination marker */}
          <Marker position={[receiverLat, receiverLng]}>
            <Popup>
              <div className="text-sm">
                <strong>Điểm đến</strong>
                <br />
                {receiverAddress ?? 'Không có địa chỉ'}
              </div>
            </Popup>
          </Marker>

          {/* Driver marker */}
          {driverPos && (
            <Marker position={driverPos}>
              <Popup>
                <div className="text-sm">
                  <strong>Tài xế đang di chuyển</strong>
                  {lastUpdated && (
                    <>
                      <br />
                      <span className="text-xs text-gray-500">
                        {formatTime(lastUpdated)}
                      </span>
                    </>
                  )}
                </div>
              </Popup>
            </Marker>
          )}

          {/* Route line from driver to destination */}
          {driverPos && (
            <Polyline
              positions={[driverPos, [receiverLat, receiverLng]]}
              pathOptions={{
                color: '#2563eb',
                weight: 4,
                opacity: 0.7,
                dashArray: '10, 8',
              }}
            />
          )}
        </MapContainer>

        {/* LIVE badge overlay */}
        {isLive && (
          <div className="absolute top-3 right-3 z-[1000] flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-md">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
        )}

        {/* No driver location yet overlay */}
        {!driverPos && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center bg-white/70">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500 font-medium">
                Chưa có vị trí tài xế
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Vị trí sẽ cập nhật khi tài xế bắt đầu di chuyển
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span>
          Giao đến: {receiverAddress ?? 'Không có địa chỉ'}
        </span>
        <span className="text-gray-400">
          {driverPos
            ? `${driverPos[0].toFixed(5)}, ${driverPos[1].toFixed(5)}`
            : 'Chưa xác định'}
        </span>
      </div>
    </div>
  );
}
