// THE SET - which of the four dressed locations is on screen, per frame, plus the story props.
// Only the active location is mounted: the four sets are far apart in one world and never share a frame.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import {shotAt} from '../../engine/core/clock';
import {PressRoom, Street1835, Observatory, LunarSurface} from '../../engine/kits/oldprint/kit';
import {mastheadTex, signTex} from '../../engine/kits/oldprint/mats';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'moonhoax/voice.wav', bed: null};
export const useSetData = (): Mats => ({}) as Mats;

const PRESS = ['paper', 'source', 'why', 'satire', 'expose'];
const STREET = ['hook', 'boom', 'reaction'];
const OBS = ['claim'];
const MOON = ['creatures', 'batmen', 'twist'];

const Masthead: React.FC = () => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: mastheadTex()}), []);
  return (<group position={[-1.9, 1.42, -1.52]} rotation={[0, 0.04, 0]}>
    <mesh material={m}><planeGeometry args={[1.24, 0.78]} /></mesh>
    {/* a second sheet behind it, and the stone's edge in front: the insert has depth */}
    <mesh position={[0.06, -0.02, -0.012]} rotation={[0, -0.02, 0.02]} material={new THREE.MeshBasicMaterial({map: mastheadTex(), color: '#e6dcc2'})}>
      <planeGeometry args={[1.24, 0.78]} />
    </mesh>
  </group>);
};

const RivalSheet: React.FC = () => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: signTex(['THE HERALD', 'A HOAX'], {bg: '#e8dcc0', fg: '#241c14', w: 512, h: 680})}), []);
  return (<group position={[-1.55, 1.0, 1.0]} rotation={[-0.12, 0.16, 0.06]}>
    <mesh material={m}><planeGeometry args={[0.56, 0.72]} /></mesh>
  </group>);
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, tod}) => {
  const name = shotAt(f).name;
  return (<>
    {PRESS.includes(name) && <>
      <PressRoom f={f} />
      {name === 'source' && <Masthead />}
      {name === 'expose' && <RivalSheet />}
    </>}
    {STREET.includes(name) && <Street1835 x={40} tod={tod} />}
    {OBS.includes(name) && <Observatory x={80} f={f} />}
    {MOON.includes(name) && <LunarSurface x={120} f={f} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
