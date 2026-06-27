'use client';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { toast } from '@/hooks/use-toast';

export interface NeshanReverseGeocodeResponse {
  status: string;
  formatted_address: string;
  route_name: string | null;
  route_type: string | null;
  neighbourhood: string;
  city: string | null;
  state: string | null;
  place: string | null;
  municipality_zone: string | null;
  in_traffic_zone: boolean | string;
  in_odd_even_zone: boolean | string;
  village: string | null;
  county: string | null;
  district: string | null;
}

type LeafletMapProps = {
  apiKey: string;
  onAddressReady?: (address: string) => void;
  onAddressObject?: (address: NeshanReverseGeocodeResponse, lat: number, lng: number) => void;
  initialLatitude?: number;
  initialLongitude?: number;
};

export default function LeafletMap({
  apiKey,
  // onAddressReady,
  onAddressObject,
  initialLatitude,
  initialLongitude,
}: LeafletMapProps) {
  const markerRef = useRef<L.Marker | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const isMapInitialized = useRef(false);

  // function buildFullAddress(data: NeshanReverseGeocodeResponse) {
  //     const parts = [data.formatted_address, data.place, data.route_name, data.neighbourhood];
  //     return parts.filter((part) => part && part.trim() !== '').join('، ');
  // }

  async function fetchAddress(
    lat: number,
    lng: number,
    onData: (data: NeshanReverseGeocodeResponse) => void,
  ) {
    try {
      const url = `https://api.neshan.org/v5/reverse?lat=${lat}&lng=${lng}`;
      const res = await fetch(url, {
        method: 'GET',
        headers: { 'Api-Key': apiKey },
      });
      if (!res.ok) {
        toast({
          title: 'خطا',
          description: 'موفق به دریافت آدرس نشدیم لطفا دستی وارد کنید',
          variant: 'destructive',
        });
        return;
      }
      const data: NeshanReverseGeocodeResponse = await res.json();
      if (data.status === 'OK') {
        onData(data);
      } else {
        toast({ title: 'خطا', description: 'آدرس یافت نشد', variant: 'destructive' });
        console.warn('آدرس یافت نشد');
      }
    } catch (error: unknown) {
      toast({ title: 'خطا', description: 'خطا در دریافت آدرس', variant: 'destructive' });
      console.error('خطا در fetch آدرس:', error);
    }
  }

  // Effect for initializing the map once

  useEffect(() => {
    if (isMapInitialized.current) return;

    const defaultLat = initialLatitude || 35.6892;
    const defaultLng = initialLongitude || 51.389;

    const map = L.map('map').setView([defaultLat, defaultLng], 13);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const customIcon = new L.Icon({
      iconUrl: '/gps.png',
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    });

    const initialMarker = L.marker([defaultLat, defaultLng], { icon: customIcon }).addTo(map);
    markerRef.current = initialMarker;

    // Fetch address for initial position
    fetchAddress(defaultLat, defaultLng, (data) => {
      if (onAddressObject) {
        onAddressObject(data, defaultLat, defaultLng);
      }
    });

    // Handle map clicks
    map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      }
      map.setView([lat, lng], map.getZoom(), { animate: true });

      fetchAddress(lat, lng, (data) => {
        if (onAddressObject) {
          onAddressObject(data, lat, lng);
        }
      });
    });

    isMapInitialized.current = true;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
      isMapInitialized.current = false;
    };
    // eslint-disable-next-line
  }, []); // Empty dependency array ensures this runs only once

  // Effect for handling updates from props
  useEffect(() => {
    if (
      initialLatitude !== undefined &&
      initialLongitude !== undefined &&
      markerRef.current &&
      mapRef.current
    ) {
      const newLatLng = L.latLng(initialLatitude, initialLongitude);
      markerRef.current.setLatLng(newLatLng);
      mapRef.current.setView(newLatLng, mapRef.current.getZoom());
    }
  }, [initialLatitude, initialLongitude]);

  return <div id="map" className="max-w-full min-h-80 rounded-2xl" />;
}
