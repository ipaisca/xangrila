import React, { useState, useEffect } from 'react';
import { CAMPAIGN_END_DATE } from '../constants';
import { Clock } from 'lucide-react';

const CountdownTimer: React.FC = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date(CAMPAIGN_END_DATE) - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <span className="text-xl md:text-3xl font-bold font-mono text-white tracking-wider tabular-nums">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-slate-400">{label}</span>
    </div>
  );

  return (
    <div className="flex items-center space-x-4 md:space-x-8 bg-slate-800/40 border border-slate-700/50 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg">
      <div className="hidden md:flex items-center text-gold-500 mr-2">
        <Clock className="w-5 h-5 animate-pulse" />
      </div>
      <TimeUnit value={timeLeft.days} label="Dias" />
      <span className="text-slate-600 text-2xl -mt-4">:</span>
      <TimeUnit value={timeLeft.hours} label="Hrs" />
      <span className="text-slate-600 text-2xl -mt-4">:</span>
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <span className="text-slate-600 text-2xl -mt-4">:</span>
      <TimeUnit value={timeLeft.seconds} label="Seg" />
    </div>
  );
};

export default CountdownTimer;