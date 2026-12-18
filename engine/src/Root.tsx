import React from 'react';
import { Composition, Still, type CalculateMetadataFunction } from 'remotion';
import { FORMATS, type FormatId } from './engine/formats';
import { computeTimeline } from './engine/scene/timeline';
import { FPS } from './engine/timing';
import { Campaign, campaignSchema } from './covers/Campaign';
import { Cover, coverSchema } from './covers/Cover';
import { ElitePoster, elitePosterSchema } from './covers/ElitePoster';
import { EventPoster, eventPosterSchema } from './covers/EventPoster';
import { LightEventPoster, lightEventPosterSchema } from './covers/LightEventPoster';
import { Highlight, highlightSchema } from './covers/Highlight';
import { PhotoPromo, photoPromoSchema } from './covers/PhotoPromo';
import { SloganPoster, sloganPosterSchema } from './covers/SloganPoster';
import { Film } from './film/Film';
import { filmSchema, type FilmSpec } from './film/schema';
import disiplin from './films/disiplin.json';
import engellilerGunu from './films/engelliler-gunu.json';
import engellilerGunu30 from './films/engelliler-gunu-30.json';
import engellilerGunuVideo from './films/engelliler-gunu-video.json';
import havuz from './films/havuz.json';
import kampanyaFilmJson from './films/kampanya-arkadasini-getir.json';
import kampanya30Json from './films/kampanya-30.json';
import karaNedenJson from './films/kara-neden.json';
import karaAntrenman from './films/kara-antrenman.json';
import { composeFilm } from './story/compose';

/** Duration always follows the film spec, so editing scenes in the Studio re-times the composition. */
const fromSpec: CalculateMetadataFunction<FilmSpec> = ({ props }) => {
  const parsed = filmSchema.parse(props);
  return { durationInFrames: computeTimeline(parsed, FPS).totalFrames, props: parsed };
};

const disiplinFilm = filmSchema.parse(disiplin);
/** Uses photos from public/private/ (git-ignored: people's photos never go to the public repo). */
const karaAntrenmanFilm = filmSchema.parse(karaAntrenman);
const havuzFilm = filmSchema.parse(havuz);
const kampanyaFilm = filmSchema.parse(kampanyaFilmJson);
/** 30 s voiced campaign Reels; footage in public/private/, contact passed at render time. */
const kampanya30Film = filmSchema.parse(kampanya30Json);
const karaNedenFilm = filmSchema.parse(karaNedenJson);
const engellilerGunuFilm = filmSchema.parse(engellilerGunu);
/** Club footage from public/private/ (git-ignored). */
const engellilerGunuVideoFilm = filmSchema.parse(engellilerGunuVideo);
const engellilerGunu30Film = filmSchema.parse(engellilerGunu30);

/** Same story, written by the composer from a brief in "minimal" mode. */
const composed = composeFilm({
  title: 'Disiplin — minimal kurgu',
  mode: 'minimal',
  duration: 15,
  fps: FPS,
  logo: 'brand/logo.png',
  copy: {
    hook: { kicker: '05:47 · havuz boş', title: 'Kimse\nizlemiyor.' },
    resolution: { lines: ['Disiplin,', 'yetenekten', 'önce gelir.'], emphasis: 2 },
    ending: { wordmark: 'Non Stop · Spor Kulübü', tagline: 'Her gün. Durmadan.' },
  },
});

/** "Arkadaşını Getir" campaign copy: only confirmed facts (no end date / contacts yet). */
const kampanya = {
  badge: 'Yeni kampanya',
  headline: 'Arkadaşını getir,\nikiniz de kazanın',
  value: '%15',
  subline: 'indirim',
  date: '10 Aralık – 1 Şubat',
  terms: [
    'Arkadaşın kayıt olunca hem sen hem o üyelikte %15 indirim kazanırsınız.',
    'Arkadaşın daha önce kulübümüze üye olmamış olmalı.',
    'Diğer kampanyalarla birleştirilmez. Detaylar resepsiyonda.',
  ],
  logo: 'brand/logo.png',
  wordmark: 'Non Stop · Spor Kulübü',
  tagline: 'Birlikte. Durmadan.',
};

const variants: { id: string; format: FormatId }[] = [
  { id: 'DisiplinYetenek', format: 'vertical' },
  { id: 'DisiplinYetenek-16x9', format: 'landscape' },
  { id: 'DisiplinYetenek-1x1', format: 'square' },
];

export const Root: React.FC = () => (
  <>
    {variants.map(({ id, format }) => (
      <Composition
        key={id}
        id={id}
        component={Film}
        schema={filmSchema}
        defaultProps={disiplinFilm}
        calculateMetadata={fromSpec}
        durationInFrames={computeTimeline(disiplinFilm, FPS).totalFrames}
        fps={FPS}
        width={FORMATS[format].width}
        height={FORMATS[format].height}
      />
    ))}
    <Composition
      id="KaraAntrenman"
      component={Film}
      schema={filmSchema}
      defaultProps={karaAntrenmanFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(karaAntrenmanFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Composition
      id="Havuz"
      component={Film}
      schema={filmSchema}
      defaultProps={havuzFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(havuzFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Composition
      id="EngellilerGunu"
      component={Film}
      schema={filmSchema}
      defaultProps={engellilerGunuFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(engellilerGunuFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Composition
      id="EngellilerGunuVideo"
      component={Film}
      schema={filmSchema}
      defaultProps={engellilerGunuVideoFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(engellilerGunuVideoFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Composition
      id="EngellilerGunu30"
      component={Film}
      schema={filmSchema}
      defaultProps={engellilerGunu30Film}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(engellilerGunu30Film, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    {(['vertical', 'portrait45'] as const).map((f) => (
      <Still
        key={f}
        id={f === 'vertical' ? 'Kapak-3Aralik-9x16' : 'Kapak-3Aralik-4x5'}
        component={Cover}
        schema={coverSchema}
        width={1080}
        height={f === 'vertical' ? 1920 : 1350}
        defaultProps={{
          image: 'private/aralik3/kapak_8.05.jpg',
          focus: (f === 'vertical' ? [0.5, 0.42] : [0.5, 0.64]) as [number, number],
          date: '3 Aralık',
          kicker: 'Dünya Engelliler Günü',
          title: 'Su, kimseyi\nayırmaz.',
          accent: 'signal' as const,
          logo: 'brand/logo.png',
          wordmark: 'Non Stop · Spor Kulübü',
          gridSafe: false,
          tone: 'dark' as const,
        }}
      />
    ))}
    <Still
      id="Kapak-Kampanya-9x16"
      component={Cover}
      schema={coverSchema}
      width={1080}
      height={1920}
      defaultProps={{
        image: 'private/kampanya/kapak_9.0.jpg',
        focus: [0.5, 0.5] as [number, number],
        kicker: 'Adana · Yeni kampanya',
        date: '%15',
        title: 'Arkadaşını getir,\nikiniz de kazanın!',
        accent: 'signal' as const,
        logo: 'brand/logo.png',
        wordmark: 'Non Stop · Spor Kulübü',
        gridSafe: true,
        footnote: '10 Aralık – 1 Şubat',
        tone: 'dark' as const,
      }}
    />
    {(
      [
        ['Kampanya-Gonderi-4x5', 1080, 1350],
        ['Kampanya-Hikaye-9x16', 1080, 1920],
        ['Kampanya-Afis-A3', 3508, 4961],
      ] as const
    ).map(([id, width, height]) => (
      <Still key={id} id={id} component={Campaign} schema={campaignSchema} width={width} height={height} defaultProps={kampanya} />
    ))}
    <Composition
      id="Kampanya-Reels"
      component={Film}
      schema={filmSchema}
      defaultProps={kampanyaFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(kampanyaFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    {(
      [
        ['Slogan-Mutluyuz-4x5', 1350, [0.42, 0.62]],
        ['Slogan-Mutluyuz-9x16', 1920, [0.42, 0.6]],
      ] as const
    ).map(([id, height, focus]) => (
      <Still
        key={id}
        id={id}
        component={SloganPoster}
        schema={sloganPosterSchema}
        width={1080}
        height={height}
        defaultProps={{
          image: 'private/slogan/havuz_cocuklar.jpg',
          focus: [focus[0], focus[1]] as [number, number],
          line1: 'Mutluyuz çünkü',
          line2: "Non Stop'luyuz",
          logo: 'brand/logo.png',
        }}
      />
    ))}
    {(
      [
        ['Promo-Mutluyuz-4x5', 1350, [0.45, 0.55]],
        ['Promo-Mutluyuz-9x16', 1920, [0.42, 0.5]],
      ] as const
    ).map(([id, height, focus]) => (
      <Still
        key={id}
        id={id}
        component={PhotoPromo}
        schema={photoPromoSchema}
        width={1080}
        height={height}
        defaultProps={{
          image: 'private/slogan/havuz_cocuklar.jpg',
          focus: [focus[0], focus[1]] as [number, number],
          line1: 'Mutluyuz çünkü',
          line2: "Non Stop'luyuz",
          heart: true,
          ctaLabel: 'Detaylı bilgi ve kayıt için;',
          logo: 'brand/logo.png',
          photoHeight: 1,
          headlinePosition: 'top' as const,
          topShade: 0,
        }}
      />
    ))}
    <Still
      id="Promo-Gulusler-4x5"
      component={PhotoPromo}
      schema={photoPromoSchema}
      width={1080}
      height={1350}
      defaultProps={{
        image: 'private/slogan/havuz_selfie.jpg',
        focus: [0.53, 0.5] as [number, number],
        line1: 'Her kulaçta',
        line2: 'kocaman gülüşler',
        heart: true,
        ctaLabel: 'Detaylı bilgi ve kayıt için;',
        logo: 'brand/logo.png',
        photoHeight: 0.8,
        headlinePosition: 'bottom' as const,
        headlineSize: 88,
        topShade: 0,
      }}
    />
    <Composition
      id="Kampanya-Reels-30"
      component={Film}
      schema={filmSchema}
      defaultProps={kampanya30Film}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(kampanya30Film, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Still id="OneCikan-Kara" component={Highlight} schema={highlightSchema} width={1080} height={1920} defaultProps={{ icon: 'kara' as const }} />
    <Still
      id="Etkinlik-Bogazici-4x5"
      component={EventPoster}
      schema={eventPosterSchema}
      width={1080}
      height={1350}
      defaultProps={{
        image: 'private/slogan/bogaz_madalya.jpg',
        size: [1206, 526] as [number, number],
        kicker: 'Boğaziçi Kıtalararası Yüzme Yarışı',
        headline: '2027 elemelerine\nbizimle hazırlanın!',
        value: ['800', 'M'] as [string, string],
        valueLabel: 'Eleme yüzüşüne\nhazırlık programı',
        tagline: "Asya'dan Avrupa'ya,\nilk kulaç burada.",
        ctaLabel: 'Detaylı bilgi ve kayıt için;',
        logo: 'brand/logo.png',
      }}
    />
    <Still
      id="Etkinlik-Bogazici-Elit-4x5"
      component={ElitePoster}
      schema={elitePosterSchema}
      width={1080}
      height={1350}
      defaultProps={{
        image: 'private/slogan/bogaz_madalya.jpg',
        size: [1206, 526] as [number, number],
        eyebrow: 'Boğaziçi Kıtalararası Yüzme Yarışı · 2027',
        year: '',
        headline: 'Elemelere\nbizimle hazırlanın.',
        value: '800',
        unit: 'Metre',
        valueLabel: 'Eleme yüzüşü hazırlık programı',
        signature: 'Non Stop Spor Kulübü · Adana',
        logo: 'brand/logo.png',
      }}
    />
    <Still
      id="Etkinlik-Bogazici-Acik-4x5"
      component={LightEventPoster}
      schema={lightEventPosterSchema}
      width={1080}
      height={1350}
      defaultProps={{"image": "private/slogan/bogaz_bayrak.jpg", "focus": [0.5, 0.62] as [number, number], "eyebrow": "Boğaziçi Kıtalararası Yüzme Yarışı", "headline1": "2027 elemelerine", "headline2": "bizimle hazırlanın!", "routeLeft": "AVRUPA", "routeRight": "ASYA", "routeLabel": "İki kıta · tek yarış", "value": "800 M", "valueLabel": "Eleme\nyüzüşü", "ctaLabel": "Bilgi ve kayıt"}}
    />
    <Composition
      id="Kara-Neden-Reels"
      component={Film}
      schema={filmSchema}
      defaultProps={karaNedenFilm}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(karaNedenFilm, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
    <Still
      id="Kapak-Kara-Neden-9x16"
      component={Cover}
      schema={coverSchema}
      width={1080}
      height={1920}
      defaultProps={{
        image: 'private/kara2/kapakb_11.9.jpg',
        focus: [0.5, 0.5] as [number, number],
        kicker: 'Non Stop · kara antrenmanı',
        title: 'Suda hız,\nkarada başlar.',
        accent: 'signal' as const,
        logo: 'brand/logo.png',
        wordmark: 'Non Stop · Spor Kulübü',
        gridSafe: true,
        footnote: '5 drill · 5 kazanım',
        tone: 'light' as const,
      }}
    />
    <Composition
      id="Composer-Minimal"
      component={Film}
      schema={filmSchema}
      defaultProps={composed}
      calculateMetadata={fromSpec}
      durationInFrames={computeTimeline(composed, FPS).totalFrames}
      fps={FPS}
      width={FORMATS.vertical.width}
      height={FORMATS.vertical.height}
    />
  </>
);
