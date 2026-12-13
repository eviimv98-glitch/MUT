import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { Field } from '@/components/field';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import type { CountryID } from '@/features/journey/types/journey';
import { cityName, placeName } from '@/features/journey/utils/countries';
import type { PlaceHit } from '@/features/place/types/place';
import { bigCities } from '@/features/place/utils/big-cities';
import { lookUpPlace, resolvePlace, searchPlaces } from '@/features/place/utils/photon';
import { useT } from '@/lib/i18n/strings';

export interface PickedPlace {
  place: string;
  region: string;
  lat: number | null;
  lon: number | null;
  city: string;
  nearest: string;
}

interface PlaceSearchProps {
  country: CountryID;
  value: PickedPlace | null;
  onChange: (place: PickedPlace | null) => void;
}

type Status = 'idle' | 'searching' | 'done' | 'offline' | 'unreachable';

const pick = (country: CountryID, hit: PlaceHit): PickedPlace => {
  const { city, nearest } = resolvePlace(country, hit);
  return { place: hit.name, region: hit.region, lat: hit.lat, lon: hit.lon, city, nearest };
};

/** Town, city or island search inside one country, through Photon (OpenStreetMap). */
export function PlaceSearch({ country, value, onChange }: PlaceSearchProps) {
  const w = useT().world;
  const [text, setText] = useState('');
  const [hits, setHits] = useState<PlaceHit[]>([]);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    const q = text.trim();
    if (q.length < 2) {
      setHits([]);
      setStatus('idle');
      return;
    }
    const ctrl = new AbortController();
    let cancelled = false;
    const timer = setTimeout(() => {
      setStatus('searching');
      const giveUp = setTimeout(() => ctrl.abort(), 6000);
      searchPlaces(q, country, ctrl.signal)
        .then((found) => {
          if (cancelled) return;
          setHits(found);
          setStatus('done');
        })
        .catch(() => {
          if (cancelled) return;
          setHits([]);
          setStatus('offline');
        })
        .finally(() => clearTimeout(giveUp));
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [text, country]);

  const lookUp = () => {
    const q = text.trim();
    if (q.length < 2 || status !== 'offline') return;
    setStatus('searching');
    const ctrl = new AbortController();
    const giveUp = setTimeout(() => ctrl.abort(), 8000);
    lookUpPlace(q, country, ctrl.signal)
      .then((found) => {
        setHits(found);
        setStatus('done');
      })
      .catch(() => setStatus('unreachable'))
      .finally(() => clearTimeout(giveUp));
  };

  if (value) {
    return (
      <View className="gap-3">
        <View className="flex-row items-center gap-3 px-4 py-3.5 rounded-2xl border bg-sage border-sage-strong">
          <Ionicons name="location" size={20} color={Palette.teal} />
          <View className="flex-1 gap-0.5">
            <T weight="semibold" className="text-[15px]">
              {placeName(value)}
            </T>
            {value.region ? <T className="text-[13px] text-muted">{value.region}</T> : null}
            {value.nearest ? (
              <T weight="medium" className="text-[13px] text-accent">
                {w.placeNearest(cityName(value.nearest))}
              </T>
            ) : null}
          </View>
        </View>
        <PillButton label={w.placeChange} size="sm" tone="ghost" onPress={() => onChange(null)} />
      </View>
    );
  }

  const typed = text.trim();
  const chips = bigCities(country).slice(0, 6);

  return (
    <View className="gap-3">
      <Field value={text} onChangeText={setText} placeholder={w.placeSearch} autoCapitalize="words" autoCorrect={false} returnKeyType="search" onSubmitEditing={lookUp} />
      {status === 'searching' ? (
        <View className="flex-row items-center gap-2">
          <ActivityIndicator color={Palette.teal} />
          <T className="text-[13px] text-muted">{w.placeSearching}</T>
        </View>
      ) : null}
      {hits.map((h) => (
        <OptionRow key={`${h.name}|${h.region}|${h.lat}`} label={h.name} sub={h.region || undefined} selected={false} onPress={() => onChange(pick(country, h))} />
      ))}
      {status === 'done' && hits.length === 0 ? <T className="text-[13px] text-muted">{w.placeNone}</T> : null}
      {status === 'offline' ? <PillButton label={w.placeLookUp(typed)} icon="map-outline" size="sm" onPress={lookUp} /> : null}
      {status === 'unreachable' ? <T className="text-[13px] text-muted">{w.placeOffline}</T> : null}
      {typed.length >= 2 && status !== 'searching' ? (
        <PillButton label={w.placeUse(typed)} size="sm" tone="ghost" onPress={() => onChange(pick(country, { name: typed, region: '', lat: null, lon: null }))} />
      ) : null}
      {typed.length < 2 ? (
        <View className="flex-row flex-wrap gap-2">
          {chips.map((c) => (
            <PillButton key={c.name} label={cityName(c.name)} size="sm" tone="ghost" onPress={() => onChange(pick(country, { name: c.name, region: '', lat: c.lat, lon: c.lon }))} />
          ))}
        </View>
      ) : null}
    </View>
  );
}
