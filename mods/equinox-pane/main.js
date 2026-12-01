// Equinox pane header; props: { pane, terminal }. Follows the light or dark appearance.

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, home, settings } from "herdr";

const DARK = {
  icon: "#5d6168",
  hover: "#ffffff0d",
  hoverText: "#d6d8db",
  tint: "#d6d8db",
  title: "#e8e9eb",
  idleTitle: "#a9adb3",
  dir: "#8b8f95",
};

const LIGHT = {
  icon: "#8e939a",
  hover: "#0000000a",
  hoverText: "#2b2e33",
  tint: "#3a3d42",
  title: "#1b1d21",
  idleTitle: "#50555c",
  dir: "#6f747c",
};

let C = DARK;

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

  render() {
    C = settings().dark ? DARK : LIGHT;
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
      .child(this.button(`th-r-${pane}`, "split-right", "pane.split", { direction: "right", pane }))
      .child(this.button(`th-d-${pane}`, "split-down", "pane.split", { direction: "down", pane }))
      .child(this.button(`th-z-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane }))
      .child(this.button(`th-x-${pane}`, "close", "pane.close", { pane }));
  }
}
