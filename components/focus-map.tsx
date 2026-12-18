import { ArrowUpRight, Blocks, PanelsTopLeft, Terminal } from "lucide-react"

export function FocusMap() {
  return (
    <figure className="focus-map">
      <figcaption className="focus-map-caption">
        <span>Engineering focus</span>
        <span className="focus-map-key"><span /> Explore by area</span>
      </figcaption>
      <div className="focus-map-canvas">
        <svg className="focus-map-wiring" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
          <path className="focus-map-guide" d="M42 52H240M318 372H556M40 348H153V276M475 42v70h84" />
          <path className="focus-map-trace trace-app" d="M144 96H249L288 135V204H312" />
          <path className="focus-map-trace trace-tools" d="M312 204H394V258L448 312H474" />
          <path className="focus-map-pulse pulse-app" pathLength="100" d="M144 96H249L288 135V204H312" />
          <path className="focus-map-pulse pulse-tools" pathLength="100" d="M312 204H394V258L448 312H474" />
          <g className="focus-map-ports">
            <circle cx="42" cy="52" r="3" /><circle cx="240" cy="52" r="3" />
            <circle cx="40" cy="348" r="3" /><circle cx="153" cy="276" r="3" />
            <circle cx="475" cy="42" r="3" /><circle cx="559" cy="112" r="3" />
            <circle cx="318" cy="372" r="3" /><circle cx="556" cy="372" r="3" />
          </g>
        </svg>
        <a className="focus-node focus-node-app" href="#projects">
          <PanelsTopLeft aria-hidden="true" /><span>Applications</span><ArrowUpRight aria-hidden="true" />
        </a>
        <a className="focus-node focus-node-core" href="#about">
          <Terminal aria-hidden="true" /><span>Linux systems</span><ArrowUpRight aria-hidden="true" />
        </a>
        <a className="focus-node focus-node-tools" href="#skills">
          <Blocks aria-hidden="true" /><span>DevOps tools</span><ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}
