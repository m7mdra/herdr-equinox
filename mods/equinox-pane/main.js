// Equinox pane header; props: { pane, terminal }. Shows the program, title, folder, git branch and agent status.
// Its colours come from the shown theme, light or dark.

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, home, theme } from "herdr";

function rgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// a moved toward b by k (0..1); alpha is ignored.
function mix(a, b, k) {
  const x = rgb(a), y = rgb(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join("");
}

function isDark(hex) {
  const [r, g, b] = rgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

// The header sits on the pane card (`surface`).
function palette(t) {
  const dark = isDark(t.surface);
  return {
    icon: mix(t.dim, t.surface, dark ? 0.4 : 0.28),
    hover: (dark ? "#ffffff" : "#000000") + (dark ? "0d" : "0a"),
    hoverText: t.foreground,
    tint: mix(t.foreground, t.surface, 0.08),
    title: t.foreground,
    idleTitle: t.muted,
    dir: t.dim,
    chip: mix(t.surface, t.foreground, dark ? 0.07 : 0.05),
    accent: t.accent,
    working: t.working,
    blocked: t.blocked,
    done: t.done,
  };
}

let C = null;

function folder(cwd) {
  if (!cwd) return "";
  const h = home();
  return cwd === h ? "~" : cwd.startsWith(h + "/") ? "~" + cwd.slice(h.length) : cwd;
}

export default class TerminalsPane extends View {
  me() {
    return panes().find((p) => p.pane === props()?.pane);
  }

  button(id, icon, command, args) {
    return div()
      .id(id)
      .p(4)
      .rounded(5)
      .text_color(C.icon)
      .cursor_pointer()
      .hover((s) => s.bg(C.hover).text_color(C.hoverText))
      .on_click((_e, cx) => {
        cx.stop_propagation();
        run(command, args);
      })
      .child(svg(`mods/pane/${icon}.svg`).size(15));
  }

  chip() {
    return h_flex().flex_none().h(22).px(7).gap(5).items_center().rounded(6).bg(C.chip).text_size(12);
  }

  render() {
    C = palette(theme());
    const p = this.me();
    if (!p) return div();
    const pane = p.pane;
    const g = p.program;
    const where = folder(p.cwd);
    // Shells often put the folder in their title already.
    const title = p.title || "shell";
    const dir = where && !title.includes(where) && !/^[~/]/.test(title) ? where : "";
    return h_flex()
      .id(`tm-head-${pane}`)
      .size_full()
      .pl(12)
      .pr(8)
      .gap(8)
      .items_center()
      .text_size(14)
      .on_click(() => run("pane.focus", { pane }))
      .when(Boolean(g?.icon), (el) =>
        el.child(g.tint ? svg(g.icon).size(16).flex_none().text_color(C.tint) : image(g.icon).w(15).h(15).flex_none()),
      )
      .child(div().flex_none().max_w(320).truncate().font_semibold().text_color(p.focused ? C.title : C.idleTitle).child(title))
      .child(div().flex_1().truncate().text_color(C.dir).child(dir))
      .when(Boolean(p.branch), (el) =>
        el.child(
          this.chip()
            .max_w(180)
            .text_color(C.dir)
            .child(svg("mods/workspace-chrome/git-branch.svg").size(12).flex_none())
            .child(div().truncate().child(p.branch)),
        ),
      )
      .when(p.status === "working", (el) =>
        el.child(svg("mods/workspace-chrome/spinner.svg").size(13).flex_none().text_color(C.working).spin(900)),
      )
      .when(p.status === "blocked", (el) =>
        el.child(this.chip().bg(C.blocked + "26").text_size(11).font_semibold().text_color(C.blocked).child("Needs you")),
      )
      .when(p.status === "done", (el) => el.child(div().flex_none().size(7).rounded_full().bg(C.done)))
      // Scrolled back into history: one click returns to the live screen.
      .when((p.scroll?.from_bottom ?? 0) > 0 && Boolean(p.terminal), (el) =>
        el.child(
          this.chip()
            .id(`th-b-${pane}`)
            .cursor_pointer()
            .text_color(C.accent)
            .hover((s) => s.bg(C.hover))
            .on_click((_e, cx) => {
              cx.stop_propagation();
              run("terminal.scroll", { terminal: p.terminal, to: "bottom" });
            })
            .child(svg("mods/workspace-chrome/chevron-down.svg").size(12))
            .child("Bottom"),
        ),
      )
      .child(this.button(`th-r-${pane}`, "split-right", "pane.split", { direction: "right", pane }))
      .child(this.button(`th-d-${pane}`, "split-down", "pane.split", { direction: "down", pane }))
      .child(this.button(`th-z-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane }))
      .child(this.button(`th-x-${pane}`, "close", "pane.close", { pane }));
  }
}
