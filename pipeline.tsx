import { createRoot } from "react-dom/client"
import { AnimatedDot, PulsingDot } from "@/components/ui/ai-agent-pipeline"
import Demo from "./demo"

const demo = document.getElementById("demo")
if (demo) createRoot(demo).render(<Demo />)

const svg = document.querySelector<SVGSVGElement>(".diagram .connections")
const layer = svg?.querySelector<SVGGElement>(".signals")
if (svg && layer) {
  const paths = Array.from(svg.querySelectorAll("path"), p => p.getAttribute("d")!)
  const root = createRoot(layer)
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const timing = [[1.05,0],[1.65,.18],[1.7,.62],[1.85,.08],[1.15,.28],[1.9,.45],[.88,.18]]
  let visible = false
  let active = false
  function sync() {
    const play = visible && !document.hidden && !reduced.matches
    if (play === active) return
    active = play
    root.render(play ? <>
      {paths.map((path,i) => {
        const [duration,phase] = timing[i]
        const dots = i === 0 ? [[4,1],[3.1,.75],[2.4,.55],[1.9,.35]] : [[3.8,.95],[2.9,.68],[2.2,.42]]
        return dots.map(([size,opacity],j) =>
          <AnimatedDot key={i+"-"+j} path={path} size={size} opacity={opacity}
            color="#ffb200" duration={duration} delay={phase+duration*(j/dots.length-1)} />)
      })}
      {[426,438,450].map((cx,i) =>
        <PulsingDot key={cx} cx={cx} cy={324} color="#ffb200" duration={1.2} delay={i*.4} />)}
    </> : null)
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(svg)
  reduced.addEventListener("change",sync)
  document.addEventListener("visibilitychange",sync)
}
