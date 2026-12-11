// Bộ icon UI lấy từ canvas "Bella Imposter – Bộ icon & nhân vật".
// Nét theo màu chữ hiện tại (currentColor), mảng tô cam/vàng như mascot.
type P = { size?: number; className?: string; strokeWidth?: number };
const make = (inner: string, name: string) => {
  const Icon = ({ size = 24, className, strokeWidth = 2 }: P) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`bella-icon ${className || ""}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
  Icon.displayName = name;
  return Icon;
};
export const Home = make(
  '<path fill="#FFC93C" d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  "Home",
);
export const BookOpen = make(
  '<path fill="#FF8A1F" d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h8M8 11h6"/>',
  "BookOpen",
);
export const History = make(
  '<circle fill="#FFC93C" cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "History",
);
export const SettingsIcon = make(
  '<path fill="#FF8A1F" d="M12 2l2 3 3.5-.8.8 3.5 3 2-3 2-.8 3.5-3.5-.8-2 3-2-3-3.5.8-.8-3.5-3-2 3-2 .8-3.5L10 5z"/><circle fill="#fff" cx="12" cy="12" r="3"/>',
  "SettingsIcon",
);
export const ArrowLeft = make(
  '<circle fill="#FFC2B6" cx="12" cy="12" r="9"/><path d="M16 12H8M11.5 8.5L8 12l3.5 3.5"/>',
  "ArrowLeft",
);
export const CircleHelp = make(
  '<circle fill="#FFC93C" cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
  "CircleHelp",
);
export const Users = make(
  '<circle fill="#FF8A1F" cx="9" cy="8" r="3.5"/><path fill="#FF8A1F" d="M3 20a6 6 0 0 1 12 0z"/><circle fill="#FFC93C" cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5 5"/>',
  "Users",
);
export const UserPlus = make(
  '<circle fill="#FFC93C" cx="9" cy="8" r="3.5"/><path fill="#FFC93C" d="M3 20a6 6 0 0 1 12 0z"/><path d="M19 8v6M16 11h6"/>',
  "UserPlus",
);
export const Shuffle = make(
  '<path stroke="#FF8A1F" stroke-width="3" d="M3 7h4l10 10h4"/><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  "Shuffle",
);
export const Play = make(
  '<circle fill="#FF8A1F" cx="12" cy="12" r="9"/><path fill="#fff" d="M10 8.5v7l6-3.5z"/>',
  "Play",
);
export const Eye = make(
  '<path fill="#fff" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle fill="#FF8A1F" cx="12" cy="12" r="3.5"/>',
  "Eye",
);
export const Shield = make(
  '<path fill="#FFC93C" d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  "Shield",
);
export const Flag = make(
  '<path fill="#E8452F" d="M5 4h13l-2.5 4.5L18 13H5z"/><path d="M5 21V3"/>',
  "Flag",
);
export const WifiOff = make(
  '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle fill="currentColor" cx="12" cy="19.5" r="1.3"/><path stroke="#E8452F" stroke-width="2.6" d="M4 4l16 16"/>',
  "WifiOff",
);
export const Timer = make(
  '<circle fill="#FFC93C" cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M10 2h4"/>',
  "Timer",
);
export const Pause = make(
  '<circle fill="#FFE08A" cx="12" cy="12" r="9"/><path d="M10 8.5v7M14 8.5v7"/>',
  "Pause",
);
export const CardReveal = make(
  '<rect fill="#FFC93C" x="5" y="7" width="14" height="14" rx="2.5"/><path d="M12 15V3M8.5 6.5L12 3l3.5 3.5"/>',
  "CardReveal",
);
export const RoleHidden = make(
  '<path fill="currentColor" d="M3 9c3-2 6-2 9 0 3-2 6-2 9 0 0 5-3 8-6 8-1.5 0-2-1-3-1s-1.5 1-3 1c-3 0-6-3-6-8z"/><circle fill="#FF8A1F" stroke="none" cx="8" cy="11.5" r="1.4"/><circle fill="#FF8A1F" stroke="none" cx="16" cy="11.5" r="1.4"/>',
  "RoleHidden",
);
export const Trophy = make(
  '<path fill="#FFC93C" d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3M12 14v4M8 21h8"/>',
  "Trophy",
);
export const Replay = make(
  '<circle fill="#FF8A1F" stroke="none" cx="12" cy="12" r="5"/><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>',
  "Replay",
);
export const Vote = make(
  '<path fill="#fff" d="M7 14V3h10v11"/><path fill="#FF8A1F" d="M3 13h18v8H3z"/><path d="M9.5 8l1.8 1.8L14.5 6.5M7 17h10"/>',
  "Vote",
);
export const Describe = make(
  '<path fill="#FFC93C" d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  "Describe",
);
export const Discuss = make(
  '<path fill="#FFC93C" d="M9 10h12v8l-3-2H9z"/><path fill="#FF8A1F" d="M3 4h12v8H7l-4 3z"/>',
  "Discuss",
);
export const SoundOn = make(
  '<path fill="#FF8A1F" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  "SoundOn",
);
export const SoundOff = make(
  '<path fill="#FFE08A" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  "SoundOff",
);
export const Update = make(
  '<rect fill="#FFC93C" x="4" y="16" width="16" height="4" rx="1"/><path d="M12 3v10M7.5 8.5L12 13l4.5-4.5"/>',
  "Update",
);
export const Topic = make(
  '<path fill="#FFC93C" d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle fill="#fff" cx="8" cy="8" r="1.6"/>',
  "Topic",
);
export const Difficulty = make(
  '<path fill="#FFC93C" d="M3 18a9 9 0 0 1 18 0z"/><path d="M12 18l4-6"/><circle fill="currentColor" cx="12" cy="18" r="1.5"/>',
  "Difficulty",
);
export const GroupSave = make(
  '<path fill="#FF8A1F" d="M6 3h12v18l-6-4-6 4z"/><path d="M9.5 8.5h5"/>',
  "GroupSave",
);
export const Star = make(
  '<path fill="#FFC93C" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  "Star",
);
export const Share = make(
  '<path d="M8.6 10.6l6.8-3.2M8.6 13.4l6.8 3.2"/><circle fill="#FF8A1F" cx="6" cy="12" r="3"/><circle fill="#FFC93C" cx="18" cy="6" r="3"/><circle fill="#FFC93C" cx="18" cy="18" r="3"/>',
  "Share",
);
export const TimeAdd = make(
  '<circle fill="#FF8A1F" cx="12" cy="13" r="8"/><path stroke="#fff" stroke-width="2.4" d="M12 9.5v7M8.5 13h7"/><path d="M10 2h4"/>',
  "TimeAdd",
);
export const PlayerRemove = make(
  '<circle fill="#FFC2B6" cx="9" cy="8" r="3.5"/><path fill="#FFC2B6" d="M3 20a6 6 0 0 1 12 0z"/><path d="M16.5 8.5l5 5M21.5 8.5l-5 5"/>',
  "PlayerRemove",
);
