import { jsxs as d, jsx as n, Fragment as nt } from "react/jsx-runtime";
import { useId as Le, useState as I, useEffect as fe, useRef as Se, useMemo as pe, useCallback as $e } from "react";
import { isUnsafeAuthoredHtml as at, resolveActivityVersion as st } from "@learning-platform/core";
import { isWeekAvailable as ct } from "@learning-platform/core/curriculum-runtime";
const lt = ["exam", "assignment", "project"], ot = [
  "session",
  "independent-study",
  "homework",
  "revision",
  "retrieval"
], Fe = {
  session: "Session",
  "independent-study": "Independent study",
  homework: "Homework",
  revision: "Revision",
  retrieval: "Retrieval"
}, $r = ["not-started", "in-progress", "completed"], xr = ["available", "planned", "progress", "completed"], it = {
  showTitle: !0,
  showLearningOutcomes: !0,
  showAssignmentContext: !0,
  showExamContext: !0,
  showProjectContext: !0,
  showIndependentStudy: !0,
  showProgress: !0
};
function dt(e = {}) {
  return { ...it, ...e };
}
function ut(e, t) {
  return t ? t === "assignment" ? e.showAssignmentContext !== !1 : t === "exam" ? e.showExamContext !== !1 : t === "project" ? e.showProjectContext !== !1 : !0 : !1;
}
function pt(e) {
  return e === "independent-study" || e === "homework";
}
function mt(e) {
  return ot.includes(e);
}
const ht = {
  available: "available",
  active: "available",
  planned: "planned",
  archived: "planned",
  "coming-soon": "planned",
  "not-started": "planned",
  "in-progress": "progress",
  progress: "progress",
  completed: "completed"
}, ft = {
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
function gt(e) {
  return ht[e || ""] || "planned";
}
function Ue(e, t = "") {
  return ft[e || ""] || t || String(e || "Planned");
}
function yt(e, t = "Open activity") {
  return e === "completed" ? "Review activity" : e === "in-progress" ? "Resume activity" : e === "not-started" ? "Start activity" : t;
}
function Ae({
  status: e = "planned",
  label: t,
  marker: r = !0
}) {
  const s = gt(e);
  return /* @__PURE__ */ d("span", { className: `lp-status-badge lp-status-badge--${s}`, role: "status", children: [
    r ? /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "● " }) : null,
    t || Ue(e)
  ] });
}
function vt({
  title: e = "Untitled activity",
  description: t = "",
  activityType: r = "Activity",
  duration: s = "",
  status: a = "Not started",
  state: l,
  href: c,
  actionLabel: o,
  badge: i = !1,
  badgeStatus: h,
  headingLevel: u = 2,
  muted: f = !1
}) {
  const m = u === 3 ? "h3" : "h2", g = [r, s].filter(Boolean), C = l ? Ue(l, a) : a;
  return /* @__PURE__ */ d("article", { className: f ? "lp-card lp-activity-card lp-card--muted is-coming-soon" : "lp-card lp-activity-card", "data-state": l || void 0, children: [
    i ? /* @__PURE__ */ n(
      Ae,
      {
        status: h || l || "planned",
        label: typeof a == "string" && a !== "Not started" ? a : void 0
      }
    ) : null,
    g.length ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: g.join(" · ") }) : null,
    /* @__PURE__ */ n(m, { children: e }),
    t ? /* @__PURE__ */ n("p", { children: t }) : null,
    /* @__PURE__ */ n("p", { className: "lp-card__meta", children: `Status: ${C}` }),
    c ? /* @__PURE__ */ n("div", { className: "lp-card__actions", children: /* @__PURE__ */ n("a", { className: "lp-button", href: c, children: o || yt(l) }) }) : null
  ] });
}
function bt(e, t) {
  return e.href ? e.href : e.path != null && t ? t(e.path) : e.path || void 0;
}
function Ct({ items: e = [], resolveHref: t }) {
  return e.length ? /* @__PURE__ */ n("nav", { className: "lp-breadcrumbs", "aria-label": "Breadcrumb", children: /* @__PURE__ */ n("ol", { className: "lp-breadcrumbs__list", children: e.map((r, s) => {
    const a = s === e.length - 1, l = bt(r, t);
    return /* @__PURE__ */ n("li", { children: a || !l ? /* @__PURE__ */ n("span", { "aria-current": "page", children: r.label }) : /* @__PURE__ */ n("a", { href: l, children: r.label }) }, `${r.label}-${s}`);
  }) }) }) : /* @__PURE__ */ n("nav", { className: "lp-breadcrumbs", "aria-label": "Breadcrumb", hidden: !0 });
}
const Nt = ["info", "success", "warning", "error"];
function kt({ tone: e = "info", title: t, message: r }) {
  const s = Nt.includes(e) ? e : "info";
  return /* @__PURE__ */ d(
    "aside",
    {
      className: `lp-callout lp-callout--${s}`,
      role: s === "error" ? "alert" : void 0,
      children: [
        t ? /* @__PURE__ */ n("strong", { children: t }) : null,
        r ? /* @__PURE__ */ n("p", { children: r }) : null
      ]
    }
  );
}
function _t({
  contextType: e = "assignment",
  heading: t = "Context",
  items: r = [],
  description: s = "",
  action: a
}) {
  const l = lt.includes(e) ? e : "assignment", c = `lp-context-${l}`;
  return /* @__PURE__ */ d(
    "section",
    {
      className: `lp-context-panel lp-panel lp-context-panel--${l}`,
      "aria-labelledby": c,
      "data-context-type": l,
      children: [
        /* @__PURE__ */ n("h2", { id: c, children: t }),
        r.length ? /* @__PURE__ */ n("dl", { className: "lp-meta-list", children: r.map((o) => /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ n("dt", { children: o.label }),
          /* @__PURE__ */ n("dd", { children: o.value })
        ] }, `${o.label}:${o.value}`)) }) : null,
        s ? /* @__PURE__ */ n("p", { children: s }) : null,
        a != null && a.label && (a != null && a.href) ? /* @__PURE__ */ n("p", { children: /* @__PURE__ */ n("a", { className: "lp-text-link", href: a.href, children: a.label }) }) : null
      ]
    }
  );
}
function Ve({
  heading: e = "Nothing to show yet",
  message: t = "Check again later.",
  action: r
}) {
  return /* @__PURE__ */ d("section", { className: "lp-empty-state", children: [
    /* @__PURE__ */ n("h2", { children: e }),
    /* @__PURE__ */ n("p", { children: t }),
    r != null && r.label && (r != null && r.href) ? /* @__PURE__ */ n("a", { className: "lp-button", href: r.href, children: r.label }) : null
  ] });
}
function Lr({
  heading: e = "There is a problem",
  message: t = "Try again."
}) {
  return /* @__PURE__ */ d("section", { className: "lp-error-banner", role: "alert", tabIndex: -1, children: [
    /* @__PURE__ */ n("h2", { children: e }),
    /* @__PURE__ */ n("p", { children: t })
  ] });
}
function wt({
  items: e,
  currentId: t = "home",
  currentIds: r = [],
  brandTitle: s,
  brandTagline: a,
  homeHref: l,
  theme: c = null,
  actions: o,
  listId: i
}) {
  const h = Le(), u = i || `lp-navigation-list-${h}`, [f, m] = I(!1), g = new Set([t, ...r].filter(Boolean)), C = e.find((y) => y.id === "home" && y.enabled !== !1), S = e.filter((y) => y.enabled !== !1);
  fe(() => {
    function y(T) {
      T.key === "Escape" && m(!1);
    }
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, []);
  function v(y) {
    if (y.key === "Escape") {
      m(!1);
      const T = y.currentTarget.querySelector(".lp-navigation__toggle");
      T == null || T.focus();
    }
  }
  return /* @__PURE__ */ n("nav", { className: "lp-navigation", "aria-label": "Main navigation", onKeyDown: v, children: /* @__PURE__ */ d("div", { className: "lp-navigation__bar", children: [
    /* @__PURE__ */ d("a", { className: "lp-navigation__brand", href: l || (C == null ? void 0 : C.path) || "./", children: [
      /* @__PURE__ */ n("span", { className: "lp-navigation__brand-title", children: s }),
      a ? /* @__PURE__ */ n("span", { className: "lp-navigation__brand-tagline", children: a }) : null
    ] }),
    /* @__PURE__ */ n(
      "button",
      {
        className: "lp-button lp-button--secondary lp-navigation__toggle",
        type: "button",
        "aria-expanded": f,
        "aria-controls": u,
        "aria-label": f ? "Close main menu" : "Open main menu",
        onClick: () => m((y) => !y),
        children: "Menu"
      }
    ),
    /* @__PURE__ */ n(
      "ul",
      {
        className: "lp-navigation__list",
        id: u,
        "data-open": f ? "true" : "false",
        children: S.map((y) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          "a",
          {
            className: "lp-navigation__link",
            href: y.path,
            "aria-current": g.has(y.id) ? "page" : void 0,
            onClick: () => m(!1),
            children: y.label
          }
        ) }, y.id))
      }
    ),
    c ? /* @__PURE__ */ d("label", { className: "lp-theme-control", children: [
      "Theme",
      /* @__PURE__ */ n(
        "select",
        {
          "aria-label": "Theme preference",
          value: c.preference,
          onChange: (y) => c.onChange(y.target.value),
          children: c.modes.map((y) => /* @__PURE__ */ n("option", { value: y, children: y[0].toUpperCase() + y.slice(1) }, y))
        }
      )
    ] }) : null,
    o ? /* @__PURE__ */ n("div", { className: "lp-navigation__actions", children: o }) : null
  ] }) });
}
function Pr({
  brandTitle: e,
  brandTagline: t,
  navigation: r,
  currentId: s = "home",
  currentIds: a = [],
  theme: l = null,
  actions: c,
  breadcrumbs: o,
  resolveHref: i,
  pageHeader: h,
  footer: u,
  learnerHeader: f,
  notice: m,
  skipLabel: g = "Skip to main content",
  mainId: C = "main-content",
  children: S
}) {
  const v = u && typeof u == "object" && "lines" in u ? u.lines.map((y) => /* @__PURE__ */ n("p", { children: y }, y)) : u;
  return /* @__PURE__ */ d("div", { className: "lp-shell", children: [
    /* @__PURE__ */ n("a", { className: "lp-skip-link skip-link", href: `#${C}`, children: g }),
    /* @__PURE__ */ n("header", { className: "lp-shell__banner", role: "banner", children: /* @__PURE__ */ n(
      wt,
      {
        items: r,
        currentId: s,
        currentIds: a,
        brandTitle: e,
        brandTagline: t,
        theme: l,
        actions: c
      }
    ) }),
    /* @__PURE__ */ n("div", { className: "lp-shell__learner", children: f }),
    m,
    o ? /* @__PURE__ */ n(Ct, { items: o, resolveHref: i }) : null,
    h != null && h.title ? /* @__PURE__ */ d("div", { className: "lp-page-header page-header", children: [
      /* @__PURE__ */ n("h1", { children: h.title }),
      h.subtitle ? /* @__PURE__ */ n("p", { className: "lp-page-header__subtitle", children: h.subtitle }) : null
    ] }) : null,
    /* @__PURE__ */ n("main", { id: C, className: "lp-shell__main site-main", tabIndex: -1, children: S }),
    /* @__PURE__ */ n("footer", { className: "lp-shell__footer site-footer", role: "contentinfo", children: v })
  ] });
}
function Rr({
  learner: e,
  hubName: t,
  accountHref: r = "./account/",
  onSignOut: s
}) {
  return e ? /* @__PURE__ */ d("section", { className: "lp-learner-header", "aria-label": "Learner account", children: [
    /* @__PURE__ */ d("dl", { className: "lp-learner-header__details", children: [
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ n("dt", { children: "Learner" }),
        /* @__PURE__ */ n("dd", { children: e.fullName || e.displayName || "Learner" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ n("dt", { children: "Year group" }),
        /* @__PURE__ */ n("dd", { children: e.yearGroup || e.academicYear || "Not set" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ n("dt", { children: "Email" }),
        /* @__PURE__ */ n("dd", { children: e.contactEmail || "Not set" })
      ] }),
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ n("dt", { children: "Current hub" }),
        /* @__PURE__ */ n("dd", { children: t })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: "lp-learner-header__actions", children: [
      /* @__PURE__ */ n("a", { href: r, children: "Account" }),
      s ? /* @__PURE__ */ n("button", { className: "lp-button lp-button--secondary", type: "button", onClick: () => {
        s();
      }, children: "Sign out" }) : null
    ] })
  ] }) : /* @__PURE__ */ n("section", { className: "lp-learner-header", "aria-label": "Learner account", hidden: !0 });
}
function St({ id: e, title: t }) {
  const r = [e, t].filter(Boolean).join(" ") || "Learning outcome";
  return /* @__PURE__ */ n("span", { className: "lp-outcome-badge", children: r });
}
function Fr({ message: e = "Loading…" }) {
  return /* @__PURE__ */ d("div", { className: "lp-loading", role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ n("span", { className: "lp-loading__spinner", "aria-hidden": "true" }),
    /* @__PURE__ */ n("span", { children: e })
  ] });
}
function At({
  title: e = "Progress",
  completed: t = 0,
  total: r = 0,
  description: s = ""
}) {
  const a = Math.max(0, Number(r) || 0), l = Math.min(a, Math.max(0, Number(t) || 0)), c = a ? Math.round(l / a * 100) : 0;
  return /* @__PURE__ */ d("article", { className: "lp-card lp-progress-card", children: [
    /* @__PURE__ */ n("h2", { children: e }),
    s ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: s }) : null,
    /* @__PURE__ */ n(
      "progress",
      {
        className: "lp-progress",
        max: a || 1,
        value: l,
        "aria-label": `${c}% complete`
      }
    ),
    /* @__PURE__ */ n("p", { children: `${l} of ${a} complete (${c}%)` })
  ] });
}
function It({
  id: e,
  title: t,
  kind: r = "session",
  summary: s = "",
  defaultOpen: a = !1,
  meta: l,
  children: c
}) {
  const o = mt(r) ? r : "session", i = Fe[o];
  return /* @__PURE__ */ d("details", { className: "lp-session lp-panel", id: e, "data-kind": o, open: a, children: [
    /* @__PURE__ */ n("summary", { className: "lp-session__summary", children: /* @__PURE__ */ d("span", { className: "lp-session__text", children: [
      /* @__PURE__ */ n("h2", { className: "lp-session__heading", children: t || i }),
      /* @__PURE__ */ n("span", { className: "lp-session__meta", children: l || i })
    ] }) }),
    /* @__PURE__ */ d("div", { className: "lp-session__content", children: [
      s ? /* @__PURE__ */ n("p", { className: "lp-panel-note", children: s }) : null,
      /* @__PURE__ */ n("div", { className: "lp-activity-list", children: c })
    ] })
  ] });
}
function Tt({
  teachingWeek: e,
  title: t = "",
  subtitle: r = "",
  status: s,
  learningOutcomes: a = [],
  headingLevel: l = 1,
  showTitle: c = !0
}) {
  const o = e ? `Week ${e}${t ? `: ${t}` : ""}` : t || "Week";
  return /* @__PURE__ */ d("header", { className: "lp-week-header", children: [
    s ? /* @__PURE__ */ n(Ae, { status: s }) : null,
    c ? /* @__PURE__ */ n(l === 2 ? "h2" : "h1", { children: o }) : e ? /* @__PURE__ */ n("p", { className: "lp-week-header__kicker", children: `Teaching week ${e}` }) : null,
    r ? /* @__PURE__ */ n("p", { className: "lp-week-header__subtitle", children: r }) : null,
    a.length ? /* @__PURE__ */ n("ul", { className: "lp-week-header__outcomes", children: a.map((h) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(St, { id: h.id, title: h.title }) }, h.id || h.title)) }) : null
  ] });
}
function Et({ previousWeek: e, nextWeek: t }) {
  return !(e != null && e.href) && !(t != null && t.href) ? null : /* @__PURE__ */ n("nav", { className: "lp-week-nav", "aria-label": "Week", children: /* @__PURE__ */ d("ul", { className: "lp-week-nav__list", children: [
    e != null && e.href ? /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n("a", { className: "lp-text-link", href: e.href, rel: "prev", children: e.label || "Previous week" }) }) : null,
    t != null && t.href ? /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n("a", { className: "lp-text-link", href: t.href, rel: "next", children: t.label || "Next week" }) }) : null
  ] }) });
}
function Mt({ html: e, className: t, ...r }) {
  const s = e == null ? "" : String(e);
  return at(s) ? /* @__PURE__ */ n("div", { className: t, "data-lp-html-rejected": "true", ...r }) : /* @__PURE__ */ n("div", { className: t, dangerouslySetInnerHTML: { __html: s }, ...r });
}
function $t(e) {
  if (e.meta) return e.meta;
  const t = (e.activities || []).length, r = `${t} ${t === 1 ? "activity" : "activities"}`, s = Fe[e.kind || "session"] || Fe.session;
  return e.kind && e.kind !== "session" ? `${s} · ${r}` : r;
}
function xt(e, t) {
  return "html" in e && e.html ? /* @__PURE__ */ n(
    Mt,
    {
      className: "lp-activity-html",
      html: e.html
    },
    t
  ) : "children" in e && e.children ? /* @__PURE__ */ n("div", { children: e.children }, t) : /* @__PURE__ */ n(vt, { ...e }, t);
}
function Or({
  week: e = {},
  learningOutcomes: t = [],
  context: r = null,
  sessions: s = [],
  progress: a = null,
  previousWeek: l,
  nextWeek: c,
  features: o = {},
  renderActivity: i
}) {
  const h = dt(o), u = (r == null ? void 0 : r.type) || (r == null ? void 0 : r.contextType), f = s.filter((g) => !(h.showIndependentStudy === !1 && pt(g.kind))), m = i || xt;
  return /* @__PURE__ */ d("div", { className: "lp-week", "data-week": e.id || void 0, children: [
    /* @__PURE__ */ n(
      Tt,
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
    r && ut(h, u) ? /* @__PURE__ */ n(
      _t,
      {
        contextType: u,
        heading: r.heading,
        items: r.items,
        description: r.description,
        action: r.action
      }
    ) : null,
    f.length ? f.map((g) => /* @__PURE__ */ n(
      It,
      {
        id: g.id,
        title: g.title,
        kind: g.kind,
        summary: g.summary,
        defaultOpen: g.defaultOpen,
        meta: $t(g),
        children: (g.activities || []).map((C, S) => m(C, S))
      },
      g.id || g.title
    )) : /* @__PURE__ */ n(
      Ve,
      {
        heading: "Planned teaching week",
        message: e.emptyMessage || "Detailed session activities for this week have not been added yet.",
        action: e.emptyAction
      }
    ),
    h.showProgress && a ? /* @__PURE__ */ n(At, { ...a }) : null,
    /* @__PURE__ */ n(Et, { previousWeek: l, nextWeek: c })
  ] });
}
const ye = {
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
function Ge(e) {
  return ct(Be(e));
}
function Lt(e) {
  const t = e.toLowerCase();
  return t === "planned" ? {
    heading: ye.plannedHeading,
    message: ye.plannedMessage
  } : t === "archived" ? {
    heading: ye.archivedHeading,
    message: ye.archivedMessage
  } : {
    heading: ye.inaccessibleHeading,
    message: ye.inaccessibleMessage
  };
}
function Pt({ href: e, children: t, className: r }) {
  return /* @__PURE__ */ n("a", { className: r, href: e, children: t });
}
function qr({
  week: e,
  href: t,
  children: r,
  className: s = "lp-text-link",
  lockedClassName: a = "lp-week-access-link lp-week-access-link--locked",
  renderLink: l = Pt
}) {
  if (Ge(e))
    return l({ href: t, children: r, className: s });
  const c = Be(e);
  return /* @__PURE__ */ d("span", { className: a, "aria-disabled": "true", children: [
    /* @__PURE__ */ n("span", { className: "lp-week-access-link__label", children: r }),
    " ",
    /* @__PURE__ */ n(Ae, { status: c || "planned" })
  ] });
}
function Br({ week: e, children: t, fallback: r }) {
  if (Ge(e))
    return t;
  if (r != null)
    return r;
  const s = Be(e), a = Lt(s);
  return /* @__PURE__ */ d("div", { className: "lp-week-access-guard", children: [
    /* @__PURE__ */ n(Ae, { status: s || "planned" }),
    /* @__PURE__ */ n(Ve, { heading: a.heading, message: a.message })
  ] });
}
const Rt = ["neutral", "correct", "incorrect", "informative", "hint"], Ft = {
  neutral: { tone: "info", label: "Feedback" },
  correct: { tone: "success", label: "Correct" },
  incorrect: { tone: "error", label: "Incorrect" },
  informative: { tone: "info", label: "Information" },
  hint: { tone: "warning", label: "Hint" }
};
function be({
  state: e = "neutral",
  title: t,
  message: r
}) {
  const s = Rt.includes(e) ? e : "neutral", a = Ft[s];
  return !r && !t ? null : /* @__PURE__ */ n("div", { className: "lp-feedback", "data-lp-feedback-state": s, "data-lp-feedback": !0, children: /* @__PURE__ */ n(kt, { tone: a.tone, title: t || a.label, message: r }) });
}
const Oe = "Your answer could not be checked. Please try again.", Ot = "Submitted – awaiting review.";
function ge(e) {
  return typeof e == "function";
}
function Pe(e) {
  if (e && typeof e == "object" && "learnerMessage" in e) {
    const t = String(e.learnerMessage || "").trim();
    if (t) return t;
  }
  return Oe;
}
function ze() {
  return async () => {
    throw Object.assign(new Error(Oe), {
      code: "MARKING_UNAVAILABLE",
      learnerMessage: Oe
    });
  };
}
function Ce(e) {
  return !e.checked || e.serverCanRetry === !1 ? !1 : e.serverCanRetry === !0 ? !0 : e.localRetry && (typeof e.localMaxAttempts != "number" || e.attempts < e.localMaxAttempts);
}
function Ie(e, t, r) {
  return !!(e && t && !ge(r));
}
function Te(e, t, r = "Your response has been recorded.") {
  return e.requiresReview || e.status === "review" ? {
    status: "informative",
    message: Ot,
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
const we = "Your answer was recorded.";
function xe(e) {
  if (!e.checked || !e.hasResponse) return null;
  const t = e.requiresReview === !0 || e.status === "review", r = Te(
    {
      completed: !0,
      correct: t ? null : e.correct ?? null,
      requiresReview: t,
      status: t ? "review" : e.status
    },
    e.feedback,
    e.recordedMessage || we
  );
  return {
    status: r.status,
    message: r.message,
    serverCorrect: r.correct
  };
}
function Ne(e, t, r) {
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
async function je(e, t, r, s = "Your response has been recorded.") {
  try {
    return {
      ok: !0,
      marked: Te(await e(t), r, s)
    };
  } catch (a) {
    return { ok: !1, message: Pe(a) };
  }
}
const qt = /^(correctOptionId|correctCategoryId|correctValues|answerKey|markScheme|modelAnswer|correctOptions|correctOrder|spec)$/;
function qe(e) {
  if (Array.isArray(e)) return e.map(qe);
  if (!e || typeof e != "object") return e;
  const t = {};
  for (const [r, s] of Object.entries(e))
    qt.test(r) || r === "correct" && s && typeof s == "object" || (t[r] = qe(s));
  return t;
}
function Bt(e) {
  return qe(e);
}
function jt(e, t) {
  if (!e || typeof e != "object") return;
  const r = e.marking;
  if (!r || typeof r.markBlock != "function")
    return ze();
  const s = r.markBlock;
  return (a) => s({
    activityKey: t.id,
    activityVersion: a.activityVersion,
    block: Bt(a.block),
    responses: a.responses,
    sourcePage: typeof window < "u" ? window.location.pathname : void 0
  });
}
function Dt(e) {
  let t = 2166136261;
  for (let r = 0; r < e.length; r += 1)
    t ^= e.charCodeAt(r), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Yt(e) {
  let t = Dt(e) || 1;
  return () => {
    t |= 0, t = t + 1831565813 | 0;
    let r = Math.imul(t ^ t >>> 15, 1 | t);
    return r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r, ((r ^ r >>> 14) >>> 0) / 4294967296;
  };
}
function Ht(e, t) {
  const r = e.slice();
  if (r.length < 2) return r;
  const s = Yt(t);
  for (let a = r.length - 1; a > 0; a -= 1) {
    const l = Math.floor(s() * (a + 1)), c = r[a];
    r[a] = r[l], r[l] = c;
  }
  return r;
}
function We(e) {
  const t = [
    e.activityId,
    e.activityVersion,
    e.questionId,
    e.blockId,
    e.shuffleSalt
  ].map((r) => r == null ? "" : String(r).trim()).filter(Boolean);
  return t.length ? t.join("|") : "default";
}
function Ee(e, t, r = "default") {
  return !t || e.length < 2 ? e.slice() : Ht(e, r);
}
function Me(e) {
  const t = !!(e.initialChecked && e.hasResponse), r = xe({
    checked: t,
    hasResponse: e.hasResponse,
    correct: e.initialCorrect,
    requiresReview: e.initialRequiresReview,
    status: e.initialStatus,
    feedback: e.feedback,
    recordedMessage: we
  }), s = Se("idle"), [a, l] = I((r == null ? void 0 : r.status) || "neutral"), [c, o] = I((r == null ? void 0 : r.message) || ""), [i, h] = I((r == null ? void 0 : r.serverCorrect) ?? null), [u, f] = I(e.initialCanRetry);
  return fe(() => {
    if (s.current === "live" || s.current === "retry" || !e.initialChecked || !e.hasResponse) return;
    const m = xe({
      checked: !0,
      hasResponse: !0,
      correct: e.initialCorrect,
      requiresReview: e.initialRequiresReview,
      status: e.initialStatus,
      feedback: e.feedback,
      recordedMessage: we
    });
    m && (l(m.status), o(m.message), h(m.serverCorrect), typeof e.initialCanRetry == "boolean" && f(e.initialCanRetry), (m.status === "correct" || m.status === "incorrect" || m.status === "informative") && (s.current = "restored"));
  }, [
    e.feedback,
    e.hasResponse,
    e.initialCanRetry,
    e.initialChecked,
    e.initialCorrect,
    e.initialRequiresReview,
    e.initialStatus
  ]), {
    status: a,
    message: c,
    serverCorrect: i,
    serverCanRetry: u,
    setStatus: l,
    setMessage: o,
    setServerCorrect: h,
    setServerCanRetry: f,
    markLive: () => {
      s.current = "live";
    },
    markRetry: () => {
      s.current = "retry";
    }
  };
}
function Re(e) {
  return e == null ? !1 : typeof e == "string" || Array.isArray(e) ? e.length > 0 : typeof e == "object" ? Object.keys(e).length > 0 : !0;
}
function De(e, t) {
  const [r, s] = I(Re(e) ? e : t), a = Se(Re(e));
  return fe(() => {
    if (Re(e)) {
      a.current = !0, s(e);
      return;
    }
    a.current && (a.current = !1, s(t));
  }, [t, e]), [r, s];
}
function ke(e, t) {
  const [r, s] = I(!!(e && t));
  return fe(() => {
    if (e && t) {
      s(!0);
      return;
    }
    (e === !1 || !t) && s(!1);
  }, [t, e]), [r, s];
}
function _e(e) {
  return e.label || e.text || e.id;
}
function Kt(e, t, r, s, a, l, c, o) {
  if (!r) return "Placed";
  if (l) {
    const i = c == null ? void 0 : c.find((h) => h.itemId === e);
    return (i == null ? void 0 : i.correct) === !0 ? "Correct" : (i == null ? void 0 : i.correct) === !1 ? "Incorrect" : o || i != null && i.requiresReview ? "Recorded" : "Placed";
  }
  return s ? a[e] === t ? "Correct" : "Incorrect" : "Placed";
}
function Ut({
  id: e = "classification",
  title: t,
  prompt: r,
  instructions: s,
  items: a,
  categories: l,
  feedback: c,
  formative: o = !0,
  retry: i = !0,
  shuffle: h = !1,
  shuffleSeed: u,
  maxAttempts: f,
  initialAssignments: m = {},
  initialChecked: g = !1,
  initialCorrect: C,
  initialCanRetry: S,
  onMarkResponse: v,
  onResult: y
}) {
  const T = pe(
    () => Ee(a, h, u || e),
    [a, h, u, e]
  ), [k, F] = De(m, {}), [O, U] = I(null), [G, V] = I(0), z = a.length > 0 && a.every((p) => m[p.id]), [E, L] = ke(g, z), [W, X] = I(!1), K = a.length > 0 && a.every((p) => k[p.id]), {
    status: ae,
    message: M,
    serverCanRetry: Z,
    setStatus: D,
    setMessage: se,
    setServerCorrect: ce,
    setServerCanRetry: J,
    markLive: Y,
    markRetry: q
  } = Me({
    initialChecked: g,
    hasResponse: K,
    initialCorrect: C,
    initialCanRetry: S,
    feedback: c
  }), [j, Q] = I(), [ee, re] = I(!1), le = Object.fromEntries(
    a.filter((p) => p.correctCategoryId).map((p) => [p.id, p.correctCategoryId])
  ), N = ge(v), B = Ie(o, Object.keys(le).length > 0, v), b = E || W, $ = Ce({
    checked: E,
    localRetry: i,
    localMaxAttempts: f,
    attempts: G,
    serverCanRetry: Z
  }), A = T.filter((p) => !k[p.id]), H = T.find((p) => p.id === O);
  function te(p) {
    y == null || y(p);
  }
  function P(p, R) {
    F((w) => ({ ...w, [p]: R })), U(null);
  }
  function x(p) {
    U((R) => R === p ? null : p);
  }
  function oe(p) {
    O && P(O, p);
  }
  function _(p) {
    F((R) => {
      const w = { ...R };
      return delete w[p], w;
    }), U(null);
  }
  async function ie() {
    if (W) return;
    if (!a.every((de) => k[de.id])) {
      D("informative"), se("Place every item in a category before checking.");
      return;
    }
    const R = G + 1, w = { ...k };
    if (N && v) {
      X(!0), D("informative"), se("Checking your answer…");
      try {
        const de = Te(
          await v(w),
          c,
          "Your categories have been recorded."
        );
        Y(), V(R), L(!0), Q(de.itemResults), re(de.requiresReview), ce(de.correct), J(de.canRetry), D(de.status), se(de.message), te(Ne(de, R, w));
      } catch (de) {
        L(!1), Q(void 0), re(!1), ce(null), J(!1), D("informative"), se(Pe(de)), te({
          completed: !1,
          correct: null,
          attempts: R,
          responses: w,
          status: "error"
        });
      } finally {
        X(!1);
      }
      return;
    }
    const ue = B ? a.filter((de) => k[de.id] === le[de.id]).length : 0, he = B ? ue === a.length : null;
    Y(), V(R), L(!0), Q(void 0), re(!1), ce(null), D(he === !0 ? "correct" : he === !1 ? "incorrect" : "informative"), se(B ? he ? (c == null ? void 0 : c.correct) || "Those items match the expected categories." : (c == null ? void 0 : c.incorrect) || "Check the categories and try again." : "Your categories have been recorded."), te({
      completed: !0,
      correct: he,
      score: B ? { correct: ue, total: a.length } : void 0,
      attempts: R,
      responses: w
    });
  }
  function ne() {
    q(), F({}), U(null), L(!1), X(!1), Q(void 0), re(!1), ce(null), J(void 0), D("neutral"), se(""), te({ completed: !1, correct: null, attempts: G, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "classification",
      "data-lp-block-id": e,
      "aria-busy": W || void 0,
      children: [
        t ? /* @__PURE__ */ n("h3", { children: t }) : null,
        s ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ n("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: H ? `Selected: ${_e(H)}. Choose a category.` : "Select an item, then select a category. More than one item can share a category." }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: b, children: [
          /* @__PURE__ */ n("legend", { children: r }),
          /* @__PURE__ */ n("p", { className: "lp-card__meta", children: "Items" }),
          /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
            A.map((p) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: "lp-button lp-button--secondary",
                "aria-pressed": O === p.id,
                onClick: () => x(p.id),
                children: [
                  _e(p),
                  O === p.id ? " (selected)" : ""
                ]
              },
              p.id
            )),
            A.length === 0 ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: "All items placed." }) : null
          ] }),
          /* @__PURE__ */ n("div", { className: "lp-card-grid", children: l.map((p) => {
            const R = T.filter((w) => k[w.id] === p.id);
            return /* @__PURE__ */ d("div", { className: "lp-card", children: [
              /* @__PURE__ */ n("p", { children: /* @__PURE__ */ n("strong", { children: p.label }) }),
              /* @__PURE__ */ n("ul", { className: "lp-activity-list", children: R.map((w) => {
                const ue = Kt(
                  w.id,
                  p.id,
                  E,
                  B,
                  le,
                  N,
                  j,
                  ee
                );
                return /* @__PURE__ */ n("li", { children: /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    onClick: () => _(w.id),
                    children: [
                      _e(w),
                      " · ",
                      ue,
                      b ? "" : " · Return"
                    ]
                  }
                ) }, w.id);
              }) }),
              R.length === 0 ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: "No items yet" }) : null,
              /* @__PURE__ */ d(
                "button",
                {
                  type: "button",
                  className: "lp-button",
                  disabled: !O,
                  onClick: () => oe(p.id),
                  children: [
                    "Place in ",
                    _e(p)
                  ]
                }
              )
            ] }, p.id);
          }) }),
          /* @__PURE__ */ d("details", { children: [
            /* @__PURE__ */ n("summary", { children: "Use dropdown lists instead" }),
            T.map((p) => /* @__PURE__ */ d("p", { className: "lp-form__field", children: [
              /* @__PURE__ */ n("label", { htmlFor: `${e}-${p.id}`, children: _e(p) }),
              /* @__PURE__ */ d(
                "select",
                {
                  id: `${e}-${p.id}`,
                  "data-lp-item": p.id,
                  value: k[p.id] || "",
                  disabled: b,
                  onChange: (R) => {
                    const w = R.target.value;
                    F((ue) => {
                      const he = { ...ue };
                      return w ? he[p.id] = w : delete he[p.id], he;
                    }), U(null);
                  },
                  children: [
                    /* @__PURE__ */ n("option", { value: "", children: "Select a category" }),
                    l.map((R) => /* @__PURE__ */ n("option", { value: R.id, children: R.label }, R.id))
                  ]
                }
              )
            ] }, `list-${p.id}`))
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void ie(), disabled: b, children: W ? "Checking…" : "Check types" }),
          $ ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: ne, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: ae, message: M })
      ]
    }
  );
}
function He(e) {
  return !!(e && Object.keys(e).length);
}
function Xe(e = {}) {
  const [t, r] = I({ ...e }), [s, a] = I(null), l = Se(He(e));
  fe(() => {
    if (He(e)) {
      l.current = !0, r({ ...e });
      return;
    }
    l.current && (l.current = !1, r({}), a(null));
  }, [e]);
  const c = $e((u, f = t) => Object.keys(f).find((m) => f[m] === u) || null, [t]), o = $e((u) => {
    a((f) => f === u ? null : u);
  }, []), i = $e((u) => {
    if (!s) {
      const m = c(u);
      m && a(m);
      return;
    }
    const f = s;
    r((m) => {
      const g = { ...m }, C = Object.keys(g).find((S) => g[S] === u);
      return C && delete g[C], g[f] = u, g;
    }), a(null);
  }, [c, s]), h = $e(() => {
    r({}), a(null);
  }, []);
  return { placements: t, selectedItemId: s, selectItem: o, selectTarget: i, occupantOf: c, reset: h };
}
function Vt({
  id: e = "drag-drop",
  title: t,
  prompt: r,
  instructions: s,
  items: a,
  targets: l,
  correct: c = {},
  feedback: o,
  formative: i = !0,
  retry: h = !0,
  shuffle: u = !1,
  shuffleSeed: f,
  maxAttempts: m,
  initialPlacements: g = {},
  initialChecked: C = !1,
  initialCorrect: S,
  initialCanRetry: v,
  onMarkResponse: y,
  onResult: T
}) {
  var P;
  const k = pe(
    () => Ee(a, u, f || e),
    [a, u, f, e]
  ), { placements: F, selectedItemId: O, selectItem: U, selectTarget: G, occupantOf: V, reset: z } = Xe(g), [E, L] = I(0), W = a.length > 0 && a.every((x) => g[x.id]), [X, K] = ke(C, W), [ae, M] = I(!1), Z = a.length > 0 && a.every((x) => F[x.id]), {
    status: D,
    message: se,
    serverCanRetry: ce,
    setStatus: J,
    setMessage: Y,
    setServerCorrect: q,
    setServerCanRetry: j,
    markLive: Q,
    markRetry: ee
  } = Me({
    initialChecked: C,
    hasResponse: Z,
    initialCorrect: S,
    initialCanRetry: v,
    feedback: o
  }), re = ge(y), le = Ie(i, Object.keys(c).length > 0, y), N = X || ae, B = Ce({
    checked: X,
    localRetry: h,
    localMaxAttempts: m,
    attempts: E,
    serverCanRetry: ce
  }), b = k.filter((x) => !F[x.id]), $ = (P = k.find((x) => x.id === O)) == null ? void 0 : P.label;
  function A(x) {
    T == null || T(x);
  }
  async function H() {
    if (ae) return;
    if (!a.every((p) => F[p.id])) {
      J("informative"), Y("Place every item before checking.");
      return;
    }
    const oe = E + 1, _ = { ...F };
    if (re && y) {
      M(!0), J("informative"), Y("Checking your answer…");
      const p = await je(
        y,
        _,
        o,
        "Your placements have been recorded."
      );
      if (M(!1), !p.ok) {
        K(!1), q(null), j(!1), J("informative"), Y(p.message), A({ completed: !1, correct: null, attempts: oe, responses: _, status: "error" });
        return;
      }
      Q(), L(oe), K(!0), q(p.marked.correct), j(p.marked.canRetry), J(p.marked.status), Y(p.marked.message), A(Ne(p.marked, oe, _));
      return;
    }
    const ie = le ? a.filter((p) => F[p.id] === c[p.id]).length : 0, ne = le ? ie === a.length : null;
    Q(), L(oe), K(!0), q(null), J(ne === !0 ? "correct" : ne === !1 ? "incorrect" : "informative"), Y(le ? ne ? (o == null ? void 0 : o.correct) || "Those placements match the expected targets." : (o == null ? void 0 : o.incorrect) || "Check the targets and try again." : "Your placements have been recorded."), A({
      completed: !0,
      correct: ne,
      score: le ? { correct: ie, total: a.length } : void 0,
      attempts: oe,
      responses: _
    });
  }
  function te() {
    ee(), z(), K(!1), M(!1), q(null), j(void 0), J("neutral"), Y(""), A({ completed: !1, correct: null, attempts: E, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "drag-drop",
      "data-lp-block-id": e,
      "aria-busy": ae || void 0,
      children: [
        t ? /* @__PURE__ */ n("h3", { children: t }) : null,
        s ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ n("p", { children: r }),
        /* @__PURE__ */ n("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: $ ? `Selected: ${$}. Choose a target.` : "Select an item, then select a target to place it." }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: N, children: [
          /* @__PURE__ */ n("legend", { children: "Items" }),
          /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
            b.map((x) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: "lp-button lp-button--secondary",
                "aria-pressed": O === x.id,
                onClick: () => U(x.id),
                children: [
                  x.label,
                  O === x.id ? " (selected)" : ""
                ]
              },
              x.id
            )),
            b.length === 0 ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: "All items placed." }) : null
          ] })
        ] }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: N, children: [
          /* @__PURE__ */ n("legend", { children: "Targets" }),
          /* @__PURE__ */ n("div", { className: "lp-card-grid", children: l.map((x) => {
            const oe = V(x.id), _ = a.find((ne) => ne.id === oe), ie = X && le && oe && !re ? c[oe] === x.id ? "Correct" : "Incorrect" : _ ? "Placed" : "Empty";
            return /* @__PURE__ */ d("div", { className: "lp-card", children: [
              /* @__PURE__ */ n("p", { children: /* @__PURE__ */ n("strong", { children: x.label }) }),
              /* @__PURE__ */ d("p", { className: "lp-card__meta", children: [
                _ ? _.label : "No item yet",
                " · ",
                ie
              ] }),
              /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  className: "lp-button",
                  onClick: () => G(x.id),
                  children: _ ? `Place on ${x.label} (replace ${_.label})` : `Place on ${x.label}`
                }
              )
            ] }, x.id);
          }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void H(), disabled: N, children: ae ? "Checking…" : "Check placement" }),
          B ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: te, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: D, message: se })
      ]
    }
  );
}
function Gt({
  id: e = "option-cards",
  title: t,
  prompt: r,
  instructions: s,
  options: a,
  correctOptionId: l,
  feedback: c,
  formative: o = !0,
  retry: i = !0,
  shuffle: h = !1,
  shuffleSeed: u,
  maxAttempts: f,
  initialSelectedId: m,
  initialChecked: g = !1,
  initialCorrect: C,
  initialCanRetry: S,
  onMarkResponse: v,
  onResult: y
}) {
  const T = pe(
    () => Ee(a, h, u || e),
    [a, h, u, e]
  ), [k, F] = De(m || null, null), [O, U] = I(0), [G, V] = ke(g, !!m), [z, E] = I(!1), L = xe({
    checked: !!(g && m),
    hasResponse: !!m,
    correct: C,
    feedback: c,
    recordedMessage: we
  }), W = Se("idle"), [X, K] = I((L == null ? void 0 : L.status) || "neutral"), [ae, M] = I((L == null ? void 0 : L.message) || ""), [Z, D] = I((L == null ? void 0 : L.serverCorrect) ?? null), [se, ce] = I(S);
  fe(() => {
    if (W.current === "live" || W.current === "retry" || !g || !k) return;
    const N = xe({
      checked: !0,
      hasResponse: !0,
      correct: C,
      feedback: c,
      recordedMessage: we
    });
    N && (K(N.status), M(N.message), D(N.serverCorrect), typeof S == "boolean" && ce(S), (N.status === "correct" || N.status === "incorrect") && (W.current = "restored"));
  }, [c, S, g, C, k]);
  const J = ge(v), Y = Ie(o, !!l, v), q = `lp-option-cards-${e}`, j = G || z, Q = Ce({
    checked: G,
    localRetry: i,
    localMaxAttempts: f,
    attempts: O,
    serverCanRetry: se
  });
  function ee(N) {
    y == null || y(N);
  }
  async function re() {
    if (z) return;
    if (!k) {
      K("informative"), M("Choose an option before checking.");
      return;
    }
    const N = O + 1, B = { optionId: k };
    if (J && v) {
      E(!0), K("informative"), M("Checking your answer…");
      try {
        const A = Te(await v(B), c, "Your choice has been recorded.");
        W.current = "live", U(N), V(!0), D(A.correct), ce(A.canRetry), K(A.status), M(A.message), ee(Ne(A, N, B));
      } catch (A) {
        V(!1), D(null), ce(!1), K("informative"), M(Pe(A)), ee({
          completed: !1,
          correct: null,
          attempts: N,
          responses: B,
          status: "error"
        });
      } finally {
        E(!1);
      }
      return;
    }
    const b = Y ? k === l : null, $ = Y ? b ? (c == null ? void 0 : c.correct) || "That matches the expected option." : (c == null ? void 0 : c.incorrect) || "Check the options and try again." : "Your choice has been recorded.";
    U(N), V(!0), W.current = "live", D(null), K(b === !0 ? "correct" : b === !1 ? "incorrect" : "informative"), M($), ee({
      completed: !0,
      correct: b,
      score: Y ? { correct: b ? 1 : 0, total: 1 } : void 0,
      attempts: N,
      responses: B
    });
  }
  function le() {
    W.current = "retry", F(null), V(!1), E(!1), D(null), ce(void 0), K("neutral"), M(""), ee({
      completed: !1,
      correct: null,
      attempts: O,
      responses: { optionId: null }
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "option-cards",
      "data-lp-block-id": e,
      "aria-busy": z || void 0,
      children: [
        t ? /* @__PURE__ */ n("h3", { children: t }) : null,
        s ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: j, children: [
          /* @__PURE__ */ n("legend", { children: r }),
          /* @__PURE__ */ n("div", { className: "lp-card-grid", children: T.map((N) => {
            const B = k === N.id, H = G && Y && B || G && J && B && Z !== null ? (J ? Z === !0 : N.id === l) ? "Correct" : "Incorrect" : B ? "Selected" : "";
            return /* @__PURE__ */ d("label", { className: "lp-card lp-activity-card", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  type: "radio",
                  name: q,
                  value: N.id,
                  checked: B,
                  "data-lp-response": "",
                  onChange: () => F(N.id)
                }
              ),
              /* @__PURE__ */ d("span", { children: [
                /* @__PURE__ */ n("strong", { children: N.label }),
                N.description ? /* @__PURE__ */ d("span", { className: "lp-card__meta", children: [
                  " — ",
                  N.description
                ] }) : null
              ] }),
              N.imageSrc ? /* @__PURE__ */ n("img", { src: N.imageSrc, alt: N.imageAlt || N.label }) : null,
              H ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: H }) : null
            ] }, N.id);
          }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void re(), disabled: j, children: z ? "Checking…" : "Check answer" }),
          Q ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: le, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: X, message: ae })
      ]
    }
  );
}
function zt(e, t) {
  var o;
  const r = [], s = /\{([A-Za-z0-9_-]+)\}|_{3,}/g;
  let a = 0, l = 0, c;
  for (; (c = s.exec(e)) !== null; ) {
    c.index > a && r.push(e.slice(a, c.index));
    const i = c[1] || ((o = t[l]) == null ? void 0 : o.id) || `gap-${l + 1}`;
    l += 1, r.push({ gapId: i }), a = c.index + c[0].length;
  }
  return a < e.length && r.push(e.slice(a)), !r.some((i) => typeof i != "string") && t[0] && (r.push(" "), r.push({ gapId: t[0].id })), r;
}
function Wt(e, t, r) {
  if (!e || !Object.keys(e).length) return {};
  const s = new Set(t.map((o) => o.id)), a = new Set(r.map((o) => o.id)), l = Object.keys(e), c = Object.values(e).map(String);
  if (l.every((o) => a.has(o)) && c.every((o) => s.has(o)))
    return { ...e };
  if (l.every((o) => s.has(o)) && c.every((o) => a.has(o))) {
    const o = {};
    for (const [i, h] of Object.entries(e))
      o[String(h)] = i;
    return o;
  }
  return { ...e };
}
function Xt({
  id: e = "phrase-completion",
  title: t,
  prompt: r,
  instructions: s,
  gaps: a,
  options: l,
  correctOptionId: c,
  feedback: o,
  formative: i = !0,
  retry: h = !0,
  shuffle: u = !1,
  shuffleSeed: f,
  maxAttempts: m,
  initialPlacements: g = {},
  initialChecked: C = !1,
  initialCorrect: S,
  initialCanRetry: v,
  onMarkResponse: y,
  onResult: T
}) {
  var oe;
  const k = pe(() => a && a.length ? a : [{ id: "gap", label: "missing term", correctOptionId: c || void 0 }], [c, a]), F = pe(
    () => Ee(l, u, f || e),
    [l, u, f, e]
  ), O = pe(() => zt(r, k), [r, k]), U = pe(
    () => Wt(g, k, l),
    [g, l, k]
  ), { placements: G, selectedItemId: V, selectItem: z, selectTarget: E, occupantOf: L, reset: W } = Xe(U), [X, K] = I(0), [ae, M] = ke(C, Object.keys(U).length > 0), [Z, D] = I(!1), se = k.length > 0 && k.every((_) => !!L(_.id)), {
    status: ce,
    message: J,
    serverCanRetry: Y,
    setStatus: q,
    setMessage: j,
    setServerCorrect: Q,
    setServerCanRetry: ee,
    markLive: re,
    markRetry: le
  } = Me({
    initialChecked: C,
    hasResponse: se,
    initialCorrect: S,
    initialCanRetry: v,
    feedback: o
  }), N = Object.fromEntries(
    k.map((_) => [_.id, _.correctOptionId]).filter((_) => _[1])
  ), B = Ie(i, Object.keys(N).length > 0, y), b = ae || Z, $ = Ce({
    checked: ae,
    localRetry: h,
    localMaxAttempts: m,
    attempts: X,
    serverCanRetry: Y
  }), A = F.filter((_) => !G[_.id]), H = (oe = l.find((_) => _.id === V)) == null ? void 0 : oe.label;
  function te(_) {
    T == null || T(_);
  }
  async function P() {
    if (Z) return;
    if (!k.every((w) => L(w.id))) {
      q("informative"), j("Fill every blank before checking.");
      return;
    }
    const ie = X + 1, ne = {};
    if (k.forEach((w) => {
      const ue = L(w.id);
      ue && (ne[w.id] = ue);
    }), ge(y) && y) {
      D(!0), q("informative"), j("Checking your answer…");
      const w = await je(
        y,
        ne,
        o,
        "Your phrase has been recorded."
      );
      if (D(!1), !w.ok) {
        M(!1), Q(null), ee(!1), q("informative"), j(w.message), te({ completed: !1, correct: null, attempts: ie, responses: ne, status: "error" });
        return;
      }
      re(), K(ie), M(!0), Q(w.marked.correct), ee(w.marked.canRetry), q(w.marked.status), j(w.marked.message), te(Ne(w.marked, ie, ne));
      return;
    }
    const p = B ? k.filter((w) => ne[w.id] === N[w.id]).length : 0, R = B ? p === k.length : null;
    re(), K(ie), M(!0), Q(null), q(R === !0 ? "correct" : R === !1 ? "incorrect" : "informative"), j(B ? R ? (o == null ? void 0 : o.correct) || "That completes the phrase." : (o == null ? void 0 : o.incorrect) || "Check the missing words and try again." : "Your phrase has been recorded."), te({
      completed: !0,
      correct: R,
      score: B ? { correct: p, total: k.length } : void 0,
      attempts: ie,
      responses: ne
    });
  }
  function x() {
    le(), W(), M(!1), D(!1), Q(null), ee(void 0), q("neutral"), j(""), te({ completed: !1, correct: null, attempts: X, responses: {} });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "fill-gap",
      "data-lp-block-id": e,
      "aria-busy": Z || void 0,
      children: [
        t ? /* @__PURE__ */ n("h3", { children: t }) : null,
        s ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ n("p", { role: "status", "aria-live": "polite", className: "lp-card__meta", children: H ? `Selected: ${H}. Choose a blank.` : "Select a phrase, then select the blank." }),
        /* @__PURE__ */ n("p", { children: O.map((_, ie) => {
          if (typeof _ == "string") return /* @__PURE__ */ n("span", { children: _ }, `text-${ie}`);
          const ne = L(_.gapId), p = l.find((ue) => ue.id === ne), R = k.find((ue) => ue.id === _.gapId), w = ae && B && ne ? N[_.gapId] === ne ? "Correct" : "Incorrect" : p ? "Filled" : "Blank";
          return /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "lp-button lp-button--secondary",
              disabled: b,
              "aria-label": `${(R == null ? void 0 : R.label) || "blank"}: ${(p == null ? void 0 : p.label) || "empty"}. ${w}`,
              onClick: () => E(_.gapId),
              children: (p == null ? void 0 : p.label) || "______"
            },
            _.gapId
          );
        }) }),
        /* @__PURE__ */ d("fieldset", { className: "lp-fieldset", disabled: b, children: [
          /* @__PURE__ */ n("legend", { children: "Available phrases" }),
          /* @__PURE__ */ n("div", { className: "lp-card__actions", children: A.map((_) => /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: "lp-button",
              "aria-pressed": V === _.id,
              onClick: () => z(_.id),
              children: [
                _.label,
                V === _.id ? " (selected)" : ""
              ]
            },
            _.id
          )) })
        ] }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void P(), disabled: b, children: Z ? "Checking…" : "Check phrase" }),
          $ ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: x, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: ce, message: J })
      ]
    }
  );
}
function Zt({
  id: e = "sequence",
  title: t,
  prompt: r,
  instructions: s,
  items: a,
  correctOrder: l = [],
  feedback: c,
  formative: o = !0,
  retry: i = !0,
  shuffle: h = !1,
  shuffleSeed: u,
  maxAttempts: f,
  initialOrder: m,
  initialChecked: g = !1,
  initialCorrect: C,
  initialCanRetry: S,
  onMarkResponse: v,
  onResult: y
}) {
  const T = pe(
    () => Ee(a, h, u || e),
    [a, h, u, e]
  ), k = pe(() => {
    if (!Array.isArray(m) || !m.length) return T;
    const b = new Map(a.map((A) => [A.id, A])), $ = m.map((A) => b.get(A)).filter(Boolean);
    return $.length === a.length ? $ : T;
  }, [T, m, a]), [F, O] = I(k);
  fe(() => {
    !Array.isArray(m) || !m.length || O(k);
  }, [m, k]);
  const [U, G] = I(0), [V, z] = ke(g, !!(m != null && m.length)), [E, L] = I(!1), W = F.length > 0, {
    status: X,
    message: K,
    serverCanRetry: ae,
    setStatus: M,
    setMessage: Z,
    setServerCorrect: D,
    setServerCanRetry: se,
    markLive: ce,
    markRetry: J
  } = Me({
    initialChecked: g,
    hasResponse: W,
    initialCorrect: C,
    initialCanRetry: S,
    feedback: c
  }), Y = ge(v), q = Ie(o, l.length > 0, v), j = V || E, Q = Ce({
    checked: V,
    localRetry: i,
    localMaxAttempts: f,
    attempts: U,
    serverCanRetry: ae
  });
  function ee(b) {
    y == null || y(b);
  }
  function re(b, $) {
    const A = b + $;
    if (A < 0 || A >= F.length) return;
    const H = F.slice(), [te] = H.splice(b, 1);
    H.splice(A, 0, te), O(H);
  }
  function le(b, $) {
    j || (b.key === "ArrowUp" && (b.preventDefault(), re($, -1)), b.key === "ArrowDown" && (b.preventDefault(), re($, 1)));
  }
  async function N() {
    if (E) return;
    const b = U + 1, $ = F.map((P) => P.id), A = { itemIds: $ };
    if (Y && v) {
      L(!0), M("informative"), Z("Checking your answer…");
      const P = await je(
        v,
        A,
        c,
        "Your sequence has been recorded."
      );
      if (L(!1), !P.ok) {
        z(!1), D(null), se(!1), M("informative"), Z(P.message), ee({ completed: !1, correct: null, attempts: b, responses: A, status: "error" });
        return;
      }
      ce(), G(b), z(!0), D(P.marked.correct), se(P.marked.canRetry), M(P.marked.status), Z(P.marked.message), ee(Ne(P.marked, b, A));
      return;
    }
    const H = q ? $.filter((P, x) => P === l[x]).length : 0, te = q ? H === l.length && $.length === l.length : null;
    ce(), G(b), z(!0), D(null), M(te === !0 ? "correct" : te === !1 ? "incorrect" : "informative"), Z(q ? te ? (c == null ? void 0 : c.correct) || "That order matches the expected sequence." : (c == null ? void 0 : c.incorrect) || "Check the sequence and try again." : "Your sequence has been recorded."), ee({
      completed: !0,
      correct: te,
      score: q ? { correct: H, total: l.length } : void 0,
      attempts: b,
      responses: A
    });
  }
  function B() {
    J(), O(T), z(!1), L(!1), D(null), se(void 0), M("neutral"), Z(""), ee({
      completed: !1,
      correct: null,
      attempts: U,
      responses: { itemIds: T.map((b) => b.id) }
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive",
      "data-lp-block": "ordering",
      "data-lp-block-id": e,
      "aria-busy": E || void 0,
      children: [
        t ? /* @__PURE__ */ n("h3", { children: t }) : null,
        s ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: s }) : null,
        /* @__PURE__ */ n("p", { children: r }),
        /* @__PURE__ */ n("ol", { className: "lp-activity-list", children: F.map((b, $) => /* @__PURE__ */ d(
          "li",
          {
            className: "lp-card",
            tabIndex: j ? -1 : 0,
            "aria-label": `${b.label}, position ${$ + 1} of ${F.length}`,
            onKeyDown: (A) => le(A, $),
            children: [
              /* @__PURE__ */ n("p", { children: /* @__PURE__ */ d("strong", { children: [
                $ + 1,
                ". ",
                b.label
              ] }) }),
              /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    disabled: j || $ === 0,
                    onClick: () => re($, -1),
                    children: [
                      "Move ",
                      b.label,
                      " up"
                    ]
                  }
                ),
                /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    className: "lp-button lp-button--secondary",
                    disabled: j || $ === F.length - 1,
                    onClick: () => re($, 1),
                    children: [
                      "Move ",
                      b.label,
                      " down"
                    ]
                  }
                )
              ] })
            ]
          },
          b.id
        )) }),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void N(), disabled: j, children: E ? "Checking…" : "Check order" }),
          Q ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: B, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: X, message: K })
      ]
    }
  );
}
function me(e) {
  return String(e || "").trim().toLowerCase().replace(/_/g, "-").replace(/\s+/g, "-");
}
function Jt(e) {
  var t;
  return (e == null ? void 0 : e.formative) === !0 || ((t = e == null ? void 0 : e.marking) == null ? void 0 : t.mode) === "formative-local";
}
function Qt(e) {
  return (e == null ? void 0 : e.retry) !== !1;
}
function er(e) {
  if (!e || e.length !== 2) return !1;
  const t = e.map((r) => String(r.label || "").trim().toLowerCase()).sort();
  return t[0] === "false" && t[1] === "true";
}
function tr(e, t) {
  if ((e == null ? void 0 : e.shuffle) === !1 || (e == null ? void 0 : e.randomise) === !1 || me((t == null ? void 0 : t.presentation) ?? (e == null ? void 0 : e.presentation)) === "true-false") return !1;
  const s = (t == null ? void 0 : t.options) ?? (e == null ? void 0 : e.options);
  return !er(s);
}
const rr = [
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
], Ye = 200, nr = 500;
function Ze(e, t) {
  const r = Number((e == null ? void 0 : e.minChars) || (e == null ? void 0 : e.minimumCharacters) || 0);
  return r > 0 ? r : t;
}
function Je(e) {
  return rr.includes(me(e));
}
function ve(e) {
  var t;
  return ((t = e.content) == null ? void 0 : t.questionId) || e.id;
}
function ar({
  id: e,
  prompt: t,
  placeholder: r,
  value: s,
  defaultValue: a = "",
  minChars: l,
  minimumCharacters: c,
  defaultMinChars: o = Ye,
  rows: i = 4,
  disabled: h = !1,
  hidePrompt: u = !1,
  onChange: f
}) {
  const m = Le(), g = e || m, C = Ze({ minChars: l, minimumCharacters: c }, o), S = typeof s == "string", [v, y] = I(String(a || "")), [T, k] = I(""), F = S ? s : v, O = F.trim().length, U = O >= C;
  function G(E) {
    S || y(E), f == null || f(E);
  }
  function V(E) {
    E.preventDefault(), k("Paste is disabled. Type your answer in your own words.");
  }
  function z(E) {
    E.preventDefault(), k("Dropping text is disabled. Type your answer in your own words.");
  }
  return /* @__PURE__ */ d("div", { className: "lp-form lp-learning-text-field", "data-lp-learning-text-field": "", children: [
    /* @__PURE__ */ d("label", { className: "lp-field", htmlFor: g, children: [
      u ? /* @__PURE__ */ n("span", { className: "lp-visually-hidden", children: t }) : /* @__PURE__ */ n("span", { className: "lp-field__label", children: t }),
      /* @__PURE__ */ n(
        "textarea",
        {
          id: g,
          className: "lp-textarea",
          "data-lp-response": "",
          "data-lp-min-chars": String(C),
          rows: i,
          value: F,
          placeholder: r,
          minLength: C,
          autoComplete: "off",
          disabled: h,
          "aria-describedby": `${g}-count ${g}-notice`,
          onChange: (E) => G(E.target.value),
          onPaste: V,
          onDrop: z
        }
      )
    ] }),
    /* @__PURE__ */ n(
      "p",
      {
        id: `${g}-count`,
        className: "lp-char-count",
        "data-lp-char-count": "",
        "data-lp-met": U ? "true" : "false",
        "aria-live": "polite",
        children: `${O} / ${C} characters minimum`
      }
    ),
    /* @__PURE__ */ n(
      "p",
      {
        id: `${g}-notice`,
        className: "lp-paste-notice",
        "data-lp-paste-notice": "",
        role: "status",
        children: T
      }
    )
  ] });
}
function sr(e, t) {
  return t > 0 ? `Write at least ${e} characters. You currently have ${t}.` : `Write at least ${e} characters before saving.`;
}
function Qe({
  id: e = "text-response",
  blockType: t = "short-response",
  title: r,
  prompt: s,
  instructions: a,
  guidance: l,
  placeholder: c,
  minChars: o,
  minimumCharacters: i,
  defaultMinChars: h = Ye,
  rows: u = 4,
  feedback: f,
  retry: m = !0,
  maxAttempts: g,
  initialResponse: C = "",
  initialChecked: S = !1,
  initialCorrect: v,
  initialRequiresReview: y,
  initialStatus: T,
  initialCanRetry: k,
  saveLabel: F = "Save response",
  onMarkResponse: O,
  onResult: U
}) {
  const G = Ze({ minChars: o, minimumCharacters: i }, h), [V, z] = De(String(C || ""), ""), [E, L] = I(0), [W, X] = ke(S, !!String(C || "").trim()), [K, ae] = I(!1), M = V.trim(), Z = M.length, D = Z >= G, {
    status: se,
    message: ce,
    serverCanRetry: J,
    setStatus: Y,
    setMessage: q,
    setServerCorrect: j,
    setServerCanRetry: Q,
    markLive: ee,
    markRetry: re
  } = Me({
    initialChecked: S,
    hasResponse: !!M,
    initialCorrect: v,
    initialRequiresReview: y,
    initialStatus: T,
    initialCanRetry: k,
    feedback: f
  }), le = ge(O), N = W || K, B = Ce({
    checked: W,
    localRetry: m,
    localMaxAttempts: g,
    attempts: E,
    serverCanRetry: J
  });
  function b(H) {
    U == null || U(H);
  }
  async function $() {
    if (K) return;
    if (!D) {
      Y("informative"), q(sr(G, Z));
      return;
    }
    const H = E + 1;
    if (le && O) {
      ae(!0), Y("informative"), q("Saving your response…");
      try {
        const P = Te(
          await O(M),
          f,
          l || "Your response has been recorded."
        );
        ee(), L(H), X(!0), j(P.correct), Q(P.canRetry), Y(P.status), q(P.requiresReview || P.correct !== null ? P.message : l || P.message), b(Ne(P, H, M));
      } catch (P) {
        X(!1), j(null), Q(!1), Y("informative"), q(Pe(P)), b({
          completed: !1,
          correct: null,
          attempts: H,
          responses: M,
          status: "error"
        });
      } finally {
        ae(!1);
      }
      return;
    }
    const te = l || (f == null ? void 0 : f.correct) || "Saved.";
    ee(), L(H), X(!0), j(null), Y("informative"), q(te), b({
      completed: !0,
      correct: null,
      attempts: H,
      responses: M
    });
  }
  function A() {
    re(), z(""), X(!1), ae(!1), j(null), Q(void 0), Y("neutral"), q(""), b({
      completed: !1,
      correct: null,
      attempts: E,
      responses: ""
    });
  }
  return /* @__PURE__ */ d(
    "section",
    {
      className: "lp-block lp-block--interactive lp-form",
      "data-lp-block": t,
      "data-lp-block-id": e,
      "aria-busy": K || void 0,
      children: [
        r ? /* @__PURE__ */ n("h3", { children: r }) : null,
        a ? /* @__PURE__ */ n("p", { className: "lp-instructions", children: a }) : null,
        /* @__PURE__ */ n(
          ar,
          {
            id: `${e}-field`,
            prompt: s,
            placeholder: c,
            value: V,
            minChars: o,
            minimumCharacters: i,
            defaultMinChars: h,
            rows: u,
            disabled: N,
            onChange: z
          }
        ),
        /* @__PURE__ */ d("div", { className: "lp-card__actions", children: [
          /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: () => void $(), disabled: N, children: K ? "Saving…" : F }),
          B ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: A, children: "Try again" }) : null
        ] }),
        /* @__PURE__ */ n(be, { state: se, message: ce })
      ]
    }
  );
}
function cr({
  rows: e = 4,
  ...t
}) {
  return /* @__PURE__ */ n(
    Qe,
    {
      ...t,
      blockType: "short-response",
      defaultMinChars: Ye,
      rows: e
    }
  );
}
function lr({
  rows: e = 6,
  ...t
}) {
  return /* @__PURE__ */ n(
    Qe,
    {
      ...t,
      blockType: "reflection",
      defaultMinChars: nr,
      rows: e
    }
  );
}
function or(e, t) {
  const r = e.content || {}, s = me(r.presentation);
  return {
    id: e.id,
    instructions: r.instructions,
    feedback: r.feedback,
    formative: Jt(r),
    retry: Qt(r),
    shuffle: tr(r, { presentation: s, options: r.options }),
    shuffleSeed: t,
    maxAttempts: r.maxAttempts
  };
}
function Ke(e) {
  return typeof e == "string" ? e : void 0;
}
function ir({
  block: e,
  shuffleSeed: t,
  initialResponse: r,
  initialChecked: s,
  initialResult: a,
  onMarkResponse: l,
  onResult: c
}) {
  const o = me(e.type), i = e.content || {}, h = me(i.presentation), u = or(
    e,
    t || We({ questionId: ve(e), blockId: e.id })
  ), f = (m) => c == null ? void 0 : c(m, e);
  if (o === "single-choice" || o === "option-cards" || h === "option-cards" || h === "true-false" || h === "picture-quiz")
    return /* @__PURE__ */ n(
      Gt,
      {
        ...u,
        prompt: i.prompt || "Choose an option",
        options: i.options || [],
        correctOptionId: i.correctOptionId,
        initialSelectedId: typeof r == "string" ? r : void 0,
        initialChecked: s,
        initialCorrect: a == null ? void 0 : a.correct,
        initialCanRetry: a == null ? void 0 : a.canRetry,
        onMarkResponse: l,
        onResult: f
      }
    );
  if (o === "classification") {
    const m = r && typeof r == "object" && !Array.isArray(r) ? r : void 0;
    return /* @__PURE__ */ n(
      Ut,
      {
        ...u,
        prompt: i.prompt || "Classify each item",
        items: i.items || [],
        categories: i.categories || [],
        initialAssignments: m,
        initialChecked: s,
        initialCorrect: a == null ? void 0 : a.correct,
        initialCanRetry: a == null ? void 0 : a.canRetry,
        onMarkResponse: l,
        onResult: f
      }
    );
  }
  return o === "drag-drop" ? /* @__PURE__ */ n(
    Vt,
    {
      ...u,
      prompt: i.prompt || "Place each item",
      items: i.items || [],
      targets: i.targets || [],
      correct: i.correct,
      initialPlacements: r && typeof r == "object" && !Array.isArray(r) ? r : void 0,
      initialChecked: s,
      initialCorrect: a == null ? void 0 : a.correct,
      initialCanRetry: a == null ? void 0 : a.canRetry,
      onMarkResponse: l,
      onResult: f
    }
  ) : o === "fill-gap" || o === "phrase-completion" ? /* @__PURE__ */ n(
    Xt,
    {
      ...u,
      prompt: i.prompt || "Complete the phrase",
      gaps: i.gaps,
      options: i.options || [],
      correctOptionId: i.correctOptionId,
      initialPlacements: r && typeof r == "object" && !Array.isArray(r) ? r : void 0,
      initialChecked: s,
      initialCorrect: a == null ? void 0 : a.correct,
      initialCanRetry: a == null ? void 0 : a.canRetry,
      onMarkResponse: l,
      onResult: f
    }
  ) : o === "ordering" || o === "sequence" ? /* @__PURE__ */ n(
    Zt,
    {
      ...u,
      prompt: i.prompt || "Put the items in order",
      items: i.items || [],
      correctOrder: i.correctOrder,
      initialOrder: Array.isArray(r) ? r : void 0,
      initialChecked: s,
      initialCorrect: a == null ? void 0 : a.correct,
      initialCanRetry: a == null ? void 0 : a.canRetry,
      onMarkResponse: l,
      onResult: f
    }
  ) : o === "short-response" ? /* @__PURE__ */ n(
    cr,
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
      initialResponse: Ke(r),
      initialChecked: s,
      initialCorrect: a == null ? void 0 : a.correct,
      initialRequiresReview: (a == null ? void 0 : a.status) === "review",
      initialStatus: a == null ? void 0 : a.status,
      initialCanRetry: a == null ? void 0 : a.canRetry,
      onMarkResponse: l,
      onResult: f
    }
  ) : o === "reflection" ? /* @__PURE__ */ n(
    lr,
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
      initialResponse: Ke(r),
      initialChecked: s,
      initialCorrect: a == null ? void 0 : a.correct,
      initialRequiresReview: (a == null ? void 0 : a.status) === "review",
      initialStatus: a == null ? void 0 : a.status,
      initialCanRetry: a == null ? void 0 : a.canRetry,
      onMarkResponse: l,
      onResult: f
    }
  ) : /* @__PURE__ */ d("p", { className: "lp-card__meta", "data-lp-block": o, children: [
    "This ",
    o || "unknown",
    " block is not part of the React activity catalogue yet."
  ] });
}
function dr(e, t, r, s) {
  if (s === "local") return r;
  const a = r || jt(e, t);
  return s === "server" && !a ? ze() : a;
}
function jr({
  activity: e,
  initialResponses: t = {},
  initialChecked: r = {},
  initialResults: s = {},
  renderFallback: a,
  platform: l,
  markingMode: c,
  shuffleSalt: o,
  onMarkResponse: i,
  onResult: h
}) {
  var C, S;
  const [u, f] = I(0), m = st(e) || void 0, g = dr(l, e, i, c);
  return /* @__PURE__ */ d(
    "article",
    {
      className: "lp-activity panel",
      "data-lp-activity": e.id,
      "data-lp-activity-version": m,
      children: [
        (C = e.metadata) != null && C.title ? /* @__PURE__ */ n("h3", { children: e.metadata.title }) : null,
        (S = e.metadata) != null && S.summary ? /* @__PURE__ */ n("p", { children: e.metadata.summary }) : null,
        /* @__PURE__ */ n("div", { className: "lp-activity-list", children: (e.blocks || []).map((v) => {
          if (Je(v.type)) {
            const y = We({
              activityId: e.id,
              activityVersion: m,
              questionId: ve(v),
              blockId: v.id,
              shuffleSalt: o
            });
            return /* @__PURE__ */ n(
              ir,
              {
                block: v,
                shuffleSeed: y,
                initialResponse: t[ve(v)],
                initialChecked: !!r[ve(v)],
                initialResult: s[ve(v)],
                onMarkResponse: g ? (T) => g({
                  activityId: e.id,
                  activityVersion: m || "",
                  block: v,
                  responses: T
                }) : void 0,
                onResult: h
              },
              v.id
            );
          }
          return a ? /* @__PURE__ */ n("div", { children: a(v) }, v.id) : /* @__PURE__ */ d("p", { className: "lp-card__meta", "data-lp-block": me(v.type), children: [
            "This ",
            me(v.type) || "unknown",
            " block is not part of the React activity catalogue yet."
          ] }, v.id);
        }) }, u),
        /* @__PURE__ */ d("div", { className: "lp-activity-actions", children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "lp-button lp-button--secondary",
              "data-lp-reset-activity": e.id,
              onClick: () => f((v) => v + 1),
              children: "Reset activity"
            }
          ),
          /* @__PURE__ */ n("p", { className: "lp-activity-status", "data-lp-activity-status": !0, role: "status", "aria-live": "polite" })
        ] })
      ]
    }
  );
}
function ur(e, t) {
  return typeof t == "number" && Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : e && e.total > 0 ? Math.min(1, Math.max(0, e.correct / e.total)) : 0;
}
function et({
  title: e,
  badge: t,
  subtitle: r,
  score: s,
  progress: a,
  completed: l = !0,
  attempts: c,
  message: o,
  showStatus: i = !0,
  showDisclaimer: h = !0,
  collapsed: u = !1
}) {
  const f = t || r, m = ur(s, a), g = Math.round(m * 100), C = l ? "Completed" : "In progress", S = s ? `${s.correct} / ${s.total}` : null, v = s ? `${s.correct} of ${s.total} correct` : null, y = typeof c == "number" ? `${c} ${c === 1 ? "attempt" : "attempts"}` : null;
  return /* @__PURE__ */ d(
    "div",
    {
      className: "lp-progress-summary",
      "data-lp-progress-summary": "",
      "data-lp-progress-collapsed": u ? "true" : "false",
      children: [
        e ? /* @__PURE__ */ n("p", { className: "lp-progress-summary__title", children: /* @__PURE__ */ n("strong", { children: e }) }) : null,
        i ? /* @__PURE__ */ n(Ae, { status: l ? "completed" : "progress", label: C }) : null,
        S ? /* @__PURE__ */ n(
          "p",
          {
            className: "lp-progress-summary__score",
            "data-lp-progress-score": "",
            "aria-label": v || void 0,
            children: S
          }
        ) : null,
        v ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: v }) : null,
        !u && f ? /* @__PURE__ */ n("p", { className: "lp-progress-summary__badge", "data-lp-progress-badge": "", children: /* @__PURE__ */ n("strong", { children: f }) }) : null,
        u ? null : /* @__PURE__ */ d(nt, { children: [
          /* @__PURE__ */ n(
            "progress",
            {
              className: "lp-progress",
              max: 100,
              value: g,
              "aria-label": `${g}% complete`
            }
          ),
          /* @__PURE__ */ d("p", { className: "lp-card__meta", children: [
            g,
            "% complete"
          ] }),
          y ? /* @__PURE__ */ n("p", { children: y }) : null,
          o ? /* @__PURE__ */ n("p", { children: o }) : null,
          h ? /* @__PURE__ */ n("p", { className: "lp-card__meta", children: "This summary is practice feedback, not an official mark." }) : null
        ] })
      ]
    }
  );
}
function pr(e, t) {
  if (e)
    try {
      t && !e.open && (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", "")), !t && e.open && (typeof e.close == "function" ? e.close() : e.removeAttribute("open"));
    } catch {
      t ? e.setAttribute("open", "") : e.removeAttribute("open");
    }
}
function Dr({
  open: e = !1,
  title: t = "Activity complete",
  completed: r = !0,
  score: s,
  badge: a,
  subtitle: l,
  progress: c,
  attempts: o,
  message: i,
  onClose: h,
  onReview: u,
  onNext: f,
  nextLabel: m = "Continue",
  reviewLabel: g = "Review"
}) {
  const C = Se(null), S = Le();
  return fe(() => {
    pr(C.current, e);
  }, [e]), e ? /* @__PURE__ */ d(
    "dialog",
    {
      ref: C,
      className: "lp-dialog",
      "aria-labelledby": S,
      onCancel: (v) => {
        v.preventDefault(), h == null || h();
      },
      children: [
        /* @__PURE__ */ d("header", { className: "lp-dialog__header", children: [
          /* @__PURE__ */ n("h2", { id: S, children: t }),
          /* @__PURE__ */ n(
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
          /* @__PURE__ */ n(
            et,
            {
              completed: r,
              score: s,
              badge: a,
              subtitle: l,
              progress: c,
              attempts: o,
              message: i
            }
          ),
          /* @__PURE__ */ d("div", { className: "lp-form__actions", children: [
            u ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button lp-button--secondary", onClick: u, children: g }) : null,
            f ? /* @__PURE__ */ n("button", { type: "button", className: "lp-button", onClick: f, children: m }) : null
          ] })
        ] })
      ]
    }
  ) : null;
}
const mr = (e) => ({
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
function Yr({
  collapsed: e,
  defaultCollapsed: t = !0,
  onCollapsedChange: r,
  expandLabel: s = "Show progress details",
  collapseLabel: a = "Hide progress details",
  ...l
}) {
  const [c, o] = I(t), i = typeof e == "boolean" ? e : c, h = Le(), u = l.title || "Practice progress";
  function f(m) {
    typeof e != "boolean" && o(m), r == null || r(m);
  }
  return /* @__PURE__ */ d(
    "aside",
    {
      className: "lp-card lp-practice-progress-panel",
      style: mr(i),
      "aria-label": u,
      "data-lp-practice-progress-panel": "",
      "data-lp-docked": "left",
      "data-lp-collapsed": i ? "true" : "false",
      children: [
        /* @__PURE__ */ n("div", { id: h, children: /* @__PURE__ */ n(et, { ...l, title: u, collapsed: i }) }),
        /* @__PURE__ */ n("div", { className: "lp-card__actions", style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "lp-button lp-button--secondary",
            "aria-expanded": !i,
            "aria-controls": h,
            onClick: () => f(!i),
            children: i ? s : a
          }
        ) })
      ]
    }
  );
}
const hr = {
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
}, fr = {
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
}, gr = {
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
}, yr = {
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
}, vr = {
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
}, br = {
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
}, Cr = {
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
}, Nr = {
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
}, Hr = [
  hr,
  fr,
  gr,
  yr,
  vr,
  br,
  Cr,
  Nr
];
function kr(e) {
  const t = me(e.type);
  return t === "single-choice" || t === "option-cards" || t === "classification" || t === "drag-drop" || t === "fill-gap" || t === "phrase-completion" || t === "ordering" || t === "sequence";
}
function _r(e) {
  return Je(e.type);
}
function wr(e) {
  return ((e == null ? void 0 : e.blocks) || []).filter((t) => _r(t)).map((t) => ve(t));
}
function tt(e, t) {
  const r = wr(e);
  return !r.length || !t ? !1 : r.every((s) => !!t[s]);
}
function Sr(e, t) {
  return tt(e, t);
}
function Kr(e, t) {
  let r = 0;
  for (const s of e)
    tt(s, t) && (r += 1);
  return r;
}
function Ur(e, t) {
  let r = 0;
  for (const s of e)
    s != null && s.id && Sr(s, t[s.id]) && (r += 1);
  return r;
}
function Vr(e, t) {
  return `${e} / ${t} ${t === 1 ? "activity" : "activities"} completed`;
}
function Gr(e) {
  if (!kr(e)) return 0;
  const t = me(e.type);
  return t === "classification" ? (e.content && e.content.items || []).length : t === "drag-drop" ? (e.content && e.content.items || []).length : t === "fill-gap" || t === "phrase-completion" ? (e.content && e.content.gaps || []).length || 1 : t === "ordering" || t === "sequence" ? (e.content && e.content.items || []).length : 1;
}
function zr() {
  return { completed: {}, scores: {} };
}
function Wr(e, t, r) {
  const s = { ...e.completed }, a = { ...e.scores };
  return r.completed ? (s[t] = !0, r.score && r.score.total > 0 && !r.requiresReview ? a[t] = r.score : delete a[t], { completed: s, scores: a }) : r.status === "error" ? e : (delete s[t], delete a[t], { completed: s, scores: a });
}
function Xr(e, t) {
  return t.length > 0 && t.every((r) => e.completed[r]);
}
function Zr(e, t) {
  var s;
  if (!e.completed) return !1;
  const r = ((s = e.score) == null ? void 0 : s.total) || 0;
  return t.complete || t.completedCount >= 2 || r >= 2;
}
function Jr(e, t) {
  const r = Object.values(e.completed).filter(Boolean).length, s = Object.values(e.scores).reduce(
    (l, c) => ({
      correct: l.correct + c.correct,
      total: l.total + c.total
    }),
    { correct: 0, total: 0 }
  ), a = Math.max(0, t.requiredBlocks);
  return {
    completedCount: r,
    requiredBlocks: a,
    completion: a > 0 ? Math.min(1, r / a) : 0,
    score: {
      correct: s.correct,
      total: Math.max(t.scorableTotal, s.total, 0)
    },
    complete: a > 0 && r >= a
  };
}
const rt = /* @__PURE__ */ new Set(["correct", "incorrect", "review", "recorded", "error"]);
function Ar(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, r = {
    correct: t.correct === !0 ? !0 : t.correct === !1 ? !1 : null
  };
  return typeof t.canRetry == "boolean" && (r.canRetry = t.canRetry), typeof t.status == "string" && rt.has(t.status) && (r.status = t.status), r;
}
function Qr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [r, s] of Object.entries(e)) {
    const a = Ar(s);
    a && (t[r] = a);
  }
  return t;
}
function en(e) {
  const t = typeof e.status == "string" && rt.has(e.status) ? e.status : e.requiresReview ? "review" : e.correct === !0 ? "correct" : e.correct === !1 ? "incorrect" : "recorded", r = {
    correct: e.correct === !0 ? !0 : e.correct === !1 ? !1 : null,
    status: t
  };
  return typeof e.canRetry == "boolean" && (r.canRetry = e.canRetry), r;
}
export {
  ir as ActivityBlock,
  vt as ActivityCard,
  Mt as AuthoredHtml,
  Ct as Breadcrumbs,
  lt as CONTEXT_TYPES,
  kt as Callout,
  Ut as Classification,
  Dr as CompletionModal,
  _t as ContextPanel,
  Vt as DragDrop,
  Ve as EmptyState,
  Lr as ErrorState,
  Rt as FEEDBACK_STATES,
  be as FeedbackPanel,
  Pr as HubShell,
  jr as InteractiveActivity,
  $r as LEARNER_ACTIVITY_STATES,
  Rr as LearnerHeader,
  St as LearningOutcomeBadge,
  ar as LearningTextField,
  Fr as LoadingState,
  wt as Navigation,
  Gt as OptionCards,
  Xt as PhraseCompletion,
  Yr as PracticeProgressPanel,
  At as ProgressCard,
  et as ProgressSummary,
  nr as REFLECTION_DEFAULT_MIN_CHARS,
  lr as Reflection,
  Oe as SERVER_CHECK_FAILED_MESSAGE,
  Ot as SERVER_REVIEW_MESSAGE,
  ot as SESSION_KINDS,
  Fe as SESSION_KIND_LABELS,
  Ye as SHORT_RESPONSE_DEFAULT_MIN_CHARS,
  xr as STATUS_TONES,
  Zt as Sequence,
  It as SessionSection,
  cr as ShortResponse,
  Ae as StatusBadge,
  Qe as TextResponse,
  ye as WEEK_ACCESS_COPY,
  it as WEEK_UI_FEATURES,
  Br as WeekAccessGuard,
  qr as WeekAccessLink,
  Tt as WeekHeader,
  Et as WeekNavigation,
  Or as WeekView,
  yt as activityActionLabel,
  Vr as activityProgressLabel,
  Jr as aggregatePracticeProgress,
  Wr as applyPracticeResult,
  Gr as catalogueBlockScorableTotal,
  wr as completableBlockIds,
  Ur as completedActivityCountFromCheckedDrafts,
  Kr as completedActivityCountFromState,
  jt as createMarkResponseHandler,
  Yt as createSeededRandom,
  Hr as demoCatalogueActivities,
  br as demoClassification,
  gr as demoDragDrop,
  hr as demoOptionCards,
  yr as demoPhraseCompletion,
  Nr as demoReflection,
  vr as demoSequence,
  Cr as demoShortResponse,
  fr as demoTrueFalse,
  zr as emptyPracticeProgress,
  Dt as hashSeed,
  Sr as isActivityCheckedComplete,
  tt as isActivityPracticeComplete,
  Je as isCatalogueReactType,
  _r as isCompletableReactBlock,
  pt as isIndependentKind,
  Zr as isPracticeCompletionCue,
  kr as isScorableReactBlock,
  mt as isSessionKind,
  Bt as learnerSafeBlock,
  Ar as learnerSafeCheckedResult,
  Qr as learnerSafeCheckedResults,
  en as learnerSafeResultFromActivityResult,
  er as looksLikeTrueFalseOptions,
  dt as mergeWeekUiFeatures,
  me as normaliseActivityType,
  We as presentationShuffleSeed,
  ve as questionIdFor,
  Ze as resolveMinChars,
  ur as resolveProgressFraction,
  Be as resolveWeekStatus,
  xe as restoredCheckedDisplay,
  Xr as scorableBlocksComplete,
  ut as shouldShowContext,
  tr as shouldShuffle,
  Ee as shuffled,
  Ht as stableShuffle,
  Ue as statusLabel,
  gt as statusTone,
  Me as useRestoredCheckedFeedback,
  Lt as weekAccessFallbackCopy,
  Ge as weekIsAccessible
};
//# sourceMappingURL=index.js.map
