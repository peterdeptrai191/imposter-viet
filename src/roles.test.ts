import { describe, it, expect } from "vitest";
import {
  assignRoles,
  createGame,
  transition,
  secret,
  validTargets,
  validateRoles,
  roleOf,
  winner,
  type Action,
} from "./engine";
import { defaults, type Game, type Pair, type RoleCounts } from "./types";
import { loadStore, saveStore, fresh } from "./storage";
const pair: Pair = {
  id: "t",
  a: "Cà phê",
  b: "Trà sữa",
  topic: "Đồ uống",
  difficulty: "easy",
  source: "builtin",
  aliasesA: [],
};
const names = Array.from({ length: 9 }, (_, i) => `Bạn ${i + 1}`);
const step = (g: Game, type: Action["type"], extra: Partial<Action> = {}) =>
  transition(g, { type, rev: g.rev, ...extra });
const roles = (r: Partial<RoleCounts>): RoleCounts => ({
  leader: 0,
  mrwhite: 0,
  jester: 0,
  seer: 0,
  seerDark: 0,
  ...r,
});
function start(r: Partial<RoleCounts>, imposters = 1, lastGuess = true) {
  let g = createGame(
    names,
    { ...defaults, imposters, lastGuess, mode: "extended", roles: roles(r) },
    pair,
    {},
  );
  while (g.stage === "reveal") g = step(g, "seen");
  return g;
}
function voteOut(g: Game, id: string) {
  while (g.stage === "describe") g = step(g, "next");
  g = step(g, "vote");
  while (g.stage === "vote") {
    const who = g.order[g.cursor];
    g = step(g, "ballot", {
      target: who === id ? validTargets(g, who)[0].id : id,
    });
  }
  return step(g, "resolve");
}
const find = (g: Game, r: string) => g.players.find((p) => roleOf(p) === r)!;

describe("Vai đặc biệt", () => {
  it("phân đúng số lượng mỗi vai, nhiều lần ngẫu nhiên", () => {
    for (let k = 0; k < 200; k++) {
      const ps = assignRoles(
        names,
        2,
        {},
        true,
        Math.random,
        roles({ leader: 1, mrwhite: 1, jester: 1, seer: 2 }),
      );
      const c = (r: string) => ps.filter((p) => p.role === r).length;
      expect([
        c("imposter"),
        c("leader"),
        c("mrwhite"),
        c("jester"),
        c("seer"),
      ]).toEqual([2, 1, 1, 1, 2]);
      expect(ps.filter((p) => p.imposter)).toHaveLength(3);
      const leader = ps.find((p) => p.role === "leader")!;
      expect(leader.knows!.sort()).toEqual(
        ps
          .filter((p) => p.role === "imposter")
          .map((p) => p.id)
          .sort(),
      );
      ps.filter((p) => p.role === "seer").forEach((s) =>
        expect(ps.find((p) => p.id === s.knows![0])!.role).toBe("civilian"),
      );
    }
  });
  it("Tiên tri Bóng Tối thuộc phe imposter, biết 1 imposter khác; Tiên tri Ánh Sáng biết 1 dân thường", () => {
    for (let k = 0; k < 200; k++) {
      const ps = assignRoles(
        names,
        1,
        {},
        true,
        Math.random,
        roles({ leader: 1, seer: 1, seerDark: 1 }),
      );
      const dark = ps.find((p) => p.role === "seerDark")!;
      const light = ps.find((p) => p.role === "seer")!;
      expect(dark.imposter).toBe(true);
      expect(light.imposter).toBe(false);
      expect(ps.filter((p) => p.imposter)).toHaveLength(3);
      const mate = ps.find((p) => p.id === dark.knows![0])!;
      expect(mate.imposter && mate.id !== dark.id).toBe(true);
      expect(ps.find((p) => p.id === light.knows![0])!.role).toBe("civilian");
      expect(dark.knows).toHaveLength(1);
      expect(light.knows).toHaveLength(1);
    }
  });
  it("Tiên tri Bóng Tối nhận từ của imposter, Ánh Sáng nhận từ của dân", () => {
    const g = start({ seer: 1, seerDark: 1 });
    expect(secret(g, find(g, "seerDark").id)).toBe(
      secret(g, find(g, "imposter").id),
    );
    expect(secret(g, find(g, "seer").id)).toBe(
      secret(g, find(g, "civilian").id),
    );
  });
  it("Tiên tri Bóng Tối tính vào giới hạn kẻ địch", () => {
    expect(validateRoles(5, 2, roles({ seerDark: 1 }))).not.toBe("");
    expect(validateRoles(7, 2, roles({ seerDark: 1 }))).toBe("");
  });
  it("loại hết imposter thường nhưng Tiên tri Bóng Tối còn sống thì chưa kết thúc", () => {
    let g = start({ seerDark: 1 });
    g = voteOut(g, find(g, "imposter").id);
    expect(g.stage).toBe("eliminated");
    g = step(g, "continue");
    g = voteOut(g, find(g, "seerDark").id);
    expect(g.winner).toBe("civilian");
  });
  it("chặn cấu hình vượt giới hạn", () => {
    expect(validateRoles(9, 4, roles({ mrwhite: 1 }))).not.toBe("");
    expect(validateRoles(9, 3, roles({ leader: 1, mrwhite: 1 }))).not.toBe("");
    expect(validateRoles(9, 2, roles({ leader: 1 }))).toBe("");
    expect(validateRoles(4, 1, roles({ jester: 1, seer: 2 }))).not.toBe("");
    expect(() => assignRoles(names, 5)).toThrow();
  });
  it("chế độ truyền thống bỏ qua vai đặc biệt", () => {
    const g = createGame(
      names,
      { ...defaults, mode: "classic", roles: roles({ mrwhite: 2, jester: 1 }) },
      pair,
      {},
    );
    expect(
      g.players.every((p) => ["civilian", "imposter"].includes(p.role!)),
    ).toBe(true);
  });
  it("Mr. White không có từ, Chú Hề và Thầy bói nhận từ dân, Thủ lĩnh nhận từ imposter", () => {
    const g = start({ mrwhite: 1, jester: 1, seer: 1, leader: 1 });
    const civ = secret(g, find(g, "civilian").id);
    expect(secret(g, find(g, "mrwhite").id)).toBe("");
    expect(secret(g, find(g, "jester").id)).toBe(civ);
    expect(secret(g, find(g, "seer").id)).toBe(civ);
    expect(secret(g, find(g, "leader").id)).toBe(
      secret(g, find(g, "imposter").id),
    );
  });
  it("Chú Hề bị loại thì thắng ngay", () => {
    let g = start({ jester: 1 });
    g = voteOut(g, find(g, "jester").id);
    expect(g.stage).toBe("ended");
    expect(g.winner).toBe("jester");
  });
  it("Mr. White bị loại không được đoán, ván tiếp tục rồi dân thắng khi hết kẻ địch", () => {
    let g = start({ mrwhite: 1 });
    g = voteOut(g, find(g, "mrwhite").id);
    expect(g.stage).toBe("eliminated");
    g = step(g, "continue");
    g = voteOut(g, find(g, "imposter").id);
    expect(g.winner).toBe("civilian");
  });
  it("Mr. White là kẻ địch cuối cùng bị loại thì dân thắng ngay", () => {
    let g = start({ mrwhite: 1 });
    g = voteOut(g, find(g, "imposter").id);
    expect(g.stage).toBe("eliminated");
    g = step(g, "continue");
    g = voteOut(g, find(g, "mrwhite").id);
    expect(g.winner).toBe("civilian");
  });
  it("loại hết imposter nhưng Mr. White còn sống thì chưa kết thúc", () => {
    let g = start({ mrwhite: 1 }, 1, false);
    g = voteOut(g, find(g, "imposter").id);
    expect(g.stage).toBe("eliminated");
  });
  it("Mr. White còn sống sau vòng bầu thứ 3 thì thắng", () => {
    let g = start({ mrwhite: 1 }, 2);
    const civs = g.players.filter((p) => roleOf(p) === "civilian");
    g = voteOut(g, civs[0].id);
    expect(g.stage).toBe("eliminated");
    g = step(g, "continue");
    g = voteOut(g, civs[1].id);
    expect(g.stage).toBe("eliminated");
    g = step(g, "continue");
    expect(g.round).toBe(3);
    g = voteOut(g, civs[2].id);
    expect(g.winner).toBe("mrwhite");
  });
  it("phe imposter thắng ở vòng 3 thì ưu tiên imposter", () => {
    let g = createGame(
      names.slice(0, 7),
      {
        ...defaults,
        imposters: 2,
        mode: "extended",
        roles: roles({ mrwhite: 1 }),
      },
      pair,
      {},
    );
    while (g.stage === "reveal") g = step(g, "seen");
    const civs = g.players.filter((p) => roleOf(p) === "civilian");
    for (let i = 0; i < 2; i++) {
      g = voteOut(g, civs[i].id);
      g = step(g, "continue");
    }
    g = voteOut(g, civs[2].id);
    expect(g.winner).toBe("imposter");
  });
  it("Mr. White sống sót tới khi còn 2 người thì thắng", () => {
    const ps = [
      {
        id: "a",
        name: "A",
        imposter: false,
        alive: true,
        role: "mrwhite" as const,
      },
      {
        id: "b",
        name: "B",
        imposter: false,
        alive: true,
        role: "civilian" as const,
      },
      {
        id: "c",
        name: "C",
        imposter: false,
        alive: false,
        role: "civilian" as const,
      },
    ];
    expect(winner(ps)).toBe("mrwhite");
  });
  it("bản lưu có ván chế độ mở rộng được khôi phục", () => {
    const s = fresh();
    s.settings = {
      ...s.settings,
      mode: "extended",
      roles: roles({ jester: 1 }),
    };
    s.game = start({ jester: 1, leader: 1 }, 1);
    saveStore(s);
    const back = loadStore();
    expect(back.settings.mode).toBe("extended");
    expect(back.game?.players.some((p) => p.role === "leader")).toBe(true);
  });
});
describe("Giấu vai khi bị loại", () => {
  it("mặc định tắt, bản lưu cũ chưa có tùy chọn vẫn mở được", () => {
    expect(defaults.hideRoles).toBe(false);
    const s = fresh();
    const old = { ...s.settings } as Partial<typeof s.settings>;
    delete old.hideRoles;
    localStorage.setItem(
      "imposter-viet-v1",
      JSON.stringify({ ...s, settings: old }),
    );
    expect(loadStore().settings.hideRoles).toBe(false);
  });
  it("tùy chọn được chép vào ván lúc bắt đầu", () => {
    const g = createGame(names, { ...defaults, hideRoles: true }, pair, {});
    expect(g.settings.hideRoles).toBe(true);
  });
});
