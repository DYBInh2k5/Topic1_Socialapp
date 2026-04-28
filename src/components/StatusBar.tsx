import { Signal, Wifi, BatteryFull } from 'lucide-react';

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 h-11 bg-surface-primary flex-shrink-0">
      <span className="text-[15px] font-semibold text-fg-primary">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} className="text-fg-primary" />
        <Wifi size={16} className="text-fg-primary" />
        <BatteryFull size={16} className="text-fg-primary" />
      </div>
    </div>
  );
}
