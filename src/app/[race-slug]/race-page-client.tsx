"use client";

import { useState, useEffect, useCallback } from "react";
import { RaceData } from "@/lib/types";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import NavPills from "@/components/NavPills";
import WeatherCard from "@/components/WeatherCard";
import WatchSpots from "@/components/WatchSpots";
import StreetClosures from "@/components/StreetClosures";
import PaceCalculator from "@/components/PaceCalculator";
import TrackRunner from "@/components/TrackRunner";
import RaceDuration from "@/components/RaceDuration";
import VideoFAQ from "@/components/VideoFAQ";
import FunFacts from "@/components/FunFacts";
import NotableRunners from "@/components/NotableRunners";
import InlineCTA from "@/components/InlineCTA";
import ShopSection from "@/components/ShopSection";
import AfterRace from "@/components/AfterRace";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import SMSPopup from "@/components/SMSPopup";
import FloatingCTA from "@/components/FloatingCTA";

export default function RacePageClient({ data }: { data: RaceData }) {
  const [smsOpen, setSmsOpen] = useState(false);
  const [smsDismissed, setSmsDismissed] = useState(false);

  const openSMS = useCallback(() => setSmsOpen(true), []);
  const closeSMS = useCallback(() => {
    setSmsOpen(false);
    setSmsDismissed(true);
  }, []);

  // Listen for auto-show event from SMSPopup timer
  useEffect(() => {
    const handler = () => openSMS();
    window.addEventListener("open-sms-popup", handler);
    return () => window.removeEventListener("open-sms-popup", handler);
  }, [openSMS]);

  return (
    <>
      <TopBar />
      <main className="max-w-[680px] mx-auto px-4 pb-24">
        <Hero
          raceName={data.raceName}
          raceDate={data.raceDate}
          startTime={data.startTime}
        />
        <NavPills />

        <section id="guide" className="scroll-mt-20">
          <WeatherCard weather={data.weather} />
        </section>

        <section id="watch-spots" className="scroll-mt-20">
          <WatchSpots spots={data.watchSpots} />
        </section>

        <StreetClosures closures={data.streetClosures} />
      </main>

      <section id="track" className="scroll-mt-20">
        <PaceCalculator
          watchSpots={data.watchSpots}
          startTime={data.startTime}
          courseDistance={parseFloat(data.courseDistance)}
        />
      </section>

      <div className="max-w-[680px] mx-auto px-4 pb-24">
        <TrackRunner
          appName={data.trackingAppName}
          appLink={data.trackingAppLink}
          onOpenSMS={openSMS}
        />

        <RaceDuration hasHalf={data.hasHalfMarathon} />

        <section id="signs-gifts" className="scroll-mt-20">
          <VideoFAQ items={data.videoFAQ} />
          <InlineCTA onOpenSMS={openSMS} />
          <ShopSection products={data.products} />
        </section>

        <section id="fun-facts" className="scroll-mt-20">
          <FunFacts facts={data.funFacts} />
          <NotableRunners runners={data.notableRunners} />
        </section>

        <section id="after-party" className="scroll-mt-20">
          <AfterRace spots={data.afterSpots} />
        </section>

        <Partners partners={data.partners} />
      </div>

      <Footer />
      <FloatingCTA onOpenSMS={openSMS} isHidden={smsOpen} />
      <SMSPopup
        isOpen={smsOpen}
        onClose={closeSMS}
        raceName={data.raceName}
        raceSlug={data.slug}
        smsDismissed={smsDismissed}
      />
    </>
  );
}
