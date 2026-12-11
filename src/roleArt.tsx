// Nhân vật vai lấy từ canvas "Bella Imposter – Bộ icon & nhân vật" (phong cách mascot BELLA TEAM).
// Chuỗi SVG tĩnh do mình viết, không chứa dữ liệu người dùng.
import { useId } from "react";
import type { DisplayRole } from "./roles";

const ART: Record<DisplayRole, string> = {
  civilian:
    '<path class="ch" fill="#FF8A1F" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#FFC93C" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><ellipse class="ch" cx="49" cy="70" rx="7" ry="8" fill="#fff" stroke-width="2.5"/><ellipse class="ch" cx="71" cy="70" rx="7" ry="8" fill="#fff" stroke-width="2.5"/><circle cx="50" cy="72" r="3.2" fill="#1B2340"/><circle cx="70" cy="72" r="3.2" fill="#1B2340"/><path class="ch" fill="none" stroke-width="2.5" d="M42 58q7-5 13 0M65 58q7-5 13 0"/><path class="ch" fill="#fff" stroke-width="2.5" d="M48 84q12 11 24 0z"/>',
  imposter:
    '<path class="ch" fill="#E8452F" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#FF8A1F" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><path class="ch" fill="#1B2340" stroke-width="2.5" d="M34 64c8-5 18-5 26 0 8-5 18-5 26 0 0 9-6 15-13 15-6 0-8-4-13-4s-7 4-13 4c-7 0-13-6-13-15z"/><ellipse cx="48" cy="69" rx="5" ry="3.5" fill="#fff"/><ellipse cx="72" cy="69" rx="5" ry="3.5" fill="#fff"/><circle cx="50" cy="69" r="2" fill="#E8452F"/><circle cx="70" cy="69" r="2" fill="#E8452F"/><path class="ch" fill="none" stroke-width="3" d="M49 90q8 5 20-3"/>',
  leader:
    '<path class="ch" fill="#FF8A1F" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#FFC93C" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><path class="ch" fill="#FFD43B" stroke-width="3" d="M42 50l3-18 9 9 6-14 6 14 9-9 3 18z"/><circle cx="60" cy="44" r="2.5" fill="#E8452F"/><ellipse class="ch" cx="49" cy="70" rx="7" ry="7" fill="#fff" stroke-width="2.5"/><ellipse class="ch" cx="71" cy="70" rx="7" ry="7" fill="#fff" stroke-width="2.5"/><circle cx="51" cy="71" r="3" fill="#1B2340"/><circle cx="69" cy="71" r="3" fill="#1B2340"/><path class="ch" fill="none" stroke-width="3" d="M41 60l14 5M79 60l-14 5"/><path class="ch" fill="#fff" stroke-width="2.5" d="M46 83q14 13 28 0z"/><path class="ch" fill="none" stroke-width="2" d="M54 84v5M60 84v6M66 84v5"/>',
  mrwhite:
    '<path class="ch" fill="#F4F2FF" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#fff" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><ellipse class="ch" cx="49" cy="70" rx="7" ry="9" fill="#fff" stroke-width="2.5"/><ellipse class="ch" cx="71" cy="70" rx="7" ry="9" fill="#fff" stroke-width="2.5"/><path class="ch" fill="none" stroke-width="2.5" d="M50 88q3-3 6 0t6 0t6 0"/><path class="ch" fill="none" stroke-width="3" d="M85 26a6 6 0 1 1 7 6c-2 1-3 2-3 5"/><circle cx="89" cy="43" r="2" fill="#1B2340"/>',
  jester:
    '<path class="ch" fill="#8BD34A" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#D8F27A" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><path class="ch" fill="#9B5DE5" stroke-width="3" d="M36 54C30 38 22 32 10 34c12 2 18 10 20 24zM84 54c6-16 14-22 26-20-12 2-18 10-20 24z"/><circle class="ch" cx="10" cy="34" r="4" fill="#FFC93C" stroke-width="2.5"/><circle class="ch" cx="110" cy="34" r="4" fill="#FFC93C" stroke-width="2.5"/><path class="ch" fill="none" stroke-width="3" d="M43 70q6-6 12 0M65 70q6-6 12 0"/><path class="ch" fill="#1B2340" stroke-width="2.5" d="M45 80q15 20 30 0z"/><path fill="#E8452F" d="M53 89q7 5 14 0q-7-4-14 0z"/>',
  seer: '<path class="ch" fill="none" stroke="#FFB020" stroke-width="4" d="M14 46l-9-5M106 46l9-5M11 74H2M109 74h9M24 102l-7 6M96 102l7 6"/><path class="ch" fill="#FFC93C" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#FFF3B0" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><circle class="ch" cx="60" cy="54" r="5" fill="#FF8A1F" stroke-width="2.5"/><path class="ch" fill="none" stroke-width="3" d="M42 72q7 6 14 0M64 72q7 6 14 0"/><path class="ch" fill="none" stroke-width="3" d="M52 86q8 6 16 0"/>',
  seerDark:
    '<path class="ch" fill="#FFD43B" stroke-width="3" d="M98 8a14 14 0 1 0 12 22 11 11 0 0 1-12-22z"/><path class="ch" fill="#6C4BD8" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#A99CFF" d="M60 40c3 10 12 15 15 26 4 14-3 30-15 30S41 82 45 68c3-12 12-16 15-28z"/><circle class="ch" cx="60" cy="54" r="5" fill="#1B2340" stroke-width="2.5"/><circle cx="60" cy="54" r="2" fill="#FFD43B"/><ellipse class="ch" cx="49" cy="71" rx="7" ry="6" fill="#fff" stroke-width="2.5"/><ellipse class="ch" cx="71" cy="71" rx="7" ry="6" fill="#fff" stroke-width="2.5"/><circle cx="51" cy="72" r="3" fill="#6C4BD8"/><circle cx="69" cy="72" r="3" fill="#6C4BD8"/><path class="ch" fill="none" stroke-width="3" d="M41 62l14 4M79 62l-14 4M50 88q10 4 20-4"/>',
  prophet:
    '<defs><clipPath id="half"><rect x="0" y="0" width="60" height="120"/></clipPath></defs><path class="ch" fill="#6C4BD8" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path fill="#FFC93C" clip-path="url(#half)" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><path class="ch" fill="none" d="M60 6c4 14 16 20 22 32 3-6 4-12 3-18 12 12 19 30 17 48-2 22-18 40-42 40S18 92 18 70c0-14 6-24 14-32 0 8 3 13 8 16-2-18 6-36 20-48z"/><ellipse class="ch" cx="60" cy="70" rx="16" ry="13" fill="#fff" stroke-width="3"/><circle cx="60" cy="71" r="6.5" fill="#1B2340"/><circle cx="62.5" cy="68.5" r="2" fill="#fff"/><path class="ch" fill="none" stroke-width="3" d="M52 94h16"/>',
};

export function RoleArt({
  role,
  size = 32,
}: {
  role: DisplayRole;
  size?: number;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      className="role-art"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: ART[role]
          .replace(/url\(#half\)/g, `url(#h${id})`)
          .replace(/id="half"/g, `id="h${id}"`),
      }}
    />
  );
}
