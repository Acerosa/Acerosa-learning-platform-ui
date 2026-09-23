import { jsxs as d, jsx as c, Fragment as ot } from "react/jsx-runtime";
import { useId as Le, useState as x, useEffect as ye, Fragment as it, createContext as Ve, useContext as Ge, useMemo as pe, useRef as be, useCallback as Ae } from "react";
import { isUnsafeAuthoredHtml as dt, resolveActivityVersion as ut } from "@learning-platform/core";
import { isWeekAvailable as pt } from "@learning-platform/core/curriculum-runtime";
const mt = ["exam", "assignment", "project"], ht = [
  "session",
  "independent-study",
  "homework",
  "revision",
  "retrieval"
], Oe = {
  session: "Session",
  "independent-study": "Independent study",
  homework: "Homework",
  revision: "Revision",
  retrieval: "Retrieval"
}, Kr = ["not-started", "in-progress", "completed"], Ur = ["available", "planned", "progress", "completed"], ft = {
  showTitle: !0,
  showLearningOutcomes: !0,
  showAssignmentContext: !0,
  showExamContext: !0,
  showProjectContext: !0,
  showIndependentStudy: !0,
  showProgress: !0
};
function yt(e = {}) {
  return { ...ft, ...e };
}
function gt(e, t) {
  return t ? t === "assignment" ? e.showAssignmentContext !== !1 : t === "exam" ? e.showExamContext !== !1 : t === "project" ? e.showProjectContext !== !1 : !0 : !1;
}
function vt(e) {
  return e === "independent-study" || e === "homework";
}
function bt(e) {
  return ht.includes(e);
}
const Ct = {
  available: "available",
  active: "available",
  planned: "planned",
  archived: "planned",
  "coming-soon": "planned",
  "not-started": "planned",
  "in-progress": "progress",
  progress: "progress",
  completed: "completed"
}, Nt = {
  available: "Available",
  active: "Available",
  planned: "Planned",
  archived: "Archived",
  "coming-soon": "Planned",
  "not-started": "Not started",
  "in-progress": "In progress",
  progress: "In progress",
  completed: "Completed"
};
function kt(e) {
  return Ct[e || ""] || "planned";
}
function ze(e, t = "") {
  return Nt[e || ""] || t || String(e || "Planned");
}
function _t(e, t = "Open activity") {
  return e === "completed" ? "Review activity" : e === "in-progress" ? "Resume activity" : e === "not-started" ? "Start activity" : t;
}
function Te({
  status: e = "planned",
  label: t,
  marker: r = !0
}) {
  const s = kt(e);
  return /* @__PURE__ */ d("span", { className: `lp-status-badge lp-status-badge--${s}`, role: "status", children: [
    r ? /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "● " }) : null,
    t || ze(e)
  ] });
}
function St({
  title: e = "Untitled activity",
  description: t = "",
  activityType: r = "Activity",
  duration: s = "",
  status: n = "Not started",
  state: a,
  href: o,
  actionLabel: l,
  badge: i = !1,
  badgeStatus: h,
  headingLevel: u = 2,
  muted: f = !1
}) {
  const g = u === 3 ? "h3" : "h2", m = [r, s].filter(Boolean), C = a ? ze(a, n) : n;
  return /* @__PURE__ */ d("article", { className: f ? "lp-card lp-activity-card lp-card--muted is-coming-soon" : "lp-card lp-activity-card", "data-state": a || void 0, children: [
    i ? /* @__PURE__ */ c(
      Te,
      {
        status: h || a || "planned",
        label: typeof n == "string" && n !== "Not started" ? n : void 0
      }
    ) : null,
    m.length ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: m.join(" · ") }) : null,
    /* @__PURE__ */ c(g, { children: e }),
    t ? /* @__PURE__ */ c("p", { children: t }) : null,
    /* @__PURE__ */ c("p", { className: "lp-card__meta", children: `Status: ${C}` }),
    o ? /* @__PURE__ */ c("div", { className: "lp-card__actions", children: /* @__PURE__ */ c("a", { className: "lp-button", href: o, children: l || _t(a) }) }) : null
  ] });
}
function wt(e, t) {
  return e.href ? e.href : e.path != null && t ? t(e.path) : e.path || void 0;
}
function At({ items: e = [], resolveHref: t }) {
  return e.length ? /* @__PURE__ */ c("nav", { className: "lp-breadcrumbs", "aria-label": "Breadcrumb", children: /* @__PURE__ */ c("ol", { className: "lp-breadcrumbs__list", children: e.map((r, s) => {
    const n = s === e.length - 1, a = wt(r, t);
    return /* @__PURE__ */ c("li", { children: n || !a ? /* @__PURE__ */ c("span", { "aria-current": "page", children: r.label }) : /* @__PURE__ */ c("a", { href: a, children: r.label }) }, `${r.label}-${s}`);
  }) }) }) : /* @__PURE__ */ c("nav", { className: "lp-breadcrumbs", "aria-label": "Breadcrumb", hidden: !0 });
}
const It = ["info", "success", "warning", "error"];
function Tt({ tone: e = "info", title: t, message: r }) {
  const s = It.includes(e) ? e : "info";
  return /* @__PURE__ */ d(
    "aside",
    {
      className: `lp-callout lp-callout--${s}`,
      role: s === "error" ? "alert" : void 0,
      children: [
        t ? /* @__PURE__ */ c("strong", { children: t }) : null,
        r ? /* @__PURE__ */ c("p", { children: r }) : null
      ]
    }
  );
}
function Et({
  contextType: e = "assignment",
  heading: t = "Context",
  items: r = [],
  description: s = "",
  action: n
}) {
  const a = mt.includes(e) ? e : "assignment", o = `lp-context-${a}`;
  return /* @__PURE__ */ d(
    "section",
    {
      className: `lp-context-panel lp-panel lp-context-panel--${a}`,
      "aria-labelledby": o,
      "data-context-type": a,
      children: [
        /* @__PURE__ */ c("h2", { id: o, children: t }),
        r.length ? /* @__PURE__ */ c("dl", { className: "lp-meta-list", children: r.map((l) => /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ c("dt", { children: l.label }),
          /* @__PURE__ */ c("dd", { children: l.value })
        ] }, `${l.label}:${l.value}`)) }) : null,
        s ? /* @__PURE__ */ c("p", { children: s }) : null,
        n != null && n.label && (n != null && n.href) ? /* @__PURE__ */ c("p", { children: /* @__PURE__ */ c("a", { className: "lp-text-link", href: n.href, children: n.label }) }) : null
      ]
    }
  );
}
function We({
  heading: e = "Nothing to show yet",
  message: t = "Check again later.",
  action: r
}) {
  return /* @__PURE__ */ d("section", { className: "lp-empty-state", children: [
    /* @__PURE__ */ c("h2", { children: e }),
    /* @__PURE__ */ c("p", { children: t }),
    r != null && r.label && (r != null && r.href) ? /* @__PURE__ */ c("a", { className: "lp-button", href: r.href, children: r.label }) : null
  ] });
}
function Vr({
  heading: e = "There is a problem",
  message: t = "Try again."
}) {
  return /* @__PURE__ */ d("section", { className: "lp-error-banner", role: "alert", tabIndex: -1, children: [
    /* @__PURE__ */ c("h2", { children: e }),
    /* @__PURE__ */ c("p", { children: t })
  ] });
}
function xt({
  items: e,
  currentId: t = "home",
  currentIds: r = [],
  brandTitle: s,
  brandTagline: n,
  homeHref: a,
  theme: o = null,
  actions: l,
  listId: i
}) {
  const h = Le(), u = i || `lp-navigation-list-${h}`, [f, g] = x(!1), m = new Set([t, ...r].filter(Boolean)), C = e.find((y) => y.id === "home" && y.enabled !== !1), T = e.filter((y) => y.enabled !== !1);
  ye(() => {
    function y(b) {
      b.key === "Escape" && g(!1);
    }
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, []);
  function E(y) {
    if (y.key === "Escape") {
      g(!1);
      const b = y.currentTarget.querySelector(".lp-navigation__toggle");
      b == null || b.focus();
    }
  }
  return /* @__PURE__ */ c("nav", { className: "lp-navigation", "aria-label": "Main navigation", onKeyDown: E, children: /* @__PURE__ */ d("div", { className: "lp-navigation__bar", children: [
    /* @__PURE__ */ d("a", { className: "lp-navigation__brand", href: a || (C == null ? void 0 : C.path) || "./", children: [
      /* @__PURE__ */ c("span", { className: "lp-navigation__brand-title", children: s }),
      n ? /* @__PURE__ */ c("span", { className: "lp-navigation__brand-tagline", children: n }) : null
    ] }),
    /* @__PURE__ */ c(
      "button",
      {
        className: "lp-button lp-button--secondary lp-navigation__toggle",
        type: "button",
        "aria-expanded": f,
        "aria-controls": u,
        "aria-label": f ? "Close main menu" : "Open main menu",
        onClick: () => g((y) => !y),
        children: "Menu"
      }
    ),
    /* @__PURE__ */ c(
      "ul",
      {
        className: "lp-navigation__list",
        id: u,
        "data-open": f ? "true" : "false",
        children: T.map((y) => /* @__PURE__ */ c("li", { children: /* @__PURE__ */ c(
          "a",
          {
            className: "lp-navigation__link",
            href: y.path,
            "aria-current": m.has(y.id) ? "page" : void 0,
            onClick: () => g(!1),
            children: y.label
          }
        ) }, y.id))
      }
    ),
    o ? /* @__PURE__ */ d("label", { className: "lp-theme-control", children: [
      "Theme",
      /* @__PURE__ */ c(
        "select",
        {
          "aria-label": "Theme preference",
          value: o.preference,
          onChange: (y) => o.onChange(y.target.value),
          children: o.modes.map((y) => /* @__PURE__ */ c("option", { value: y, children: y[0].toUpperCase() + y.slice(1) }, y))
        }
      )
    ] }) : null,
    l ? /* @__PURE__ */ c("div", { className: "lp-navigation__actions", children: l }) : null
  ] }) });
}
function Gr({
  brandTitle: e,
  brandTagline: t,
  navigation: r,
  currentId: s = "home",
  currentIds: n = [],
  theme: a = null,
  actions: o,
  breadcrumbs: l,
  resolveHref: i,
  pageHeader: h,
  footer: u,
  learnerHeader: f,
  notice: g,
  skipLabel: m = "Skip to main content",
  mainId: C = "main-content",
  children: T
}) {
  const E = u && typeof u == "object" && "lines" in u ? u.lines.map((y) => /* @__PURE__ */ c("p", { children: y }, y)) : u;
  return /* @__PURE__ */ d("div", { className: "lp-shell", children: [
    /* @__PURE__ */ c("a", { className: "lp-skip-link skip-link", href: `#${C}`, children: m }),
    /* @__PURE__ */ c("header", { className: "lp-shell__banner", role: "banner", children: /* @__PURE__ */ c(
      xt,
      {
        items: r,
        currentId: s,
        currentIds: n,
        brandTitle: e,
        brandTagline: t,
        theme: a,
        actions: o
      }
    ) }),
    /* @__PURE__ */ c("div", { className: "lp-shell__learner", children: f }),
    g,
    l ? /* @__PURE__ */ c(At, { items: l, resolveHref: i }) : null,
    h != null && h.title ? /* @__PURE__ */ d("div", { className: "lp-page-header page-header", children: [
      /* @__PURE__ */ c("h1", { children: h.title }),
      h.subtitle ? /* @__PURE__ */ c("p", { className: "lp-page-header__subtitle", children: h.subtitle }) : null
    ] }) : null,
    /* @__PURE__ */ c("main", { id: C, className: "lp-shell__main site-main", tabIndex: -1, children: T }),
    /* @__PURE__ */ c("footer", { className: "lp-shell__footer site-footer", role: "contentinfo", children: E })
  ] });
}
function zr({
  learner: e,
  hubName: t,
  accountHref: r = "./account/",
  onSignOut: s
}) {
  return e ? /* @__PURE__ */ d("section", { className: "lp-learner-header", "aria-label": "Learner account", children: [
    /* @__PURE__ */ d("dl", { className: "lp-learner-header__details", children: [
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ c("dt", { children: "Learner" }),
        /* @__PURE__ */ c("dd", { children: e.fullName || e.displayName || "Learner" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ c("dt", { children: "Year group" }),
        /* @__PURE__ */ c("dd", { children: e.yearGroup || e.academicYear || "Not set" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ c("dt", { children: "Email" }),
        /* @__PURE__ */ c("dd", { children: e.contactEmail || "Not set" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ c("dt", { children: "Current hub" }),
        /* @__PURE__ */ c("dd", { children: t })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: "lp-learner-header__actions", children: [
      /* @__PURE__ */ c("a", { href: r, children: "Account" }),
      s ? /* @__PURE__ */ c("button", { className: "lp-button lp-button--secondary", type: "button", onClick: () => {
        s();
      }, children: "Sign out" }) : null
    ] })
  ] }) : /* @__PURE__ */ c("section", { className: "lp-learner-header", "aria-label": "Learner account", hidden: !0 });
}
function $t({ id: e, title: t }) {
  const r = [e, t].filter(Boolean).join(" ") || "Learning outcome";
  return /* @__PURE__ */ c("span", { className: "lp-outcome-badge", children: r });
}
function Wr({ message: e = "Loading…" }) {
  return /* @__PURE__ */ d("div", { className: "lp-loading", role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ c("span", { className: "lp-loading__spinner", "aria-hidden": "true" }),
    /* @__PURE__ */ c("span", { children: e })
  ] });
}
function Mt({
  title: e = "Progress",
  completed: t = 0,
  total: r = 0,
  description: s = ""
}) {
  const n = Math.max(0, Number(r) || 0), a = Math.min(n, Math.max(0, Number(t) || 0)), o = n ? Math.round(a / n * 100) : 0;
  return /* @__PURE__ */ d("article", { className: "lp-card lp-progress-card", children: [
    /* @__PURE__ */ c("h2", { children: e }),
    s ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: s }) : null,
    /* @__PURE__ */ c(
      "progress",
      {
        className: "lp-progress",
        max: n || 1,
        value: a,
        "aria-label": `${o}% complete`
      }
    ),
    /* @__PURE__ */ c("p", { children: `${a} of ${n} complete (${o}%)` })
  ] });
}
function Pt({
  id: e,
  title: t,
  kind: r = "session",
  summary: s = "",
  defaultOpen: n = !1,
  meta: a,
  children: o
}) {
  const l = bt(r) ? r : "session", i = Oe[l];
  return /* @__PURE__ */ d("details", { className: "lp-session lp-panel", id: e, "data-kind": l, open: n, children: [
    /* @__PURE__ */ c("summary", { className: "lp-session__summary", children: /* @__PURE__ */ d("span", { className: "lp-session__text", children: [
      /* @__PURE__ */ c("h2", { className: "lp-session__heading", children: t || i }),
      /* @__PURE__ */ c("span", { className: "lp-session__meta", children: a || i })
    ] }) }),
    /* @__PURE__ */ d("div", { className: "lp-session__content", children: [
      s ? /* @__PURE__ */ c("p", { className: "lp-panel-note", children: s }) : null,
      /* @__PURE__ */ c("div", { className: "lp-activity-list", children: o })
    ] })
  ] });
}
function Lt({
  teachingWeek: e,
  title: t = "",
  subtitle: r = "",
  status: s,
  learningOutcomes: n = [],
  headingLevel: a = 1,
  showTitle: o = !0
}) {
  const l = e ? `Week ${e}${t ? `: ${t}` : ""}` : t || "Week";
  return /* @__PURE__ */ d("header", { className: "lp-week-header", children: [
    s ? /* @__PURE__ */ c(Te, { status: s }) : null,
    o ? /* @__PURE__ */ c(a === 2 ? "h2" : "h1", { children: l }) : e ? /* @__PURE__ */ c("p", { className: "lp-week-header__kicker", children: `Teaching week ${e}` }) : null,
    r ? /* @__PURE__ */ c("p", { className: "lp-week-header__subtitle", children: r }) : null,
    n.length ? /* @__PURE__ */ c("ul", { className: "lp-week-header__outcomes", children: n.map((h) => /* @__PURE__ */ c("li", { children: /* @__PURE__ */ c($t, { id: h.id, title: h.title }) }, h.id || h.title)) }) : null
  ] });
}
function Dt({ previousWeek: e, nextWeek: t }) {
  return !(e != null && e.href) && !(t != null && t.href) ? null : /* @__PURE__ */ c("nav", { className: "lp-week-nav", "aria-label": "Week", children: /* @__PURE__ */ d("ul", { className: "lp-week-nav__list", children: [
    e != null && e.href ? /* @__PURE__ */ c("li", { children: /* @__PURE__ */ c("a", { className: "lp-text-link", href: e.href, rel: "prev", children: e.label || "Previous week" }) }) : null,
    t != null && t.href ? /* @__PURE__ */ c("li", { children: /* @__PURE__ */ c("a", { className: "lp-text-link", href: t.href, rel: "next", children: t.label || "Next week" }) }) : null
  ] }) });
}
function Rt({ html: e, className: t, ...r }) {
  const s = e == null ? "" : String(e);
  return dt(s) ? /* @__PURE__ */ c("div", { className: t, "data-lp-html-rejected": "true", ...r }) : /* @__PURE__ */ c("div", { className: t, dangerouslySetInnerHTML: { __html: s }, ...r });
}
function Ot(e) {
  if (e.meta) return e.meta;
  const t = (e.activities || []).length, r = `${t} ${t === 1 ? "activity" : "activities"}`, s = Oe[e.kind || "session"] || Oe.session;
  return e.kind && e.kind !== "session" ? `${s} · ${r}` : r;
}
function Ft(e, t) {
  const r = e.id || e.activityId;
  return r ? e.activityVersion ? `${r}@${e.activityVersion}` : r : `index:${t}`;
}
function jt(e, t) {
  return "html" in e && e.html ? /* @__PURE__ */ c(
    Rt,
    {
      className: "lp-activity-html",
      html: e.html
    }
  ) : "children" in e && e.children ? /* @__PURE__ */ c("div", { children: e.children }) : /* @__PURE__ */ c(St, { ...e });
}
function Xr({
  week: e = {},
  learningOutcomes: t = [],
  context: r = null,
  sessions: s = [],
  progress: n = null,
  previousWeek: a,
  nextWeek: o,
  features: l = {},
  renderActivity: i
}) {
  const h = yt(l), u = (r == null ? void 0 : r.type) || (r == null ? void 0 : r.contextType), f = s.filter((m) => !(h.showIndependentStudy === !1 && vt(m.kind))), g = i || jt;
  return /* @__PURE__ */ d("div", { className: "lp-week", "data-week": e.id || void 0, children: [
    /* @__PURE__ */ c(
      Lt,
      {
        teachingWeek: e.teachingWeek,
        title: e.title,
        subtitle: e.subtitle,
        status: e.status,
        learningOutcomes: h.showLearningOutcomes ? t : [],
        headingLevel: e.headingLevel || 1,
        showTitle: h.showTitle !== !1
      }
    ),
    r && gt(h, u) ? /* @__PURE__ */ c(
      Et,
      {
        contextType: u,
        heading: r.heading,
        items: r.items,
        description: r.description,
        action: r.action
      }
    ) : null,
    f.length ? f.map((m) => /* @__PURE__ */ c(
      Pt,
      {
        id: m.id,
        title: m.title,
        kind: m.kind,
        summary: m.summary,
        defaultOpen: m.defaultOpen,
        meta: Ot(m),
        children: (m.activities || []).map((C, T) => /* @__PURE__ */ c(it, { children: g(C, T) }, Ft(C, T)))
      },
      m.id || m.title
    )) : /* @__PURE__ */ c(
      We,
      {
        heading: "Planned teaching week",
        message: e.emptyMessage || "Detailed session activities for this week have not been added yet.",
        action: e.emptyAction
      }
    ),
    h.showProgress && n ? /* @__PURE__ */ c(Mt, { ...n }) : null,
    /* @__PURE__ */ c(Dt, { previousWeek: a, nextWeek: o })
  ] });
}
const ve = {
  plannedHeading: "Week not available yet",
  plannedMessage: "This week has not been made available by your teacher.",
  archivedHeading: "Week not available",
  archivedMessage: "This week is no longer available to learners.",
  inaccessibleHeading: "Week not available",
  inaccessibleMessage: "This week is not available."
};
function Be(e) {
  var t;
  return String(e.status ?? ((t = e.metadata) == null ? void 0 : t.status) ?? "").trim();
}
function Xe(e) {
  return pt(Be(e));
}
function Bt(e) {
  const t = e.toLowerCase();
  return t === "planned" ? {
    heading: ve.plannedHeading,
    message: ve.plannedMessage
  } : t === "archived" ? {
    heading: ve.archivedHeading,
    message: ve.archivedMessage
  } : {
    heading: ve.inaccessibleHeading,
    message: ve.inaccessibleMessage
  };
}
function qt({ href: e, children: t, className: r }) {
  return /* @__PURE__ */ c("a", { className: r, href: e, children: t });
}
function Zr({
  week: e,
  href: t,
  children: r,
  className: s = "lp-text-link",
  lockedClassName: n = "lp-week-access-link lp-week-access-link--locked",
  renderLink: a = qt
}) {
  if (Xe(e))
    return a({ href: t, children: r, className: s });
  const o = Be(e);
  return /* @__PURE__ */ d("span", { className: n, "aria-disabled": "true", children: [
    /* @__PURE__ */ c("span", { className: "lp-week-access-link__label", children: r }),
    " ",
    /* @__PURE__ */ c(Te, { status: o || "planned" })
  ] });
}
function Jr({ week: e, children: t, fallback: r }) {
  if (Xe(e))
    return t;
  if (r != null)
    return r;
  const s = Be(e), n = Bt(s);
  return /* @__PURE__ */ d("div", { className: "lp-week-access-guard", children: [
    /* @__PURE__ */ c(Te, { status: s || "planned" }),
    /* @__PURE__ */ c(We, { heading: n.heading, message: n.message })
  ] });
}
const Ze = Ve(null), Je = Ve(null), Yt = {
  isDirty: () => !1,
  markDirty: () => {
  },
  recordResponse: () => {
  }
};
function Ht({
  store: e,
  children: t
}) {
  return /* @__PURE__ */ c(Ze.Provider, { value: e, children: t });
}
function Kt({
  questionId: e,
  children: t
}) {
  const r = Ge(Ze), s = pe(() => ({
    isDirty: () => {
      var n;
      return !!((n = r == null ? void 0 : r.isDirty) != null && n.call(r));
    },
    markDirty: () => {
      var n;
      (n = r == null ? void 0 : r.markDirty) == null || n.call(r);
    },
    recordResponse: (n) => {
      var i;
      if ((i = r == null ? void 0 : r.markDirty) == null || i.call(r), typeof (r == null ? void 0 : r.save) != "function") return;
      const a = (typeof r.load == "function" ? r.load() : null) || {}, o = {
        ...a.responses && typeof a.responses == "object" && !Array.isArray(a.responses) ? a.responses : {}
      }, l = {
        ...a.checked && typeof a.checked == "object" && !Array.isArray(a.checked) ? a.checked : {}
      };
      o[e] = n, l[e] = !1, r.save({ ...a, responses: o, checked: l }, { remote: !1 });
    }
  }), [e, r]);
  return /* @__PURE__ */ c(Je.Provider, { value: s, children: t });
}
function Ce() {
  return Ge(Je) || Yt;
}
function Ut(e, t, r) {
  var n;
  const s = (n = e == null ? void 0 : e.progress) == null ? void 0 : n.createStore;
  if (typeof s != "function" || !t || !r) return null;
  try {
    return s({
      activityKey: t,
      activityVersion: r,
      storage: typeof globalThis.window < "u" ? globalThis.window.localStorage : void 0
    });
  } catch {
    return null;
  }
}
function Vt(e, t = {}, r = {}, s = {}) {
  var i, h;
  if (!((i = e == null ? void 0 : e.isDirty) != null && i.call(e)))
    return { responses: t, checked: r, results: s };
  const n = ((h = e.load) == null ? void 0 : h.call(e)) || {}, a = n.responses && typeof n.responses == "object" && !Array.isArray(n.responses) ? { ...t, ...n.responses } : t, o = n.checked && typeof n.checked == "object" && !Array.isArray(n.checked) ? { ...r, ...n.checked } : r, l = n.results && typeof n.results == "object" && !Array.isArray(n.results) ? { ...s, ...n.results } : s;
  return { responses: a, checked: o, results: l };
}
const Gt = ["neutral", "correct", "incorrect", "informative", "hint"], zt = {
  neutral: { tone: "info", label: "Feedback" },
  correct: { tone: "success", label: "Correct" },
  incorrect: { tone: "error", label: "Incorrect" },
  informative: { tone: "info", label: "Information" },
  hint: { tone: "warning", label: "Hint" }
};
function Ne({
  state: e = "neutral",
  title: t,
  message: r
}) {
  const s = Gt.includes(e) ? e : "neutral", n = zt[s];
  return !r && !t ? null : /* @__PURE__ */ c("div", { className: "lp-feedback", "data-lp-feedback-state": s, "data-lp-feedback": !0, children: /* @__PURE__ */ c(Tt, { tone: n.tone, title: t || n.label, message: r }) });
}
const Fe = "Your answer could not be checked. Please try again.", Wt = "Your response has been recorded for review.";
function ge(e) {
  return typeof e == "function";
}
function De(e) {
  if (e && typeof e == "object" && "learnerMessage" in e) {
    const t = String(e.learnerMessage || "").trim();
    if (t) return t;
  }
  return Fe;
}
function Qe() {
  return async () => {
    throw Object.assign(new Error(Fe), {
      code: "MARKING_UNAVAILABLE",
      learnerMessage: Fe
    });
  };
}
function ke(e) {
  return !e.checked || e.serverCanRetry === !1 ? !1 : e.serverCanRetry === !0 ? !0 : e.localRetry && (typeof e.localMaxAttempts != "number" || e.attempts < e.localMaxAttempts);
}
function Ee(e, t, r) {
  return !!(e && t && !ge(r));
}
function xe(e, t, r = "Your response has been recorded.") {
  return e.requiresReview || e.status === "review" ? {
    status: "informative",
    message: Wt,
    correct: null,
    score: void 0,
    requiresReview: !0,
    completed: !0,
    itemResults: e.itemResults,
    canRetry: e.canRetry,
    checkNumber: e.checkNumber,
    remainingAttempts: e.remainingAttempts
  } : e.correct === !0 ? {
    status: "correct",
    message: (t == null ? void 0 : t.correct) || "That matches the expected option.",
    correct: !0,
    score: e.score,
    requiresReview: !1,
    completed: !0,
    itemResults: e.itemResults,
    canRetry: e.canRetry,
    checkNumber: e.checkNumber,
    remainingAttempts: e.remainingAttempts
  } : e.correct === !1 ? {
    status: "incorrect",
    message: (t == null ? void 0 : t.incorrect) || "Check the options and try again.",
    correct: !1,
    score: e.score,
    requiresReview: !1,
    completed: !0,
    itemResults: e.itemResults,
    canRetry: e.canRetry,
    checkNumber: e.checkNumber,
    remainingAttempts: e.remainingAttempts
  } : {
    status: "informative",
    message: r,
    correct: null,
    score: void 0,
    requiresReview: !1,
    completed: !!e.completed,
    itemResults: e.itemResults,
    canRetry: e.canRetry,
    checkNumber: e.checkNumber,
    remainingAttempts: e.remainingAttempts
  };
}
const Ie = "Your answer was recorded.";
function Pe(e) {
  if (!e.checked || !e.hasResponse) return null;
  const t = xe(
    { completed: !0, correct: e.correct ?? null },
    e.feedback,
    e.recordedMessage || Ie
  );
  return {
    status: t.status,
    message: t.message,
    serverCorrect: t.correct
  };
}
function _e(e, t, r) {
  return {
    completed: e.completed,
    correct: e.correct,
    score: e.score,
    attempts: t,
    responses: r,
    requiresReview: e.requiresReview,
    status: e.requiresReview ? "review" : e.correct === !0 ? "correct" : e.correct === !1 ? "incorrect" : "recorded",
    itemResults: e.itemResults,
    canRetry: e.canRetry,
    checkNumber: e.checkNumber,
    remainingAttempts: e.remainingAttempts
  };
}
async function qe(e, t, r, s = "Your response has been recorded.") {
  try {
    return {
      ok: !0,
      marked: xe(await e(t), r, s)
    };
  } catch (n) {
    return { ok: !1, message: De(n) };
  }
}
const Xt = /^(correctOptionId|correctCategoryId|correctValues|answerKey|markScheme|modelAnswer|correctOptions|correctOrder|spec)$/;
function je(e) {
  if (Array.isArray(e)) return e.map(je);
  if (!e || typeof e != "object") return e;
  const t = {};
  for (const [r, s] of Object.entries(e))
    Xt.test(r) || r === "correct" && s && typeof s == "object" || (t[r] = je(s));
  return t;
}
function Zt(e) {
  return je(e);
}
function Jt(e, t) {
  if (!e || typeof e != "object") return;
  const r = e.marking;
  if (!r || typeof r.markBlock != "function")
    return Qe();
  const s = r.markBlock;
  return (n) => s({
    activityKey: t.id,
    activityVersion: n.activityVersion,
    block: Zt(n.block),
    responses: n.responses,
    sourcePage: typeof window < "u" ? window.location.pathname : void 0
  });
}
function Qt(e) {
  let t = 2166136261;
  for (let r = 0; r < e.length; r += 1)
    t ^= e.charCodeAt(r), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function er(e) {
  let t = Qt(e) || 1;
  return () => {
    t |= 0, t = t + 1831565813 | 0;
    let r = Math.imul(t ^ t >>> 15, 1 | t);
    return r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r, ((r ^ r >>> 14) >>> 0) / 4294967296;
  };
}
function tr(e, t) {
  const r = e.slice();
  if (r.length < 2) return r;
  const s = er(t);
  for (let n = r.length - 1; n > 0; n -= 1) {
    const a = Math.floor(s() * (n + 1)), o = r[n];
    r[n] = r[a], r[a] = o;
  }
  return r;
}
function et(e) {
  const t = [
    e.activityId,
    e.activityVersion,
    e.questionId,
    e.blockId,
    e.shuffleSalt
  ].map((r) => r == null ? "" : String(r).trim()).filter(Boolean);
  return t.length ? t.join("|") : "default";
}
function $e(e, t, r = "default") {
  return !t || e.length < 2 ? e.slice() : tr(e, r);
}
function Me(e) {
  const t = Ce(), r = !!(e.initialChecked && e.hasResponse), s = Pe({
    checked: r,
    hasResponse: e.hasResponse,
    correct: e.initialCorrect,
    feedback: e.feedback,
    recordedMessage: Ie
  }), n = be("idle"), [a, o] = x((s == null ? void 0 : s.status) || "neutral"), [l, i] = x((s == null ? void 0 : s.message) || ""), [h, u] = x((s == null ? void 0 : s.serverCorrect) ?? null), [f, g] = x(e.initialCanRetry);
  return ye(() => {
    if (t.isDirty() || n.current === "live") return;
    if (!e.initialChecked || !e.hasResponse) {
      n.current = "idle", o("neutral"), i(""), u(null);
      return;
    }
    if (n.current === "retry") return;
    const m = Pe({
      checked: !0,
      hasResponse: !0,
      correct: e.initialCorrect,
      feedback: e.feedback,
      recordedMessage: Ie
    });
    m && (o(m.status), i(m.message), u(m.serverCorrect), typeof e.initialCanRetry == "boolean" && g(e.initialCanRetry), (m.status === "correct" || m.status === "incorrect" || m.status === "informative") && (n.current = "restored"));
  }, [
    e.feedback,
    e.hasResponse,
    e.initialCanRetry,
    e.initialChecked,
    e.initialCorrect,
    t
  ]), {
    status: a,
    message: l,
    serverCorrect: h,
    serverCanRetry: f,
    setStatus: o,
    setMessage: i,
    setServerCorrect: u,
    setServerCanRetry: g,
    markLive: () => {
      n.current = "live";
    },
    markRetry: () => {
      n.current = "retry";
    }
  };
}
function Re(e) {
  return e == null ? !1 : typeof e == "string" || Array.isArray(e) ? e.length > 0 : typeof e == "object" ? Object.keys(e).length > 0 : !0;
}
function Ye(e, t) {
  const r = Ce(), [s, n] = x(Re(e) ? e : t), a = be(Re(e)), o = be(s);
  o.current = s, ye(() => {
    if (!r.isDirty()) {
      if (Re(e)) {
        a.current = !0, n(e);
        return;
      }
      a.current && (a.current = !1, n(t));
    }
  }, [t, e, r]);
  const l = Ae((i) => {
    const h = o.current, u = typeof i == "function" ? i(h) : i;
    r.recordResponse(u), o.current = u, n(u);
  }, [r]);
  return [s, l];
}
function Se(e, t) {
  const r = Ce(), [s, n] = x(!!(e && t));
  return ye(() => {
    if (!r.isDirty()) {
      if (e && t) {
        n(!0);
        return;
      }
      (e === !1 || !t) && n(!1);
    }
  }, [t, e, r]), [s, n];
}
function we(e) {
  return e.label || e.text || e.id;
}
function rr(e, t, r, s, n, a, o, l) {
  if (!r) return "Placed";
  if (a) {
    const i = o == null ? void 0 : o.find((h) => h.itemId === e);
    return (i == null ? void 0 : i.correct) === !0 ? "Correct" : (i == null ? void 0 : i.correct) === !1 ? "Incorrect" : l || i != null && i.requiresReview ? "Recorded" : "Placed";
  }
  return s ? n[e] === t ? "Correct" : "Incorrect" : "Placed";
}
function nr({
  id: e = "classification",
  title: t,
  prompt: r,
  instructions: s,
  items: n,
  categories: a,
  feedback: o,
  formative: l = !0,
  retry: i = !0,
  shuffle: h = !1,
  shuffleSeed: u,
  maxAttempts: f,
  initialAssignments: g = {},
  initialChecked: m = !1,
  initialCorrect: C,
  initialCanRetry: T,
  onMarkResponse: E,
  onResult: y
}) {
  const b = pe(
    () => $e(n, h, u || e),
    [n, h, u, e]
  ), [S, $] = Ye(g, {}), [P, H] = x(null), [X, Z] = x(0), ne = n.length > 0 && n.every((p) => g[p.id]), [M, F] = Se(m, ne), [W, j] = x(!1), R = n.length > 0 && n.every((p) => S[p.id]), {
    status: se,
    message: K,
    serverCanRetry: ce,
    setStatus: L,
    setMessage: J,
    setServerCorrect: B,
    setServerCanRetry: Y,
    markLive: U,
    markRetry: V
  } = Me({
    initialChecked: m,
    hasResponse: R,
    initialCorrect: C,
    initialCanRetry: T,
    feedback: o
  }), [q, z] = x(), [oe, Q] = x(!1), G = Object.fromEntries(
    n.filter((p) => p.correctCategoryId).map((p) => [p.id, p.correctCategoryId])
  ), ee = ge(E), te = Ee(l, Object.keys(G).length > 0, E), N = M || W, v = ke({
    checked: M,
    localRetry: i,
    localMaxAttempts: f,
    attempts: X,
    serverCanRetry: ce
  }), w = b.filter((p) => !S[p.id]), A = b.find((p) => p.id === P);
  function O(p) {
    y == null || y(p);
  }
  function ae(p, D) {
    $((I) => ({ ...I, [p]: D })), H(null);
  }
  function k(p) {
    H((D) => D === p ? null : p);
  }
  function le(p) {
    P && ae(P, p);
  }
  function _(p) {
    $((D) => {
      const I = { ...D };
      return delete I[p], I;
    }), H(null);
  }
  async function ie() {
    if (W) return;
    if (!n.every((de) => S[de.id])) {
      L("informative"), J("Place every item in a category before checking.");
      return;
    }
    const D = X + 1, I = { ...S };
    if (ee && E) {
      j(!0), L("informative"), J("Checking your answer…");
      try {
        const de = xe(
          await E(I),
          o,
          "Your categories have been recorded."
        );
        U(), Z(D), F(!0), z(de.itemResults), Q(de.requiresReview), B(de.correct), Y(de.canRetry), L(de.status), J(de.message), O(_e(de, D, I));
      } catch (de) {
        F(!1), z(void 0), Q(!1), B(null), Y(!1), L("informative"), J(De(de)), O({
          completed: !1,
          correct: null,
          attempts: D,
          responses: I,
          status: "error"
        });
      } finally {
        j(!1);
      }
      return;
    }
    const ue = te ? n.filter((de) => S[de.id] === G[de.id]).length : 0, he = te ? ue === n.length : null;
    U(), Z(D), F(!0), z(void 0), Q(!1), B(null), L(he === !0 ? "correct" : he === !1 ? "incorrect" : "informative"), J(te ? he ? (o == null ? void 0 : o.correct) || "Those items match the expected categories." : (o == null ? void 0 : o.incorrect) || "Check the categories and try again." : "Your categories have been recorded."), O({
      completed: !0,
      correct: he,
      score: te ? { correct: ue, total: n.length } : void 0,
      attempts: D,
      responses: I
    });
  }
  function re() {
    V(), $({}), H(null), F(!1), j(!1), z(void 0), Q(!1), B(null), Y(void 0), L("neutral"), J(""), O({ completed: !1, correct: null, attempts: X, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "classification",
      "data-lp-block-id": e,
      "aria-busy": W || void 0,
      children: [
        t ? /* @__PURE__ */ c("h3", { children: t }) : null,
        s ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ c("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: A ? `Selected: ${we(A)}. Choose a category.` : "Select an item, then select a category. More than one item can share a category." }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: N, children: [
          /* @__PURE__ */ c("legend", { children: r }),
          /* @__PURE__ */ c("p", { className: "lp-card__meta", children: "Items" }),
          /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
            w.map((p) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: "lp-button lp-button--secondary",
                "aria-pressed": P === p.id,
                onClick: () => k(p.id),
                children: [
                  we(p),
                  P === p.id ? " (selected)" : ""
                ]
              },
              p.id
            )),
            w.length === 0 ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: "All items placed." }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "lp-card-grid", children: a.map((p) => {
            const D = b.filter((I) => S[I.id] === p.id);
            return /* @__PURE__ */ d("div", { className: "lp-card", children: [
              /* @__PURE__ */ c("p", { children: /* @__PURE__ */ c("strong", { children: p.label }) }),
              /* @__PURE__ */ c("ul", { className: "lp-activity-list", children: D.map((I) => {
                const ue = rr(
                  I.id,
                  p.id,
                  M,
                  te,
                  G,
                  ee,
                  q,
                  oe
                );
                return /* @__PURE__ */ c("li", { children: /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    onClick: () => _(I.id),
                    children: [
                      we(I),
                      " · ",
                      ue,
                      N ? "" : " · Return"
                    ]
                  }
                ) }, I.id);
              }) }),
              D.length === 0 ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: "No items yet" }) : null,
              /* @__PURE__ */ d(
                "button",
                {
                  type: "button",
                  className: "lp-button",
                  disabled: !P,
                  onClick: () => le(p.id),
                  children: [
                    "Place in ",
                    we(p)
                  ]
                }
              )
            ] }, p.id);
          }) }),
          /* @__PURE__ */ d("details", { children: [
            /* @__PURE__ */ c("summary", { children: "Use dropdown lists instead" }),
            b.map((p) => /* @__PURE__ */ d("p", { className: "lp-form__field", children: [
              /* @__PURE__ */ c("label", { htmlFor: `${e}-${p.id}`, children: we(p) }),
              /* @__PURE__ */ d(
                "select",
                {
                  id: `${e}-${p.id}`,
                  "data-lp-item": p.id,
                  value: S[p.id] || "",
                  disabled: N,
                  onChange: (D) => {
                    const I = D.target.value;
                    $((ue) => {
                      const he = { ...ue };
                      return I ? he[p.id] = I : delete he[p.id], he;
                    }), H(null);
                  },
                  children: [
                    /* @__PURE__ */ c("option", { value: "", children: "Select a category" }),
                    a.map((D) => /* @__PURE__ */ c("option", { value: D.id, children: D.label }, D.id))
                  ]
                }
              )
            ] }, `list-${p.id}`))
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void ie(), disabled: N, children: W ? "Checking…" : "Check types" }),
          v ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: re, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: se, message: K })
      ]
    }
  );
}
function Ke(e) {
  return !!(e && Object.keys(e).length);
}
function cr(e, t, r) {
  const s = { ...e }, n = Object.keys(s).find((a) => s[a] === r);
  return n && delete s[n], s[t] = r, s;
}
function tt(e = {}) {
  const t = Ce(), [r, s] = x({ ...e }), [n, a] = x(null), o = be(Ke(e));
  ye(() => {
    if (!t.isDirty()) {
      if (Ke(e)) {
        o.current = !0, s({ ...e });
        return;
      }
      o.current && (o.current = !1, s({}), a(null));
    }
  }, [e, t]);
  const l = Ae((f, g = r) => Object.keys(g).find((m) => g[m] === f) || null, [r]), i = Ae((f) => {
    a((g) => g === f ? null : f);
  }, []), h = Ae((f) => {
    if (!n) {
      const C = l(f);
      C && a(C);
      return;
    }
    const m = cr(r, n, f);
    s(m), t.recordResponse(m), a(null);
  }, [l, r, t, n]), u = Ae(() => {
    s({}), a(null), t.recordResponse({});
  }, [t]);
  return { placements: r, selectedItemId: n, selectItem: i, selectTarget: h, occupantOf: l, reset: u };
}
function sr({
  id: e = "drag-drop",
  title: t,
  prompt: r,
  instructions: s,
  items: n,
  targets: a,
  correct: o = {},
  feedback: l,
  formative: i = !0,
  retry: h = !0,
  shuffle: u = !1,
  shuffleSeed: f,
  maxAttempts: g,
  initialPlacements: m = {},
  initialChecked: C = !1,
  initialCorrect: T,
  initialCanRetry: E,
  onMarkResponse: y,
  onResult: b
}) {
  var ae;
  const S = pe(
    () => $e(n, u, f || e),
    [n, u, f, e]
  ), { placements: $, selectedItemId: P, selectItem: H, selectTarget: X, occupantOf: Z, reset: ne } = tt(m), [M, F] = x(0), W = n.length > 0 && n.every((k) => m[k.id]), [j, R] = Se(C, W), [se, K] = x(!1), ce = n.length > 0 && n.every((k) => $[k.id]), {
    status: L,
    message: J,
    serverCanRetry: B,
    setStatus: Y,
    setMessage: U,
    setServerCorrect: V,
    setServerCanRetry: q,
    markLive: z,
    markRetry: oe
  } = Me({
    initialChecked: C,
    hasResponse: ce,
    initialCorrect: T,
    initialCanRetry: E,
    feedback: l
  }), Q = ge(y), G = Ee(i, Object.keys(o).length > 0, y), ee = j || se, te = ke({
    checked: j,
    localRetry: h,
    localMaxAttempts: g,
    attempts: M,
    serverCanRetry: B
  }), N = S.filter((k) => !$[k.id]), v = (ae = S.find((k) => k.id === P)) == null ? void 0 : ae.label;
  function w(k) {
    b == null || b(k);
  }
  async function A() {
    if (se) return;
    if (!n.every((p) => $[p.id])) {
      Y("informative"), U("Place every item before checking.");
      return;
    }
    const le = M + 1, _ = { ...$ };
    if (Q && y) {
      K(!0), Y("informative"), U("Checking your answer…");
      const p = await qe(
        y,
        _,
        l,
        "Your placements have been recorded."
      );
      if (K(!1), !p.ok) {
        R(!1), V(null), q(!1), Y("informative"), U(p.message), w({ completed: !1, correct: null, attempts: le, responses: _, status: "error" });
        return;
      }
      z(), F(le), R(!0), V(p.marked.correct), q(p.marked.canRetry), Y(p.marked.status), U(p.marked.message), w(_e(p.marked, le, _));
      return;
    }
    const ie = G ? n.filter((p) => $[p.id] === o[p.id]).length : 0, re = G ? ie === n.length : null;
    z(), F(le), R(!0), V(null), Y(re === !0 ? "correct" : re === !1 ? "incorrect" : "informative"), U(G ? re ? (l == null ? void 0 : l.correct) || "Those placements match the expected targets." : (l == null ? void 0 : l.incorrect) || "Check the targets and try again." : "Your placements have been recorded."), w({
      completed: !0,
      correct: re,
      score: G ? { correct: ie, total: n.length } : void 0,
      attempts: le,
      responses: _
    });
  }
  function O() {
    oe(), ne(), R(!1), K(!1), V(null), q(void 0), Y("neutral"), U(""), w({ completed: !1, correct: null, attempts: M, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "drag-drop",
      "data-lp-block-id": e,
      "aria-busy": se || void 0,
      children: [
        t ? /* @__PURE__ */ c("h3", { children: t }) : null,
        s ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ c("p", { children: r }),
        /* @__PURE__ */ c("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: v ? `Selected: ${v}. Choose a target.` : "Select an item, then select a target to place it." }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: ee, children: [
          /* @__PURE__ */ c("legend", { children: "Items" }),
          /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
            N.map((k) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: "lp-button lp-button--secondary",
                "aria-pressed": P === k.id,
                onClick: () => H(k.id),
                children: [
                  k.label,
                  P === k.id ? " (selected)" : ""
                ]
              },
              k.id
            )),
            N.length === 0 ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: "All items placed." }) : null
          ] })
        ] }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: ee, children: [
          /* @__PURE__ */ c("legend", { children: "Targets" }),
          /* @__PURE__ */ c("div", { className: "lp-card-grid", children: a.map((k) => {
            const le = Z(k.id), _ = n.find((re) => re.id === le), ie = j && G && le && !Q ? o[le] === k.id ? "Correct" : "Incorrect" : _ ? "Placed" : "Empty";
            return /* @__PURE__ */ d("div", { className: "lp-card", children: [
              /* @__PURE__ */ c("p", { children: /* @__PURE__ */ c("strong", { children: k.label }) }),
              /* @__PURE__ */ d("p", { className: "lp-card__meta", children: [
                _ ? _.label : "No item yet",
                " · ",
                ie
              ] }),
              /* @__PURE__ */ c(
                "button",
                {
                  type: "button",
                  className: "lp-button",
                  onClick: () => X(k.id),
                  children: _ ? `Place on ${k.label} (replace ${_.label})` : `Place on ${k.label}`
                }
              )
            ] }, k.id);
          }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void A(), disabled: ee, children: se ? "Checking…" : "Check placement" }),
          te ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: O, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: L, message: J })
      ]
    }
  );
}
function ar({
  id: e = "option-cards",
  title: t,
  prompt: r,
  scenario: s,
  instructions: n,
  options: a,
  correctOptionId: o,
  feedback: l,
  formative: i = !0,
  retry: h = !0,
  shuffle: u = !1,
  shuffleSeed: f,
  maxAttempts: g,
  initialSelectedId: m,
  initialChecked: C = !1,
  initialCorrect: T,
  initialCanRetry: E,
  onMarkResponse: y,
  onResult: b
}) {
  const S = pe(
    () => $e(a, u, f || e),
    [a, u, f, e]
  ), $ = Ce(), [P, H] = Ye(m || null, null), [X, Z] = x(0), [ne, M] = Se(C, !!m), [F, W] = x(!1), j = Pe({
    checked: !!(C && m),
    hasResponse: !!m,
    correct: T,
    feedback: l,
    recordedMessage: Ie
  }), R = be("idle"), [se, K] = x((j == null ? void 0 : j.status) || "neutral"), [ce, L] = x((j == null ? void 0 : j.message) || ""), [J, B] = x((j == null ? void 0 : j.serverCorrect) ?? null), [Y, U] = x(E);
  ye(() => {
    if ($.isDirty() || R.current === "live") return;
    if (!C || !P) {
      R.current = "idle", K("neutral"), L(""), B(null);
      return;
    }
    if (R.current === "retry") return;
    const N = Pe({
      checked: !0,
      hasResponse: !0,
      correct: T,
      feedback: l,
      recordedMessage: Ie
    });
    N && (K(N.status), L(N.message), B(N.serverCorrect), typeof E == "boolean" && U(E), (N.status === "correct" || N.status === "incorrect") && (R.current = "restored"));
  }, [l, E, C, T, $, P]);
  const V = ge(y), q = Ee(i, !!o, y), z = `lp-option-cards-${e}`, oe = ne || F, Q = ke({
    checked: ne,
    localRetry: h,
    localMaxAttempts: g,
    attempts: X,
    serverCanRetry: Y
  });
  function G(N) {
    b == null || b(N);
  }
  async function ee() {
    if (F) return;
    if (!P) {
      K("informative"), L("Choose an option before checking.");
      return;
    }
    const N = X + 1, v = { optionId: P };
    if (V && y) {
      R.current = "live", W(!0), K("informative"), L("Checking your answer…");
      try {
        const O = xe(await y(v), l, "Your choice has been recorded.");
        R.current = "live", Z(N), M(!0), B(O.correct), U(O.canRetry), K(O.status), L(O.message), G(_e(O, N, v));
      } catch (O) {
        R.current = "idle", M(!1), B(null), U(!1), K("informative"), L(De(O)), G({
          completed: !1,
          correct: null,
          attempts: N,
          responses: v,
          status: "error"
        });
      } finally {
        W(!1);
      }
      return;
    }
    const w = q ? P === o : null, A = q ? w ? (l == null ? void 0 : l.correct) || "That matches the expected option." : (l == null ? void 0 : l.incorrect) || "Check the options and try again." : "Your choice has been recorded.";
    Z(N), M(!0), R.current = "live", B(null), K(w === !0 ? "correct" : w === !1 ? "incorrect" : "informative"), L(A), G({
      completed: !0,
      correct: w,
      score: q ? { correct: w ? 1 : 0, total: 1 } : void 0,
      attempts: N,
      responses: v
    });
  }
  function te() {
    R.current = "retry", H(null), M(!1), W(!1), B(null), U(void 0), K("neutral"), L(""), G({
      completed: !1,
      correct: null,
      attempts: X,
      responses: { optionId: null }
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "option-cards",
      "data-lp-block-id": e,
      "aria-busy": F || void 0,
      children: [
        t ? /* @__PURE__ */ c("h3", { children: t }) : null,
        n ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: n }) : null,
        s != null && s.trim() && !r.includes(s.trim()) ? /* @__PURE__ */ c("p", { id: `${e}-scenario`, className: "lp-callout", "data-lp-scenario": "", children: s }) : null,
        /* @__PURE__ */ d(
          "fieldset",
          {
            className: "lp-fieldset",
            disabled: oe,
            "aria-describedby": s != null && s.trim() && !r.includes(s.trim()) ? `${e}-scenario` : void 0,
            children: [
              /* @__PURE__ */ c("legend", { children: r }),
              /* @__PURE__ */ c("div", { className: "lp-card-grid", children: S.map((N) => {
                const v = P === N.id, ae = ne && q && v || ne && V && v && J !== null ? (V ? J === !0 : N.id === o) ? "Correct" : "Incorrect" : v ? "Selected" : "";
                return /* @__PURE__ */ d("label", { className: "lp-card lp-activity-card", children: [
                  /* @__PURE__ */ c(
                    "input",
                    {
                      type: "radio",
                      name: z,
                      value: N.id,
                      checked: v,
                      "data-lp-response": "",
                      onChange: () => H(N.id)
                    }
                  ),
                  /* @__PURE__ */ d("span", { children: [
                    /* @__PURE__ */ c("strong", { children: N.label }),
                    N.description ? /* @__PURE__ */ d("span", { className: "lp-card__meta", children: [
                      " — ",
                      N.description
                    ] }) : null
                  ] }),
                  N.imageSrc ? /* @__PURE__ */ c("img", { src: N.imageSrc, alt: N.imageAlt || N.label }) : null,
                  ae ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: ae }) : null
                ] }, N.id);
              }) })
            ]
          }
        ),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void ee(), disabled: oe, children: F ? "Checking…" : "Check answer" }),
          Q ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: te, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: se, message: ce })
      ]
    }
  );
}
function lr(e, t) {
  var l;
  const r = [], s = /\{([A-Za-z0-9_-]+)\}|_{3,}/g;
  let n = 0, a = 0, o;
  for (; (o = s.exec(e)) !== null; ) {
    o.index > n && r.push(e.slice(n, o.index));
    const i = o[1] || ((l = t[a]) == null ? void 0 : l.id) || `gap-${a + 1}`;
    a += 1, r.push({ gapId: i }), n = o.index + o[0].length;
  }
  return n < e.length && r.push(e.slice(n)), !r.some((i) => typeof i != "string") && t[0] && (r.push(" "), r.push({ gapId: t[0].id })), r;
}
function or(e, t, r) {
  if (!e || !Object.keys(e).length) return {};
  const s = new Set(t.map((l) => l.id)), n = new Set(r.map((l) => l.id)), a = Object.keys(e), o = Object.values(e).map(String);
  if (a.every((l) => n.has(l)) && o.every((l) => s.has(l)))
    return { ...e };
  if (a.every((l) => s.has(l)) && o.every((l) => n.has(l))) {
    const l = {};
    for (const [i, h] of Object.entries(e))
      l[String(h)] = i;
    return l;
  }
  return { ...e };
}
function ir({
  id: e = "phrase-completion",
  title: t,
  prompt: r,
  instructions: s,
  gaps: n,
  options: a,
  correctOptionId: o,
  feedback: l,
  formative: i = !0,
  retry: h = !0,
  shuffle: u = !1,
  shuffleSeed: f,
  maxAttempts: g,
  initialPlacements: m = {},
  initialChecked: C = !1,
  initialCorrect: T,
  initialCanRetry: E,
  onMarkResponse: y,
  onResult: b
}) {
  var le;
  const S = pe(() => n && n.length ? n : [{ id: "gap", label: "missing term", correctOptionId: o || void 0 }], [o, n]), $ = pe(
    () => $e(a, u, f || e),
    [a, u, f, e]
  ), P = pe(() => lr(r, S), [r, S]), H = pe(
    () => or(m, S, a),
    [m, a, S]
  ), { placements: X, selectedItemId: Z, selectItem: ne, selectTarget: M, occupantOf: F, reset: W } = tt(H), [j, R] = x(0), [se, K] = Se(C, Object.keys(H).length > 0), [ce, L] = x(!1), J = S.length > 0 && S.every((_) => !!F(_.id)), {
    status: B,
    message: Y,
    serverCanRetry: U,
    setStatus: V,
    setMessage: q,
    setServerCorrect: z,
    setServerCanRetry: oe,
    markLive: Q,
    markRetry: G
  } = Me({
    initialChecked: C,
    hasResponse: J,
    initialCorrect: T,
    initialCanRetry: E,
    feedback: l
  }), ee = Object.fromEntries(
    S.map((_) => [_.id, _.correctOptionId]).filter((_) => _[1])
  ), te = Ee(i, Object.keys(ee).length > 0, y), N = se || ce, v = ke({
    checked: se,
    localRetry: h,
    localMaxAttempts: g,
    attempts: j,
    serverCanRetry: U
  }), w = $.filter((_) => !X[_.id]), A = (le = a.find((_) => _.id === Z)) == null ? void 0 : le.label;
  function O(_) {
    b == null || b(_);
  }
  async function ae() {
    if (ce) return;
    if (!S.every((I) => F(I.id))) {
      V("informative"), q("Fill every blank before checking.");
      return;
    }
    const ie = j + 1, re = {};
    if (S.forEach((I) => {
      const ue = F(I.id);
      ue && (re[I.id] = ue);
    }), ge(y) && y) {
      L(!0), V("informative"), q("Checking your answer…");
      const I = await qe(
        y,
        re,
        l,
        "Your phrase has been recorded."
      );
      if (L(!1), !I.ok) {
        K(!1), z(null), oe(!1), V("informative"), q(I.message), O({ completed: !1, correct: null, attempts: ie, responses: re, status: "error" });
        return;
      }
      Q(), R(ie), K(!0), z(I.marked.correct), oe(I.marked.canRetry), V(I.marked.status), q(I.marked.message), O(_e(I.marked, ie, re));
      return;
    }
    const p = te ? S.filter((I) => re[I.id] === ee[I.id]).length : 0, D = te ? p === S.length : null;
    Q(), R(ie), K(!0), z(null), V(D === !0 ? "correct" : D === !1 ? "incorrect" : "informative"), q(te ? D ? (l == null ? void 0 : l.correct) || "That completes the phrase." : (l == null ? void 0 : l.incorrect) || "Check the missing words and try again." : "Your phrase has been recorded."), O({
      completed: !0,
      correct: D,
      score: te ? { correct: p, total: S.length } : void 0,
      attempts: ie,
      responses: re
    });
  }
  function k() {
    G(), W(), K(!1), L(!1), z(null), oe(void 0), V("neutral"), q(""), O({ completed: !1, correct: null, attempts: j, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "fill-gap",
      "data-lp-block-id": e,
      "aria-busy": ce || void 0,
      children: [
        t ? /* @__PURE__ */ c("h3", { children: t }) : null,
        s ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ c("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: A ? `Selected: ${A}. Choose a blank.` : "Select a phrase, then select the blank." }),
        /* @__PURE__ */ c("p", { children: P.map((_, ie) => {
          if (typeof _ == "string") return /* @__PURE__ */ c("span", { children: _ }, `text-${ie}`);
          const re = F(_.gapId), p = a.find((ue) => ue.id === re), D = S.find((ue) => ue.id === _.gapId), I = se && te && re ? ee[_.gapId] === re ? "Correct" : "Incorrect" : p ? "Filled" : "Blank";
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "lp-button lp-button--secondary",
              disabled: N,
              "aria-label": `${(D == null ? void 0 : D.label) || "blank"}: ${(p == null ? void 0 : p.label) || "empty"}. ${I}`,
              onClick: () => M(_.gapId),
              children: (p == null ? void 0 : p.label) || "______"
            },
            _.gapId
          );
        }) }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: N, children: [
          /* @__PURE__ */ c("legend", { children: "Available phrases" }),
          /* @__PURE__ */ c("div", { className: "lp-card__actions", children: w.map((_) => /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: "lp-button",
              "aria-pressed": Z === _.id,
              onClick: () => ne(_.id),
              children: [
                _.label,
                Z === _.id ? " (selected)" : ""
              ]
            },
            _.id
          )) })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void ae(), disabled: N, children: ce ? "Checking…" : "Check phrase" }),
          v ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: k, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: B, message: Y })
      ]
    }
  );
}
function dr({
  id: e = "sequence",
  title: t,
  prompt: r,
  instructions: s,
  items: n,
  correctOrder: a = [],
  feedback: o,
  formative: l = !0,
  retry: i = !0,
  shuffle: h = !1,
  shuffleSeed: u,
  maxAttempts: f,
  initialOrder: g,
  initialChecked: m = !1,
  initialCorrect: C,
  initialCanRetry: T,
  onMarkResponse: E,
  onResult: y
}) {
  const b = pe(
    () => $e(n, h, u || e),
    [n, h, u, e]
  ), S = pe(() => {
    if (!Array.isArray(g) || !g.length) return b;
    const v = new Map(n.map((A) => [A.id, A])), w = g.map((A) => v.get(A)).filter(Boolean);
    return w.length === n.length ? w : b;
  }, [b, g, n]), [$, P] = x(S), H = Ce();
  ye(() => {
    H.isDirty() || !Array.isArray(g) || !g.length || P(S);
  }, [g, H, S]);
  const [X, Z] = x(0), [ne, M] = Se(m, !!(g != null && g.length)), [F, W] = x(!1), j = $.length > 0, {
    status: R,
    message: se,
    serverCanRetry: K,
    setStatus: ce,
    setMessage: L,
    setServerCorrect: J,
    setServerCanRetry: B,
    markLive: Y,
    markRetry: U
  } = Me({
    initialChecked: m,
    hasResponse: j,
    initialCorrect: C,
    initialCanRetry: T,
    feedback: o
  }), V = ge(E), q = Ee(l, a.length > 0, E), z = ne || F, oe = ke({
    checked: ne,
    localRetry: i,
    localMaxAttempts: f,
    attempts: X,
    serverCanRetry: K
  });
  function Q(v) {
    y == null || y(v);
  }
  function G(v, w) {
    const A = v + w;
    if (A < 0 || A >= $.length) return;
    const O = $.slice(), [ae] = O.splice(v, 1);
    O.splice(A, 0, ae), P(O), H.recordResponse(O.map((k) => k.id));
  }
  function ee(v, w) {
    z || (v.key === "ArrowUp" && (v.preventDefault(), G(w, -1)), v.key === "ArrowDown" && (v.preventDefault(), G(w, 1)));
  }
  async function te() {
    if (F) return;
    const v = X + 1, w = $.map((k) => k.id), A = { itemIds: w };
    if (V && E) {
      W(!0), ce("informative"), L("Checking your answer…");
      const k = await qe(
        E,
        A,
        o,
        "Your sequence has been recorded."
      );
      if (W(!1), !k.ok) {
        M(!1), J(null), B(!1), ce("informative"), L(k.message), Q({ completed: !1, correct: null, attempts: v, responses: A, status: "error" });
        return;
      }
      Y(), Z(v), M(!0), J(k.marked.correct), B(k.marked.canRetry), ce(k.marked.status), L(k.marked.message), Q(_e(k.marked, v, A));
      return;
    }
    const O = q ? w.filter((k, le) => k === a[le]).length : 0, ae = q ? O === a.length && w.length === a.length : null;
    Y(), Z(v), M(!0), J(null), ce(ae === !0 ? "correct" : ae === !1 ? "incorrect" : "informative"), L(q ? ae ? (o == null ? void 0 : o.correct) || "That order matches the expected sequence." : (o == null ? void 0 : o.incorrect) || "Check the sequence and try again." : "Your sequence has been recorded."), Q({
      completed: !0,
      correct: ae,
      score: q ? { correct: O, total: a.length } : void 0,
      attempts: v,
      responses: A
    });
  }
  function N() {
    U(), P(b), M(!1), W(!1), J(null), B(void 0), ce("neutral"), L(""), H.recordResponse(b.map((v) => v.id)), Q({
      completed: !1,
      correct: null,
      attempts: X,
      responses: { itemIds: b.map((v) => v.id) }
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "ordering",
      "data-lp-block-id": e,
      "aria-busy": F || void 0,
      children: [
        t ? /* @__PURE__ */ c("h3", { children: t }) : null,
        s ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ c("p", { children: r }),
        /* @__PURE__ */ c("ol", { className: "lp-activity-list", children: $.map((v, w) => /* @__PURE__ */ d(
          "li",
          {
            className: "lp-card",
            tabIndex: z ? -1 : 0,
            "aria-label": `${v.label}, position ${w + 1} of ${$.length}`,
            onKeyDown: (A) => ee(A, w),
            children: [
              /* @__PURE__ */ c("p", { children: /* @__PURE__ */ d("strong", { children: [
                w + 1,
                ". ",
                v.label
              ] }) }),
              /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    disabled: z || w === 0,
                    onClick: () => G(w, -1),
                    children: [
                      "Move ",
                      v.label,
                      " up"
                    ]
                  }
                ),
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    disabled: z || w === $.length - 1,
                    onClick: () => G(w, 1),
                    children: [
                      "Move ",
                      v.label,
                      " down"
                    ]
                  }
                )
              ] })
            ]
          },
          v.id
        )) }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void te(), disabled: z, children: F ? "Checking…" : "Check order" }),
          oe ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: N, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: R, message: se })
      ]
    }
  );
}
function me(e) {
  return String(e || "").trim().toLowerCase().replace(/_/g, "-").replace(/\s+/g, "-");
}
function ur(e) {
  var t;
  return (e == null ? void 0 : e.formative) === !0 || ((t = e == null ? void 0 : e.marking) == null ? void 0 : t.mode) === "formative-local";
}
function pr(e) {
  return (e == null ? void 0 : e.retry) !== !1;
}
function mr(e) {
  if (!e || e.length !== 2) return !1;
  const t = e.map((r) => String(r.label || "").trim().toLowerCase()).sort();
  return t[0] === "false" && t[1] === "true";
}
function hr(e, t) {
  if ((e == null ? void 0 : e.shuffle) === !1 || (e == null ? void 0 : e.randomise) === !1 || me((t == null ? void 0 : t.presentation) ?? (e == null ? void 0 : e.presentation)) === "true-false") return !1;
  const s = (t == null ? void 0 : t.options) ?? (e == null ? void 0 : e.options);
  return !mr(s);
}
const fr = [
  "single-choice",
  "option-cards",
  "classification",
  "drag-drop",
  "fill-gap",
  "phrase-completion",
  "ordering",
  "sequence",
  "short-response",
  "reflection"
], He = 200, yr = 500;
function rt(e, t) {
  const r = Number((e == null ? void 0 : e.minChars) || (e == null ? void 0 : e.minimumCharacters) || 0);
  return r > 0 ? r : t;
}
function nt(e) {
  return fr.includes(me(e));
}
function fe(e) {
  var t;
  return ((t = e.content) == null ? void 0 : t.questionId) || e.id;
}
function gr({
  id: e,
  prompt: t,
  placeholder: r,
  value: s,
  defaultValue: n = "",
  minChars: a,
  minimumCharacters: o,
  defaultMinChars: l = He,
  rows: i = 4,
  disabled: h = !1,
  hidePrompt: u = !1,
  onChange: f
}) {
  const g = Le(), m = e || g, C = rt({ minChars: a, minimumCharacters: o }, l), T = typeof s == "string", [E, y] = x(String(n || "")), [b, S] = x(""), $ = T ? s : E, P = $.trim().length, H = P >= C;
  function X(M) {
    T || y(M), f == null || f(M);
  }
  function Z(M) {
    M.preventDefault(), S("Paste is disabled. Type your answer in your own words.");
  }
  function ne(M) {
    M.preventDefault(), S("Dropping text is disabled. Type your answer in your own words.");
  }
  return /* @__PURE__ */ d("div", { className: "lp-form lp-learning-text-field", "data-lp-learning-text-field": "", children: [
    /* @__PURE__ */ d("label", { className: "lp-field", htmlFor: m, children: [
      u ? /* @__PURE__ */ c("span", { className: "lp-visually-hidden", children: t }) : /* @__PURE__ */ c("span", { className: "lp-field__label", children: t }),
      /* @__PURE__ */ c(
        "textarea",
        {
          id: m,
          className: "lp-textarea",
          "data-lp-response": "",
          "data-lp-min-chars": String(C),
          rows: i,
          value: $,
          placeholder: r,
          minLength: C,
          autoComplete: "off",
          disabled: h,
          "aria-describedby": `${m}-count ${m}-notice`,
          onChange: (M) => X(M.target.value),
          onPaste: Z,
          onDrop: ne
        }
      )
    ] }),
    /* @__PURE__ */ c(
      "p",
      {
        id: `${m}-count`,
        className: "lp-char-count",
        "data-lp-char-count": "",
        "data-lp-met": H ? "true" : "false",
        "aria-live": "polite",
        children: `${P} / ${C} characters minimum`
      }
    ),
    /* @__PURE__ */ c(
      "p",
      {
        id: `${m}-notice`,
        className: "lp-paste-notice",
        "data-lp-paste-notice": "",
        role: "status",
        children: b
      }
    )
  ] });
}
function vr(e, t) {
  return t > 0 ? `Write at least ${e} characters. You currently have ${t}.` : `Write at least ${e} characters before saving.`;
}
function ct({
  id: e = "text-response",
  blockType: t = "short-response",
  title: r,
  prompt: s,
  instructions: n,
  guidance: a,
  placeholder: o,
  minChars: l,
  minimumCharacters: i,
  defaultMinChars: h = He,
  rows: u = 4,
  feedback: f,
  retry: g = !0,
  maxAttempts: m,
  initialResponse: C = "",
  initialChecked: T = !1,
  initialCorrect: E,
  initialCanRetry: y,
  saveLabel: b = "Save response",
  onMarkResponse: S,
  onResult: $
}) {
  const P = rt({ minChars: l, minimumCharacters: i }, h), [H, X] = Ye(String(C || ""), ""), [Z, ne] = x(0), [M, F] = Se(T, !!String(C || "").trim()), [W, j] = x(!1), R = H.trim(), se = R.length, K = se >= P, {
    status: ce,
    message: L,
    serverCanRetry: J,
    setStatus: B,
    setMessage: Y,
    setServerCorrect: U,
    setServerCanRetry: V,
    markLive: q,
    markRetry: z
  } = Me({
    initialChecked: T,
    hasResponse: !!R,
    initialCorrect: E,
    initialCanRetry: y,
    feedback: f
  }), oe = ge(S), Q = M || W, G = ke({
    checked: M,
    localRetry: g,
    localMaxAttempts: m,
    attempts: Z,
    serverCanRetry: J
  });
  function ee(v) {
    $ == null || $(v);
  }
  async function te() {
    if (W) return;
    if (!K) {
      B("informative"), Y(vr(P, se));
      return;
    }
    const v = Z + 1;
    if (oe && S) {
      j(!0), B("informative"), Y("Saving your response…");
      try {
        const A = xe(
          await S(R),
          f,
          a || "Your response has been recorded."
        );
        q(), ne(v), F(!0), U(A.correct), V(A.canRetry), B(A.status), Y(A.requiresReview || A.correct !== null ? A.message : a || A.message), ee(_e(A, v, R));
      } catch (A) {
        F(!1), U(null), V(!1), B("informative"), Y(De(A)), ee({
          completed: !1,
          correct: null,
          attempts: v,
          responses: R,
          status: "error"
        });
      } finally {
        j(!1);
      }
      return;
    }
    const w = a || (f == null ? void 0 : f.correct) || "Saved.";
    q(), ne(v), F(!0), U(null), B("informative"), Y(w), ee({
      completed: !0,
      correct: null,
      attempts: v,
      responses: R
    });
  }
  function N() {
    z(), X(""), F(!1), j(!1), U(null), V(void 0), B("neutral"), Y(""), ee({
      completed: !1,
      correct: null,
      attempts: Z,
      responses: ""
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive lp-form",
      "data-lp-block": t,
      "data-lp-block-id": e,
      "aria-busy": W || void 0,
      children: [
        r ? /* @__PURE__ */ c("h3", { children: r }) : null,
        n ? /* @__PURE__ */ c("p", { className: "lp-instructions", children: n }) : null,
        /* @__PURE__ */ c(
          gr,
          {
            id: `${e}-field`,
            prompt: s,
            placeholder: o,
            value: H,
            minChars: l,
            minimumCharacters: i,
            defaultMinChars: h,
            rows: u,
            disabled: Q,
            onChange: X
          }
        ),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: () => void te(), disabled: Q, children: W ? "Saving…" : b }),
          G ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: N, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ c(Ne, { state: ce, message: L })
      ]
    }
  );
}
function br({
  rows: e = 4,
  ...t
}) {
  return /* @__PURE__ */ c(
    ct,
    {
      ...t,
      blockType: "short-response",
      defaultMinChars: He,
      rows: e
    }
  );
}
function Cr({
  rows: e = 6,
  ...t
}) {
  return /* @__PURE__ */ c(
    ct,
    {
      ...t,
      blockType: "reflection",
      defaultMinChars: yr,
      rows: e
    }
  );
}
function Nr(e, t) {
  const r = e.content || {}, s = me(r.presentation);
  return {
    id: e.id,
    instructions: r.instructions,
    feedback: r.feedback,
    formative: ur(r),
    retry: pr(r),
    shuffle: hr(r, { presentation: s, options: r.options }),
    shuffleSeed: t,
    maxAttempts: r.maxAttempts
  };
}
function Ue(e) {
  return typeof e == "string" ? e : void 0;
}
function kr({
  block: e,
  shuffleSeed: t,
  initialResponse: r,
  initialChecked: s,
  initialResult: n,
  onMarkResponse: a,
  onResult: o
}) {
  const l = me(e.type), i = e.content || {}, h = me(i.presentation), u = Nr(
    e,
    t || et({ questionId: fe(e), blockId: e.id })
  ), f = (C) => o == null ? void 0 : o(C, e), g = fe(e), m = (() => {
    if (l === "single-choice" || l === "option-cards" || h === "option-cards" || h === "true-false" || h === "picture-quiz")
      return /* @__PURE__ */ c(
        ar,
        {
          ...u,
          prompt: i.prompt || "Choose an option",
          scenario: typeof i.scenario == "string" ? i.scenario : void 0,
          options: i.options || [],
          correctOptionId: i.correctOptionId,
          initialSelectedId: typeof r == "string" ? r : void 0,
          initialChecked: s,
          initialCorrect: n == null ? void 0 : n.correct,
          initialCanRetry: n == null ? void 0 : n.canRetry,
          onMarkResponse: a,
          onResult: f
        }
      );
    if (l === "classification") {
      const C = r && typeof r == "object" && !Array.isArray(r) ? r : void 0;
      return /* @__PURE__ */ c(
        nr,
        {
          ...u,
          prompt: i.prompt || "Classify each item",
          items: i.items || [],
          categories: i.categories || [],
          initialAssignments: C,
          initialChecked: s,
          initialCorrect: n == null ? void 0 : n.correct,
          initialCanRetry: n == null ? void 0 : n.canRetry,
          onMarkResponse: a,
          onResult: f
        }
      );
    }
    return l === "drag-drop" ? /* @__PURE__ */ c(
      sr,
      {
        ...u,
        prompt: i.prompt || "Place each item",
        items: i.items || [],
        targets: i.targets || [],
        correct: i.correct,
        initialPlacements: r && typeof r == "object" && !Array.isArray(r) ? r : void 0,
        initialChecked: s,
        initialCorrect: n == null ? void 0 : n.correct,
        initialCanRetry: n == null ? void 0 : n.canRetry,
        onMarkResponse: a,
        onResult: f
      }
    ) : l === "fill-gap" || l === "phrase-completion" ? /* @__PURE__ */ c(
      ir,
      {
        ...u,
        prompt: i.prompt || "Complete the phrase",
        gaps: i.gaps,
        options: i.options || [],
        correctOptionId: i.correctOptionId,
        initialPlacements: r && typeof r == "object" && !Array.isArray(r) ? r : void 0,
        initialChecked: s,
        initialCorrect: n == null ? void 0 : n.correct,
        initialCanRetry: n == null ? void 0 : n.canRetry,
        onMarkResponse: a,
        onResult: f
      }
    ) : l === "ordering" || l === "sequence" ? /* @__PURE__ */ c(
      dr,
      {
        ...u,
        prompt: i.prompt || "Put the items in order",
        items: i.items || [],
        correctOrder: i.correctOrder,
        initialOrder: Array.isArray(r) ? r : void 0,
        initialChecked: s,
        initialCorrect: n == null ? void 0 : n.correct,
        initialCanRetry: n == null ? void 0 : n.canRetry,
        onMarkResponse: a,
        onResult: f
      }
    ) : l === "short-response" ? /* @__PURE__ */ c(
      br,
      {
        id: u.id,
        prompt: i.prompt || "Write your response",
        instructions: u.instructions,
        guidance: i.guidance,
        placeholder: i.placeholder,
        minChars: i.minChars,
        minimumCharacters: i.minimumCharacters,
        feedback: u.feedback,
        retry: u.retry,
        maxAttempts: u.maxAttempts,
        initialResponse: Ue(r),
        initialChecked: s,
        initialCorrect: n == null ? void 0 : n.correct,
        initialCanRetry: n == null ? void 0 : n.canRetry,
        onMarkResponse: a,
        onResult: f
      }
    ) : l === "reflection" ? /* @__PURE__ */ c(
      Cr,
      {
        id: u.id,
        prompt: i.prompt || "Write your reflection",
        instructions: u.instructions,
        guidance: i.guidance,
        placeholder: i.placeholder,
        minChars: i.minChars,
        minimumCharacters: i.minimumCharacters,
        feedback: u.feedback,
        retry: u.retry,
        maxAttempts: u.maxAttempts,
        initialResponse: Ue(r),
        initialChecked: s,
        initialCorrect: n == null ? void 0 : n.correct,
        initialCanRetry: n == null ? void 0 : n.canRetry,
        onMarkResponse: a,
        onResult: f
      }
    ) : /* @__PURE__ */ d("p", { className: "lp-card__meta", "data-lp-block": l, children: [
      "This ",
      l || "unknown",
      " block is not part of the React activity catalogue yet."
    ] });
  })();
  return /* @__PURE__ */ c(Kt, { questionId: g, children: m });
}
function _r(e, t, r, s) {
  if (s === "local") return r;
  const n = r || Jt(e, t);
  return s === "server" && !n ? Qe() : n;
}
function Qr({
  activity: e,
  initialResponses: t = {},
  initialChecked: r = {},
  initialResults: s = {},
  renderFallback: n,
  platform: a,
  markingMode: o,
  shuffleSalt: l,
  onMarkResponse: i,
  onResult: h
}) {
  var E, y;
  const [u, f] = x(0), g = ut(e) || void 0, m = _r(a, e, i, o), C = pe(
    () => Ut(a, e.id, g),
    [e.id, g, a]
  ), T = Vt(C, t, r, s);
  return /* @__PURE__ */ c(Ht, { store: C, children: /* @__PURE__ */ d(
    "article",
    {
      className: "lp-activity panel",
      "data-lp-activity": e.id,
      "data-lp-activity-version": g,
      children: [
        (E = e.metadata) != null && E.title ? /* @__PURE__ */ c("h3", { children: e.metadata.title }) : null,
        (y = e.metadata) != null && y.summary ? /* @__PURE__ */ c("p", { children: e.metadata.summary }) : null,
        /* @__PURE__ */ c("div", { className: "lp-activity-list", children: (e.blocks || []).map((b) => {
          if (nt(b.type)) {
            const S = et({
              activityId: e.id,
              activityVersion: g,
              questionId: fe(b),
              blockId: b.id,
              shuffleSalt: l
            });
            return /* @__PURE__ */ c(
              kr,
              {
                block: b,
                shuffleSeed: S,
                initialResponse: T.responses[fe(b)],
                initialChecked: !!T.checked[fe(b)],
                initialResult: T.results[fe(b)] || s[fe(b)],
                onMarkResponse: m ? ($) => m({
                  activityId: e.id,
                  activityVersion: g || "",
                  block: b,
                  responses: $
                }) : void 0,
                onResult: h
              },
              b.id
            );
          }
          return n ? /* @__PURE__ */ c("div", { children: n(b) }, b.id) : /* @__PURE__ */ d("p", { className: "lp-card__meta", "data-lp-block": me(b.type), children: [
            "This ",
            me(b.type) || "unknown",
            " block is not part of the React activity catalogue yet."
          ] }, b.id);
        }) }, u),
        /* @__PURE__ */ d("div", { className: "lp-activity-actions", children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "lp-button lp-button--secondary",
              "data-lp-reset-activity": e.id,
              onClick: () => f((b) => b + 1),
              children: "Reset activity"
            }
          ),
          /* @__PURE__ */ c("p", { className: "lp-activity-status", "data-lp-activity-status": !0, role: "status", "aria-live": "polite" })
        ] })
      ]
    }
  ) });
}
function Sr(e, t) {
  return typeof t == "number" && Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : e && e.total > 0 ? Math.min(1, Math.max(0, e.correct / e.total)) : 0;
}
function st({
  title: e,
  badge: t,
  subtitle: r,
  score: s,
  progress: n,
  completed: a = !0,
  attempts: o,
  message: l,
  showStatus: i = !0,
  showDisclaimer: h = !0,
  collapsed: u = !1
}) {
  const f = t || r, g = Sr(s, n), m = Math.round(g * 100), C = a ? "Completed" : "In progress", T = s ? `${s.correct} / ${s.total}` : null, E = s ? `${s.correct} of ${s.total} correct` : null, y = typeof o == "number" ? `${o} ${o === 1 ? "attempt" : "attempts"}` : null;
  return /* @__PURE__ */ d(
    "div",
    {
      className: "lp-progress-summary",
      "data-lp-progress-summary": "",
      "data-lp-progress-collapsed": u ? "true" : "false",
      children: [
        e ? /* @__PURE__ */ c("p", { className: "lp-progress-summary__title", children: /* @__PURE__ */ c("strong", { children: e }) }) : null,
        i ? /* @__PURE__ */ c(Te, { status: a ? "completed" : "progress", label: C }) : null,
        T ? /* @__PURE__ */ c(
          "p",
          {
            className: "lp-progress-summary__score",
            "data-lp-progress-score": "",
            "aria-label": E || void 0,
            children: T
          }
        ) : null,
        E ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: E }) : null,
        !u && f ? /* @__PURE__ */ c("p", { className: "lp-progress-summary__badge", "data-lp-progress-badge": "", children: /* @__PURE__ */ c("strong", { children: f }) }) : null,
        u ? null : /* @__PURE__ */ d(ot, { children: [
          /* @__PURE__ */ c(
            "progress",
            {
              className: "lp-progress",
              max: 100,
              value: m,
              "aria-label": `${m}% complete`
            }
          ),
          /* @__PURE__ */ d("p", { className: "lp-card__meta", children: [
            m,
            "% complete"
          ] }),
          y ? /* @__PURE__ */ c("p", { children: y }) : null,
          l ? /* @__PURE__ */ c("p", { children: l }) : null,
          h ? /* @__PURE__ */ c("p", { className: "lp-card__meta", children: "This summary is practice feedback, not an official mark." }) : null
        ] })
      ]
    }
  );
}
function wr(e, t) {
  if (e)
    try {
      t && !e.open && (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", "")), !t && e.open && (typeof e.close == "function" ? e.close() : e.removeAttribute("open"));
    } catch {
      t ? e.setAttribute("open", "") : e.removeAttribute("open");
    }
}
function en({
  open: e = !1,
  title: t = "Activity complete",
  completed: r = !0,
  score: s,
  badge: n,
  subtitle: a,
  progress: o,
  attempts: l,
  message: i,
  onClose: h,
  onReview: u,
  onNext: f,
  nextLabel: g = "Continue",
  reviewLabel: m = "Review"
}) {
  const C = be(null), T = Le();
  return ye(() => {
    wr(C.current, e);
  }, [e]), e ? /* @__PURE__ */ d(
    "dialog",
    {
      ref: C,
      className: "lp-dialog",
      "aria-labelledby": T,
      onCancel: (E) => {
        E.preventDefault(), h == null || h();
      },
      children: [
        /* @__PURE__ */ d("header", { className: "lp-dialog__header", children: [
          /* @__PURE__ */ c("h2", { id: T, children: t }),
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "lp-dialog__close",
              "aria-label": `Close ${t}`,
              onClick: h,
              children: "Close"
            }
          )
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-dialog__body", children: [
          /* @__PURE__ */ c(
            st,
            {
              completed: r,
              score: s,
              badge: n,
              subtitle: a,
              progress: o,
              attempts: l,
              message: i
            }
          ),
          /* @__PURE__ */ d("div", { className: "lp-form__actions", children: [
            u ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button lp-button--secondary", onClick: u, children: m }) : null,
            f ? /* @__PURE__ */ c("button", { type: "button", className: "lp-button", onClick: f, children: g }) : null
          ] })
        ] })
      ]
    }
  ) : null;
}
const Ar = (e) => ({
  position: "fixed",
  zIndex: 40,
  left: "max(0.75rem, env(safe-area-inset-left, 0px))",
  bottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
  width: e ? "min(13.5rem, calc(100vw - 1.5rem))" : "min(18rem, calc(100vw - 1.5rem))",
  maxHeight: "min(70vh, 28rem)",
  overflow: "auto",
  margin: 0,
  padding: "0.75rem 1rem",
  boxSizing: "border-box",
  boxShadow: "var(--lp-shadow)",
  border: "0.0625rem solid var(--lp-border)",
  borderRadius: "var(--lp-radius)",
  background: "var(--lp-surface)",
  color: "var(--lp-text)"
});
function tn({
  collapsed: e,
  defaultCollapsed: t = !0,
  onCollapsedChange: r,
  expandLabel: s = "Show progress details",
  collapseLabel: n = "Hide progress details",
  ...a
}) {
  const [o, l] = x(t), i = typeof e == "boolean" ? e : o, h = Le(), u = a.title || "Practice progress";
  function f(g) {
    typeof e != "boolean" && l(g), r == null || r(g);
  }
  return /* @__PURE__ */ d(
    "aside",
    {
      className: "lp-card lp-practice-progress-panel",
      style: Ar(i),
      "aria-label": u,
      "data-lp-practice-progress-panel": "",
      "data-lp-docked": "left",
      "data-lp-collapsed": i ? "true" : "false",
      children: [
        /* @__PURE__ */ c("div", { id: h, children: /* @__PURE__ */ c(st, { ...a, title: u, collapsed: i }) }),
        /* @__PURE__ */ c("div", { className: "lp-card__actions", style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "lp-button lp-button--secondary",
            "aria-expanded": !i,
            "aria-controls": h,
            onClick: () => f(!i),
            children: i ? s : n
          }
        ) })
      ]
    }
  );
}
const Ir = {
  id: "demo-option-cards",
  metadata: {
    title: "Cloud service choice",
    summary: "A knowledge check using option cards."
  },
  blocks: [
    {
      id: "cloud-models",
      type: "single-choice",
      content: {
        presentation: "option-cards",
        formative: !0,
        retry: !0,
        prompt: "Which cloud model lets an organisation rent virtual machines and control the operating system?",
        options: [
          { id: "saas", label: "Software as a Service", description: "Ready-made applications" },
          { id: "paas", label: "Platform as a Service", description: "Runtime and tooling" },
          { id: "iaas", label: "Infrastructure as a Service", description: "Compute, storage and networking" }
        ],
        correctOptionId: "iaas",
        feedback: {
          correct: "IaaS provides virtualised infrastructure.",
          incorrect: "Think about who manages the operating system."
        }
      }
    }
  ]
}, Tr = {
  id: "demo-true-false",
  metadata: { title: "NFC range check" },
  blocks: [
    {
      id: "nfc-range",
      type: "single-choice",
      content: {
        presentation: "true-false",
        formative: !0,
        retry: !0,
        prompt: "NFC is intended for very short-range communication, typically a few centimetres.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" }
        ],
        correctOptionId: "true"
      }
    }
  ]
}, Er = {
  id: "demo-drag-drop",
  metadata: { title: "IoT placement" },
  blocks: [
    {
      id: "iot-layers",
      type: "drag-drop",
      content: {
        formative: !0,
        retry: !0,
        prompt: "Place each technology on the layer where it usually sits.",
        items: [
          { id: "sensor", label: "Temperature sensor" },
          { id: "gateway", label: "IoT gateway" },
          { id: "vm", label: "Cloud virtual machine" }
        ],
        targets: [
          { id: "edge", label: "Edge / device" },
          { id: "network", label: "Network" },
          { id: "cloud", label: "Cloud" }
        ],
        correct: {
          sensor: "edge",
          gateway: "network",
          vm: "cloud"
        },
        feedback: {
          correct: "Those layers match a simple IoT path.",
          incorrect: "Sensors sit at the edge; virtual machines sit in the cloud."
        }
      }
    }
  ]
}, xr = {
  id: "demo-phrase-completion",
  metadata: { title: "IoT sentence" },
  blocks: [
    {
      id: "iot-blank",
      type: "fill-gap",
      content: {
        formative: !0,
        retry: !0,
        prompt: "An IoT device collects information using a {blank}.",
        gaps: [{ id: "blank", label: "missing term", correctOptionId: "sensor" }],
        options: [
          { id: "sensor", label: "Sensor" },
          { id: "router", label: "Router" },
          { id: "monitor", label: "Monitor" }
        ],
        feedback: {
          correct: "A sensor collects the physical measurement.",
          incorrect: "The missing term is the device that collects the measurement."
        }
      }
    }
  ]
}, $r = {
  id: "demo-sequence",
  metadata: { title: "RFID path" },
  blocks: [
    {
      id: "rfid-order",
      type: "ordering",
      content: {
        formative: !0,
        retry: !0,
        prompt: "Arrange the RFID stock path in order.",
        items: [
          { id: "tag", label: "RFID tag" },
          { id: "reader", label: "RFID reader" },
          { id: "network", label: "Network" },
          { id: "database", label: "Database" },
          { id: "stock", label: "Stock system" }
        ],
        correctOrder: ["tag", "reader", "network", "database", "stock"],
        feedback: {
          correct: "The tag is read, then the data moves across the network into stock systems.",
          incorrect: "Start with the tag, then the reader."
        }
      }
    }
  ]
}, Mr = {
  id: "demo-classification",
  metadata: { title: "RFID and NFC uses" },
  blocks: [
    {
      id: "rfid-nfc-uses",
      type: "classification",
      content: {
        formative: !0,
        retry: !0,
        prompt: "Put each use into the matching technology.",
        categories: [
          { id: "rfid", label: "RFID" },
          { id: "nfc", label: "NFC" }
        ],
        items: [
          { id: "warehouse", label: "Warehouse tracking", correctCategoryId: "rfid" },
          { id: "payments", label: "Contactless payments", correctCategoryId: "nfc" },
          { id: "inventory", label: "Stock inventory", correctCategoryId: "rfid" }
        ],
        feedback: {
          correct: "Warehouse and inventory uses are RFID; payments are NFC.",
          incorrect: "RFID is used at distance in warehouses. NFC is short-range, such as payments."
        }
      }
    }
  ]
}, Pr = {
  id: "demo-short-response",
  metadata: {
    title: "Cloud benefit",
    summary: "A short written response with a minimum length."
  },
  blocks: [
    {
      id: "cloud-benefit",
      type: "short-response",
      content: {
        prompt: "Explain one benefit of cloud computing for a small business.",
        instructions: "Type your answer in your own words. Paste and drop are disabled.",
        guidance: "Saved. Keep this explanation for revision.",
        minChars: 40,
        placeholder: "Start with the benefit, then say why it matters."
      }
    }
  ]
}, Lr = {
  id: "demo-reflection",
  metadata: {
    title: "IoT reflection",
    summary: "A longer reflection with the default minimum length."
  },
  blocks: [
    {
      id: "iot-reflection",
      type: "reflection",
      content: {
        prompt: "Reflect on how sensors, networks and cloud services work together in an IoT system.",
        guidance: "Saved. Use this reflection when you review the topic.",
        placeholder: "Describe the journey from sensor reading to stored data."
      }
    }
  ]
}, rn = [
  Ir,
  Tr,
  Er,
  xr,
  $r,
  Mr,
  Pr,
  Lr
];
function Dr(e) {
  const t = me(e.type);
  return t === "single-choice" || t === "option-cards" || t === "classification" || t === "drag-drop" || t === "fill-gap" || t === "phrase-completion" || t === "ordering" || t === "sequence";
}
function Rr(e) {
  return nt(e.type);
}
function Or(e) {
  return ((e == null ? void 0 : e.blocks) || []).filter((t) => Rr(t)).map((t) => fe(t));
}
function at(e, t) {
  const r = Or(e);
  return !r.length || !t ? !1 : r.every((s) => !!t[s]);
}
function Fr(e, t) {
  return at(e, t);
}
function nn(e, t) {
  let r = 0;
  for (const s of e)
    at(s, t) && (r += 1);
  return r;
}
function cn(e, t) {
  let r = 0;
  for (const s of e)
    s != null && s.id && Fr(s, t[s.id]) && (r += 1);
  return r;
}
function sn(e, t) {
  return `${e} / ${t} ${t === 1 ? "activity" : "activities"} completed`;
}
function an(e) {
  if (!Dr(e)) return 0;
  const t = me(e.type);
  return t === "classification" ? (e.content && e.content.items || []).length : t === "drag-drop" ? (e.content && e.content.items || []).length : t === "fill-gap" || t === "phrase-completion" ? (e.content && e.content.gaps || []).length || 1 : t === "ordering" || t === "sequence" ? (e.content && e.content.items || []).length : 1;
}
function ln() {
  return { completed: {}, scores: {} };
}
function on(e, t, r) {
  const s = { ...e.completed }, n = { ...e.scores };
  return r.completed ? (s[t] = !0, r.score && r.score.total > 0 && !r.requiresReview ? n[t] = r.score : delete n[t], { completed: s, scores: n }) : r.status === "error" ? e : (delete s[t], delete n[t], { completed: s, scores: n });
}
function dn(e, t) {
  return t.length > 0 && t.every((r) => e.completed[r]);
}
function un(e, t) {
  var s;
  if (!e.completed) return !1;
  const r = ((s = e.score) == null ? void 0 : s.total) || 0;
  return t.complete || t.completedCount >= 2 || r >= 2;
}
function pn(e, t) {
  const r = Object.values(e.completed).filter(Boolean).length, s = Object.values(e.scores).reduce(
    (a, o) => ({
      correct: a.correct + o.correct,
      total: a.total + o.total
    }),
    { correct: 0, total: 0 }
  ), n = Math.max(0, t.requiredBlocks);
  return {
    completedCount: r,
    requiredBlocks: n,
    completion: n > 0 ? Math.min(1, r / n) : 0,
    score: {
      correct: s.correct,
      total: Math.max(t.scorableTotal, s.total, 0)
    },
    complete: n > 0 && r >= n
  };
}
const lt = /* @__PURE__ */ new Set(["correct", "incorrect", "review", "recorded", "error"]);
function jr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, r = {
    correct: t.correct === !0 ? !0 : t.correct === !1 ? !1 : null
  };
  return typeof t.canRetry == "boolean" && (r.canRetry = t.canRetry), typeof t.status == "string" && lt.has(t.status) && (r.status = t.status), r;
}
function mn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [r, s] of Object.entries(e)) {
    const n = jr(s);
    n && (t[r] = n);
  }
  return t;
}
function hn(e) {
  const t = typeof e.status == "string" && lt.has(e.status) ? e.status : e.requiresReview ? "review" : e.correct === !0 ? "correct" : e.correct === !1 ? "incorrect" : "recorded", r = {
    correct: e.correct === !0 ? !0 : e.correct === !1 ? !1 : null,
    status: t
  };
  return typeof e.canRetry == "boolean" && (r.canRetry = e.canRetry), r;
}
export {
  kr as ActivityBlock,
  St as ActivityCard,
  Rt as AuthoredHtml,
  At as Breadcrumbs,
  mt as CONTEXT_TYPES,
  Tt as Callout,
  nr as Classification,
  en as CompletionModal,
  Et as ContextPanel,
  sr as DragDrop,
  We as EmptyState,
  Vr as ErrorState,
  Gt as FEEDBACK_STATES,
  Ne as FeedbackPanel,
  Gr as HubShell,
  Qr as InteractiveActivity,
  Kr as LEARNER_ACTIVITY_STATES,
  zr as LearnerHeader,
  $t as LearningOutcomeBadge,
  gr as LearningTextField,
  Wr as LoadingState,
  xt as Navigation,
  ar as OptionCards,
  ir as PhraseCompletion,
  tn as PracticeProgressPanel,
  Mt as ProgressCard,
  st as ProgressSummary,
  yr as REFLECTION_DEFAULT_MIN_CHARS,
  Cr as Reflection,
  Fe as SERVER_CHECK_FAILED_MESSAGE,
  Wt as SERVER_REVIEW_MESSAGE,
  ht as SESSION_KINDS,
  Oe as SESSION_KIND_LABELS,
  He as SHORT_RESPONSE_DEFAULT_MIN_CHARS,
  Ur as STATUS_TONES,
  dr as Sequence,
  Pt as SessionSection,
  br as ShortResponse,
  Te as StatusBadge,
  ct as TextResponse,
  ve as WEEK_ACCESS_COPY,
  ft as WEEK_UI_FEATURES,
  Jr as WeekAccessGuard,
  Zr as WeekAccessLink,
  Lt as WeekHeader,
  Dt as WeekNavigation,
  Xr as WeekView,
  _t as activityActionLabel,
  sn as activityProgressLabel,
  pn as aggregatePracticeProgress,
  on as applyPracticeResult,
  an as catalogueBlockScorableTotal,
  Or as completableBlockIds,
  cn as completedActivityCountFromCheckedDrafts,
  nn as completedActivityCountFromState,
  Jt as createMarkResponseHandler,
  er as createSeededRandom,
  rn as demoCatalogueActivities,
  Mr as demoClassification,
  Er as demoDragDrop,
  Ir as demoOptionCards,
  xr as demoPhraseCompletion,
  Lr as demoReflection,
  $r as demoSequence,
  Pr as demoShortResponse,
  Tr as demoTrueFalse,
  ln as emptyPracticeProgress,
  Qt as hashSeed,
  Fr as isActivityCheckedComplete,
  at as isActivityPracticeComplete,
  nt as isCatalogueReactType,
  Rr as isCompletableReactBlock,
  vt as isIndependentKind,
  un as isPracticeCompletionCue,
  Dr as isScorableReactBlock,
  bt as isSessionKind,
  Zt as learnerSafeBlock,
  jr as learnerSafeCheckedResult,
  mn as learnerSafeCheckedResults,
  hn as learnerSafeResultFromActivityResult,
  mr as looksLikeTrueFalseOptions,
  yt as mergeWeekUiFeatures,
  me as normaliseActivityType,
  et as presentationShuffleSeed,
  fe as questionIdFor,
  rt as resolveMinChars,
  Sr as resolveProgressFraction,
  Be as resolveWeekStatus,
  Pe as restoredCheckedDisplay,
  dn as scorableBlocksComplete,
  gt as shouldShowContext,
  hr as shouldShuffle,
  $e as shuffled,
  tr as stableShuffle,
  ze as statusLabel,
  kt as statusTone,
  Me as useRestoredCheckedFeedback,
  Bt as weekAccessFallbackCopy,
  Xe as weekIsAccessible
};
//# sourceMappingURL=index.js.map
