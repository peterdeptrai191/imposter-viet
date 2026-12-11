import {
  Crown,
  Eye,
  Ghost,
  Laugh,
  Minus,
  Moon,
  Plus,
  Sun,
  User,
  VenetianMask,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Role, RoleCounts, Settings } from "./types";
import {
  activeRoles,
  maxImposters,
  noRoles,
  plainCivilians,
  roleMax,
  validateRoles,
} from "./engine";

export type RoleInfo = {
  name: string;
  icon: LucideIcon;
  color: string;
  team: string;
  short: string;
  power: string;
  win: string;
};

/** "prophet" là nhãn chung hiện trên thẻ cho cả 2 loại tiên tri, để người chơi không biết mình thuộc phe nào. */
export type DisplayRole = Role | "prophet";
/** Vai hiển thị trên thẻ xem từ của chính người chơi. */
export const cardRole = (r: Role): DisplayRole =>
  r === "seer" || r === "seerDark" ? "prophet" : r;

export const ROLE_INFO: Record<DisplayRole, RoleInfo> = {
  civilian: {
    name: "Dân thường",
    icon: User,
    color: "#8bcded",
    team: "Phe dân",
    short: "Nhận từ A, tìm ra kẻ nói khác.",
    power: "Nhận từ của số đông. Không biết ai cùng phe với mình.",
    win: "Thắng khi tất cả imposter (kể cả Thủ lĩnh) và Mr. White bị loại.",
  },
  imposter: {
    name: "Imposter",
    icon: VenetianMask,
    color: "#ff8a8a",
    team: "Phe imposter",
    short: "Nhận từ B gần giống, giấu mình.",
    power:
      "Nhận một từ gần giống nhưng khác từ của dân. Không được báo mình là imposter.",
    win: "Thắng khi số imposter còn sống bằng hoặc nhiều hơn số người còn lại.",
  },
  leader: {
    name: "Thủ lĩnh",
    icon: Crown,
    color: "#ffd36b",
    team: "Phe imposter",
    short: "Imposter biết đồng đội.",
    power:
      "Là imposter, nhận từ B và được biết tên các imposter khác lúc xem từ. Các imposter khác không biết ai là Thủ lĩnh.",
    win: "Thắng cùng phe imposter.",
  },
  mrwhite: {
    name: "Mr. White",
    icon: Ghost,
    color: "#e9e4ff",
    team: "Một mình",
    short: "Không có từ, phải bịa theo người khác.",
    power:
      "Không nhận được từ nào. Nghe người khác mô tả để đoán và giả vờ như mình biết.",
    win: "Thắng một mình nếu còn sống sau 3 vòng bầu (hoặc khi bàn chỉ còn 2 người). Bị loại là thua.",
  },
  jester: {
    name: "Chú Hề",
    icon: Laugh,
    color: "#cbeda1",
    team: "Một mình",
    short: "Muốn bị bầu loại.",
    power:
      "Nhận từ của dân và biết mình là Chú Hề. Cố tình tỏ ra đáng ngờ để cả bàn bầu mình.",
    win: "Thắng một mình ngay khi bị bầu loại. Ván kết thúc, tất cả người khác thua.",
  },
  seer: {
    name: "Tiên tri Ánh Sáng",
    icon: Sun,
    color: "#ffe9a8",
    team: "Phe dân",
    short: "Phe dân, biết 1 đồng đội.",
    power:
      'Nhận từ của dân. Lúc xem từ, thẻ chỉ ghi "Tiên tri" và tên 1 người là đồng đội (1 dân thường). Người này không biết mình là Tiên tri Ánh Sáng hay Bóng Tối.',
    win: "Thắng cùng phe dân.",
  },
  seerDark: {
    name: "Tiên tri Bóng Tối",
    icon: Moon,
    color: "#a99cff",
    team: "Phe imposter",
    short: "Phe imposter, biết 1 đồng đội.",
    power:
      'Nhận từ của imposter. Lúc xem từ, thẻ chỉ ghi "Tiên tri" và tên 1 người là đồng đội (1 imposter khác). Người này không biết mình là Tiên tri Ánh Sáng hay Bóng Tối.',
    win: "Thắng cùng phe imposter.",
  },
  prophet: {
    name: "Tiên tri",
    icon: Eye,
    color: "#c9a7ff",
    team: "Chưa rõ phe",
    short: "Biết 1 đồng đội.",
    power: "Biết tên 1 người cùng phe nhưng không biết mình thuộc phe nào.",
    win: "Thắng cùng phe của mình.",
  },
};

export const SPECIAL: (keyof RoleCounts)[] = [
  "leader",
  "mrwhite",
  "jester",
  "seer",
  "seerDark",
];

export function RoleIcon({
  role,
  size = 18,
}: {
  role: DisplayRole;
  size?: number;
}) {
  const { icon: Icon, color, name } = ROLE_INFO[role];
  return (
    <span
      className="role-icon"
      style={{ background: color, width: size + 14, height: size + 14 }}
      aria-label={name}
      title={name}
    >
      <Icon size={size} />
    </span>
  );
}

export function RoleBadge({ role }: { role: DisplayRole }) {
  return (
    <span className="role-badge">
      <RoleIcon role={role} size={14} /> {ROLE_INFO[role].name}
    </span>
  );
}

/** Các vai có mặt trong ván theo thiết lập, kèm số lượng. */
export function rolesInSettings(n: number, s: Settings) {
  const r = activeRoles(s);
  const list: [Role, number][] = [
    ["civilian", plainCivilians(n, s.imposters, r)],
    ["imposter", s.imposters],
    ...SPECIAL.map((k) => [k, r[k]] as [Role, number]),
  ];
  return list.filter(([, c]) => c > 0);
}

export function RoleHelp({
  roles,
  onClose,
}: {
  roles: [Role, number][];
  onClose: () => void;
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal role-help"
        role="dialog"
        aria-modal="true"
        aria-labelledby="role-help-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="role-help-head">
          <h2 id="role-help-title">Các vai trong ván này</h2>
          <button className="icon-btn" aria-label="Đóng" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="role-help-list">
          {roles.map(([role, count]) => {
            const info = ROLE_INFO[role];
            return (
              <div className="role-help-item" key={role}>
                <RoleIcon role={role} size={22} />
                <div>
                  <strong>
                    {info.name} <small>× {count}</small>
                  </strong>
                  <span className="role-team">{info.team}</span>
                  <p>{info.power}</p>
                  <p>
                    <b>Thắng khi:</b> {info.win}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <button className="btn primary full" onClick={onClose}>
          Đã hiểu
        </button>
      </div>
    </div>
  );
}

export function ModeSetup({
  settings: s,
  count,
  onChange,
}: {
  settings: Settings;
  count: number;
  onChange: (s: Settings) => void;
}) {
  const r = activeRoles({ ...s, mode: "extended" });
  const extended = s.mode === "extended";
  const valid = (imposters: number, roles: RoleCounts) =>
    !validateRoles(count, imposters, roles);
  const setMode = (mode: Settings["mode"]) => {
    if (mode === "classic")
      return onChange({
        ...s,
        mode,
        imposters: Math.min(s.imposters, maxImposters(count)),
      });
    // Khi chuyển sang mở rộng, bỏ bớt vai nếu vượt giới hạn số người
    const roles = { ...r };
    for (const k of [...SPECIAL].reverse())
      while (roles[k] > 0 && !valid(s.imposters, roles)) roles[k]--;
    onChange({ ...s, mode, roles });
  };
  const stepImposters = (d: number) => {
    const v = s.imposters + d;
    if (v >= 1 && valid(v, extended ? r : { ...noRoles }))
      onChange({ ...s, imposters: v });
  };
  const stepRole = (k: keyof RoleCounts, d: number) => {
    const roles = { ...r, [k]: r[k] + d };
    if (roles[k] >= 0 && roles[k] <= roleMax[k] && valid(s.imposters, roles))
      onChange({ ...s, roles });
  };
  const active = activeRoles(s);
  const civ = plainCivilians(count, s.imposters, active);
  const err = validateRoles(count, s.imposters, active);
  const row = (
    role: Role,
    value: number,
    dec: () => void,
    inc: () => void,
    canDec: boolean,
    canInc: boolean,
  ) => (
    <div className="role-row" key={role}>
      <RoleIcon role={role} size={20} />
      <div className="role-row-text">
        <strong>{ROLE_INFO[role].name}</strong>
        <small>{ROLE_INFO[role].short}</small>
      </div>
      <div className="stepper">
        <button
          aria-label={`Giảm ${ROLE_INFO[role].name}`}
          disabled={!canDec}
          onClick={dec}
        >
          <Minus size={16} />
        </button>
        <span>{value}</span>
        <button
          aria-label={`Tăng ${ROLE_INFO[role].name}`}
          disabled={!canInc}
          onClick={inc}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
  const zero = { ...noRoles };
  const impRoles = extended ? r : zero;
  return (
    <>
      <div className="mode-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={!extended}
          className={!extended ? "selected" : ""}
          onClick={() => setMode("classic")}
        >
          Truyền thống
          <small>Chỉ dân và imposter</small>
        </button>
        <button
          role="tab"
          aria-selected={extended}
          className={extended ? "selected" : ""}
          onClick={() => setMode("extended")}
        >
          Mở rộng
          <small>Thêm vai đặc biệt</small>
        </button>
      </div>
      <div className="role-list">
        {row(
          "civilian",
          Math.max(0, civ),
          () => {},
          () => {},
          false,
          false,
        )}
        {row(
          "imposter",
          s.imposters,
          () => stepImposters(-1),
          () => stepImposters(1),
          s.imposters > 1,
          valid(s.imposters + 1, impRoles),
        )}
        {extended &&
          SPECIAL.map((k) =>
            row(
              k,
              r[k],
              () => stepRole(k, -1),
              () => stepRole(k, 1),
              r[k] > 0,
              r[k] < roleMax[k] && valid(s.imposters, { ...r, [k]: r[k] + 1 }),
            ),
          )}
      </div>
      <p className="tiny role-note">
        Số dân thường tự tính theo số người. Tổng imposter, Thủ lĩnh và Mr.
        White tối đa {maxImposters(count)} với {count} người.
      </p>
      {extended && active.seer > 0 !== active.seerDark > 0 && (
        <p className="callout">
          Ván chỉ có một loại tiên tri nên người nhận vai sẽ đoán ra phe của
          mình. Nên bật cả Tiên tri Ánh Sáng lẫn Tiên tri Bóng Tối.
        </p>
      )}
      {err && <p className="callout">{err}</p>}
    </>
  );
}
