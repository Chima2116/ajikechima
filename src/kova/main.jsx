import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "./kova.css";

// Each demo mounts into <div data-kova-demo="name"> and loads only when it nears the viewport.
const DEMOS = {
  hero: lazy(() => import("./Hero")),
  challenges: lazy(() => import("./Challenges")),
  split: lazy(() => import("./SplitDemo")),
  contribute: lazy(() => import("./ContributeDemo")),
  nudge: lazy(() => import("./NudgeDemo")),
  invite: lazy(() => import("./InviteDemo")),
  approvals: lazy(() => import("./ApprovalDemo")),
  target: lazy(() => import("./TargetDemo")),
  notifications: lazy(() => import("./NotifDemo")),
};

function mount(el) {
  const Demo = DEMOS[el.dataset.kovaDemo];
  if (!Demo || el.dataset.mounted) return;
  el.dataset.mounted = "1";
  el.textContent = "";
  createRoot(el).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div style={{ minHeight: 360 }} aria-busy="true" />}><Demo /></Suspense>
      </MotionConfig>
    </StrictMode>
  );
}

const els = document.querySelectorAll("[data-kova-demo]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } }), { rootMargin: "600px 0px" });
  els.forEach((el) => io.observe(el));
} else els.forEach(mount);
