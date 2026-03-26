import { WeatherData } from "@/lib/types";
import { Cloud, Sun, CloudRain, CloudSun } from "lucide-react";

const weatherIcons: Record<string, React.ReactNode> = {
  sunny: <Sun className="w-10 h-10 text-purple" />,
  cloudy: <Cloud className="w-10 h-10 text-gray" />,
  "partly-cloudy": <CloudSun className="w-10 h-10 text-purple" />,
  rainy: <CloudRain className="w-10 h-10 text-gray" />,
};

export default function WeatherCard({ weather }: { weather: WeatherData }) {
  return (
    <div className="bg-cream-card border border-gray-border rounded-sm p-6 mb-6">
      <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-light mb-4">
        Race Day Weather
      </p>
      <div className="flex items-start gap-4 mb-4">
        <div className="mt-1">
          {weatherIcons[weather.icon] || weatherIcons["partly-cloudy"]}
        </div>
        <div>
          <p className="text-[40px] font-bold text-dark leading-none">
            {weather.temp}°
          </p>
          <p className="text-sm text-gray capitalize mt-1">
            {weather.icon.replace("-", " ")}
          </p>
        </div>
        <div className="ml-auto text-right text-sm text-gray space-y-1">
          <p>
            H: {weather.high}° · L: {weather.low}°
          </p>
          <p>Wind: {weather.wind}</p>
          <p>Rain: {weather.rainPct}%</p>
        </div>
      </div>
      <div className="border-t border-gray-border pt-4">
        <p className="text-sm font-bold text-dark mb-1">What to wear</p>
        <p className="text-sm text-gray leading-relaxed">
          {weather.whatToWear}
        </p>
      </div>
    </div>
  );
}
