import clsx from "clsx";
import type { OutreachChannel } from "@/lib/strategies";

const channelLabels: Record<OutreachChannel, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn"
};

interface ChannelToggleProps {
  channel: OutreachChannel;
  active: boolean;
  onToggle: (channel: OutreachChannel) => void;
}

export function ChannelToggle({ channel, active, onToggle }: ChannelToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(channel)}
      className={clsx(
        "rounded-full border px-4 py-2 text-sm transition",
        active
          ? "border-primary bg-primary/20 text-white shadow-lg shadow-primary/20"
          : "border-white/20 text-white/70 hover:border-primary/60 hover:text-white"
      )}
    >
      {channelLabels[channel]}
    </button>
  );
}
