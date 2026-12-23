/** Route transition (U3).
 *
 *  A Server Component on purpose. Next gives every navigation a fresh
 *  `template` instance, which is all a CSS animation needs to replay — so the
 *  fade-and-rise costs no client JS, no framer-motion mount per navigation, and
 *  no `useReducedMotion` subscription. The keyframes and the reduced-motion
 *  opt-out live in `globals.css` under `.page-enter`.
 *
 *  Lives inside each route group rather than at `[lang]/` so it wraps the page
 *  but not the group's layout: the header is `position: fixed` on desktop, and a
 *  transformed ancestor (the animation's `translateY`) would make it fixed to the
 *  wrapper instead of the viewport for the length of the animation.
 *  `(landing)/template.tsx` re-exports this one. */
export default function Template({ children }: { children: React.ReactNode }) {
    return <div className="page-enter">{children}</div>
}
