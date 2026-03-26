"use client";

import { useState, useMemo } from "react";
import { WatchSpot } from "@/lib/types";

function parseStartTime(startTime: string): number {
  const match = startTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 7 * 60;
  let hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function formatTime(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60) % 24;
  const m = Math.floor(totalMinutes % 60);
  const period = h >= 12 ? "PM" : "AM";
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${displayH}:${m.toString().padStart(2, "0")} ${period}`;
}

function formatDuration(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = Math.floor(totalMinutes % 60);
  const s = Math.floor((totalMinutes % 1) * 60);
  return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function formatPace(paceDecimal: number): string {
  const mins = Math.floor(paceDecimal);
  const secs = Math.round((paceDecimal - mins) * 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface PaceCalculatorProps {
  watchSpots: WatchSpot[];
  startTime: string;
  courseDistance: number;
}

export default function PaceCalculator({
  watchSpots,
  startTime,
  courseDistance,
}: PaceCalculatorProps) {
  const [pace, setPace] = useState(10);
  const startMinutes = parseStartTime(startTime);

  const finishTime = useMemo(() => pace * courseDistance, [pace, courseDistance]);

  const mileTimes = useMemo(() => {
    return watchSpots.map((spot) => {
      const passTime = startMinutes + pace * spot.mile;
      const arriveBy = passTime - spot.arriveBufferMinutes;
      return {
        ...spot,
        passTime: formatTime(passTime),
        arriveBy: formatTime(arriveBy),
      };
    });
  }, [watchSpots, pace, startMinutes]);

  return (
    <div className="bg-dark py-10 px-4 mb-0">
      <div className="max-w-[680px] mx-auto">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-light mb-2">
          Pace Calculator
        </p>
        <h2 className="text-2xl font-bold text-white mb-1">
          When will they pass each spot?
        </h2>
        <p className="text-sm text-gray-light mb-6">
          Adjust pace to estimate arrival times at each spectating spot.
        </p>

        <div className="mb-6">
          <label className="text-sm text-gray-light mb-2 block">
            Pace (min/mile)
          </label>
          <input
            type="range"
            min={6}
            max={15}
            step={0.25}
            value={pace}
            onChange={(e) => setPace(parseFloat(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer accent-purple bg-[#333]"
          />
          <div className="flex justify-between items-baseline mt-3">
            <p className="text-[40px] font-bold text-purple leading-none">
              {formatPace(pace)}
            </p>
            <p className="text-sm text-gray-light">min/mile</p>
          </div>
        </div>

        <div className="bg-[#222] p-5 mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-light mb-1">
            Estimated Finish Time
          </p>
          <p className="text-3xl font-bold text-white">
            {formatDuration(finishTime)}
          </p>
          <p className="text-sm text-gray-light mt-1">
            Finishing around {formatTime(startMinutes + finishTime)}
          </p>
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-light mb-3">
          Mile Markers
        </p>
        <div className="space-y-3">
          {mileTimes.map((spot) => (
            <div
              key={spot.mile}
              className="flex items-center justify-between bg-[#222] px-4 py-3"
            >
              <div>
                <p className="text-white font-medium text-sm">{spot.name}</p>
                <p className="text-[11px] uppercase tracking-[2px] text-gray-light">
                  Mile {spot.mile}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white">{spot.passTime}</p>
                <p className="text-xs text-purple">
                  Arrive by {spot.arriveBy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
