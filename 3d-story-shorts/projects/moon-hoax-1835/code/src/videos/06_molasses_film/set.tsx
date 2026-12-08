// THE SET - what stands in the world, per frame.
// The yard and the street block both stand in one world (they are 100 m apart and never in the same frame):
// the kit's downtown block for the street beats, the tank yard for the rest, plus the story props for the
// damage, the science card, and the empty lot at the end.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
import {Yard} from './yard';
import {Courthouse, DiagramCard, EmptyLot, FireHouse, Flood, Rubble, StreetAftermath, Viaduct} from './props';
import {SHOT_REAL as R, END_REAL} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'molasses/voice.wav', bed: null};
export const useSetData = (): Mats => ({}) as Mats;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30;
  const split = ramp(t, R.split, R.wave);
  const crack = Math.max(ramp(t, R.split + 0.8, R.split + 3.2) * 0.5, ramp(t, R.warn, R.warn + 2.4));
  const gone = t >= R.out - 0.02;              // the tank has been taken away: the site is a fenced lot
  return (<>
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {/* ---- the yard ---- */}
    <Yard gone={gone} crack={crack} split={split} tod={tod} />
    {/* ---- the street pieces ---- */}
    <Flood f={f} t={Math.max(0, t - R.wave)} />
    <Rubble />
    <FireHouse />
    <Viaduct />
    <StreetAftermath />
    <Courthouse papers={t >= R.twist ? 2 : 1} />
    {gone && <EmptyLot pad />}
    {/* ---- the teaching card, only where it can be seen ---- */}
    {t >= R.science - 0.05 && t < R.warn + 0.4 && <DiagramCard />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void END_REAL;
