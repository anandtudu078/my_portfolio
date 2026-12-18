"use client";

import { useEffect, useRef, useState } from "react";
import { useMascotPreference } from "@/lib/mascot-preference";

const MASCOT_WIDTH = { doraemon: 68, shaun: 52 } as const;
const MASCOT_HEIGHT = { doraemon: 68, shaun: 52 } as const;
const MAX_SURFACE_DISTANCE = 240;
const TARGET_RANGE = 170;
const RUN_VELOCITY_THRESHOLD = 0.005;
const LINE_JUMP_THRESHOLD = 18;
const LINE_CLEARANCE = 6;
const DORAEMON_SHOULDER = { x: 55, y: 49 };
const SHAUN_SHOULDER = { x: 53, y: 43 };

type MascotRigProps = {
  robot: RobotState;
  runSwing: number;
  runBob: number;
  balancingPose: boolean;
};

type Pose = "idle" | "running" | "jumping" | "landing" | "pointing" | "drama" | "disappointed";
type MovementMode = "running" | "jumping" | "pointing" | "idle";

type Point = {
  x: number;
  y: number;
};

type SurfaceLine = {
  key: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

type InteractiveSurface = {
  key: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

type ParkingPosition = {
  point: Point;
  facing: 1 | -1;
};

type RobotState = {
  x: number;
  y: number;
  facing: 1 | -1;
  mode: MovementMode;
  pose: Pose;
  rotation: number;
  squash: number;
  armAngle: number;
  armReach: number;
  runPhase: number;
  landingId: number;
};

type Transition = {
  from: Point;
  to: Point;
  startedAt: number;
  duration: number;
};

const SURFACE_SELECTOR = "h1, h2, h3, p, li, label, span, strong, em, blockquote, [data-robot-surface], button, a, [role='button'], [data-clickable]";
const TARGET_SELECTOR = "button, a, [role='button'], [data-clickable]";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function isTightInlineNavLink(element: HTMLElement) {
  if (!element.matches("a")) return false;

  const parent = element.parentElement;
  if (!parent) return false;

  const links = Array.from(parent.children).filter((child) => child.matches("a"));
  if (links.length < 2) return false;

  const style = window.getComputedStyle(parent);
  if (style.display === "none" || style.visibility === "hidden") return false;

  const rects = links.map((link) => link.getBoundingClientRect());
  const firstRect = rects[0];
  return parent.getBoundingClientRect().height <= 72 && rects.every(
    (rect) => rect.height > 0 && rect.height <= 48 && Math.abs(rect.top - firstRect.top) <= 4,
  );
}

function distanceToRect(point: Point, rect: Pick<SurfaceLine, "left" | "right" | "top" | "bottom">) {
  const nearestX = clamp(point.x, rect.left, rect.right);
  const nearestY = clamp(point.y, rect.top, rect.bottom);
  return Math.hypot(point.x - nearestX, point.y - nearestY);
}

function isExcludedSurface(element: HTMLElement) {
  if (element.closest("header, nav, [role='navigation']") || isTightInlineNavLink(element)) return true;

  for (
    let ancestor: HTMLElement | null = element;
    ancestor && ancestor !== document.body;
    ancestor = ancestor.parentElement
  ) {
    const position = window.getComputedStyle(ancestor).position;
    if (position === "fixed" || position === "sticky") return true;
  }

  return false;
}

function findClearX(
  preferredX: number,
  top: number,
  width: number,
  height: number,
  obstacles: Array<Pick<SurfaceLine, "left" | "right" | "top" | "bottom">>,
  viewportWidth: number,
  isAllowed: (x: number) => boolean = () => true,
) {
  const halfWidth = width / 2;
  const minX = halfWidth + 8;
  const maxX = viewportWidth - halfWidth - 8;
  if (minX > maxX) return null;

  const candidates = new Set([clamp(preferredX, minX, maxX), minX, maxX]);
  for (const obstacle of obstacles) {
    if (top >= obstacle.bottom || top + height <= obstacle.top) continue;
    candidates.add(clamp(obstacle.left - halfWidth - 8, minX, maxX));
    candidates.add(clamp(obstacle.right + halfWidth + 8, minX, maxX));
  }

  return Array.from(candidates)
    .filter((x) =>
      isAllowed(x) &&
      obstacles.every((obstacle) =>
        top >= obstacle.bottom ||
        top + height <= obstacle.top ||
        x + halfWidth <= obstacle.left ||
        x - halfWidth >= obstacle.right,
      ),
    )
    .sort((first, second) => Math.abs(first - preferredX) - Math.abs(second - preferredX))[0] ?? null;
}

function getTargetParkingPosition(
  target: InteractiveSurface,
  width: number,
  height: number,
  obstacles: Array<Pick<SurfaceLine, "left" | "right" | "top" | "bottom">>,
): ParkingPosition | null {
  const halfWidth = width / 2;
  const y = clamp((target.top + target.bottom - height) / 2, 2, window.innerHeight - height);
  const leftX = target.left - halfWidth - 14;
  const rightX = target.right + halfWidth + 14;
  const leftFits = leftX - halfWidth >= 8;
  const rightFits = rightX + halfWidth <= window.innerWidth - 8;

  if (leftFits) {
    const x = findClearX(
      leftX,
      y,
      width,
      height,
      obstacles,
      window.innerWidth,
      (candidate) => candidate + halfWidth <= target.left - 14,
    );
    if (x !== null) return { point: { x, y }, facing: 1 as const };
  }

  if (rightFits) {
    const x = findClearX(
      rightX,
      y,
      width,
      height,
      obstacles,
      window.innerWidth,
      (candidate) => candidate - halfWidth >= target.right + 14,
    );
    if (x !== null) return { point: { x, y }, facing: -1 as const };
  }

  return null;
}

function readSurfaceLines(getElementId: (element: Element) => number): SurfaceLine[] {
  const lines: SurfaceLine[] = [];

  for (const element of Array.from(document.querySelectorAll<HTMLElement>(SURFACE_SELECTOR))) {
    if (
      isExcludedSurface(element) ||
      element.parentElement?.closest(SURFACE_SELECTOR) ||
      element.closest("[aria-hidden='true']")
    ) {
      continue;
    }

    const style = window.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") continue;

    const range = document.createRange();
    range.selectNodeContents(element);
    const fragments = Array.from(range.getClientRects()).filter(
      (rect) => rect.width > 0 && rect.height > 0,
    );
    const rects = fragments.length > 0 ? fragments : Array.from(element.getClientRects());
    const grouped = new Map<number, DOMRect[]>();

    for (const rect of rects) {
      if (rect.width <= 0 || rect.height <= 0) continue;
      const row = Math.round(rect.top / 2);
      const group = grouped.get(row) ?? [];
      group.push(rect);
      grouped.set(row, group);
    }

    const elementId = getElementId(element);
    let lineIndex = 0;
    for (const group of grouped.values()) {
      lines.push({
        key: `${elementId}:${lineIndex++}`,
        left: Math.min(...group.map((rect) => rect.left)),
        right: Math.max(...group.map((rect) => rect.right)),
        top: Math.min(...group.map((rect) => rect.top)),
        bottom: Math.max(...group.map((rect) => rect.bottom)),
      });
    }
  }

  return lines.sort((first, second) => first.top - second.top || first.left - second.left);
}

function readInteractiveSurfaces(getElementId: (element: Element) => number): InteractiveSurface[] {
  return Array.from(document.querySelectorAll<HTMLElement>(TARGET_SELECTOR)).flatMap((element) => {
    if (
      isExcludedSurface(element) ||
      element.closest("[aria-hidden='true']") ||
      element.matches(":disabled, [aria-disabled='true']")
    ) {
      return [];
    }

    const style = window.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return [];

    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return [];

    return [{
      key: `${element.tagName}:${getElementId(element)}`,
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
    }];
  });
}

function readProtectedNavigation(): Array<Pick<SurfaceLine, "left" | "right" | "top" | "bottom">> {
  const protectedElements = new Set(
    Array.from(document.querySelectorAll<HTMLElement>("header, nav, [role='navigation']")),
  );

  for (const element of Array.from(
    document.querySelectorAll<HTMLElement>(`${SURFACE_SELECTOR}, ${TARGET_SELECTOR}`),
  )) {
    if (isExcludedSurface(element)) protectedElements.add(element);
  }

  return Array.from(protectedElements)
    .filter((element) => {
      const style = window.getComputedStyle(element);
      return style.display !== "none" && style.visibility !== "hidden";
    })
    .map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
      };
    })
    .filter((rect) => rect.right > rect.left && rect.bottom > rect.top);
}

function DoraemonRig({ robot, runSwing, runBob, balancingPose }: MascotRigProps) {
  const torsoTransform = robot.mode === "running"
    ? `translate(0 ${runBob}) rotate(10 40 56)`
    : undefined;
  const armEndX = DORAEMON_SHOULDER.x + 18 * robot.armReach;
  const handEndX = DORAEMON_SHOULDER.x + 40 * robot.armReach;
  const indexStartX = DORAEMON_SHOULDER.x + 29 * robot.armReach;

  return (
    <>
      <ellipse cx="40" cy="75" rx="17" ry="2.5" fill="#020406" fillOpacity=".56" />
      <g className="dramatic-robot__legs">
        <g className="dramatic-robot__leg" transform={`rotate(${runSwing} 33 62)`}>
          <path d="M33 59v9" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="33" cy="69" rx="5.5" ry="3.5" fill="#fff" stroke="#bfdbfe" strokeWidth="1" />
        </g>
        <g className="dramatic-robot__leg" transform={`rotate(${-runSwing} 47 62)`}>
          <path d="M47 59v9" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="47" cy="69" rx="5.5" ry="3.5" fill="#fff" stroke="#bfdbfe" strokeWidth="1" />
        </g>
      </g>

      <g className="dramatic-robot__torso" transform={torsoTransform}>
        <path d="M24 43c0-5 4-8 9-8h14c5 0 9 4 9 9v14c0 6-5 10-11 10H35c-6 0-11-4-11-10V43Z" fill="#3B82F6" stroke="#1d4ed8" strokeWidth="1.5" />
        <ellipse cx="40" cy="53" rx="14" ry="14" fill="#fff" stroke="#dbeafe" strokeWidth="1" />
        <path d="M33 52h14c0 5-3 8-7 8s-7-3-7-8Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
        <g
          className="dramatic-robot__head"
          transform={robot.mode === "running" ? `rotate(${Math.sin(robot.runPhase) * 3} 40 25)` : undefined}
        >
          <circle cx="40" cy="25" r="22.5" fill="#3B82F6" stroke="#1d4ed8" strokeWidth="1.8" />
          <ellipse cx="40" cy="28" rx="19" ry="16.5" fill="#fff" stroke="#dbeafe" strokeWidth="1" />
          <ellipse cx="35.5" cy="22" rx="2.7" ry="4" fill="#fff" stroke="#0f172a" strokeWidth=".8" />
          <ellipse cx="44.5" cy="22" rx="2.7" ry="4" fill="#fff" stroke="#0f172a" strokeWidth=".8" />
          <circle cx="36.5" cy="23" r="1.2" fill="#0f172a" />
          <circle cx="43.5" cy="23" r="1.2" fill="#0f172a" />
          <circle cx="40" cy="29" r="2.7" fill="#ef4444" stroke="#b91c1c" strokeWidth=".8" />
          <path d="M40 32v5m-8 0c3 3 13 3 16 0" stroke="#334155" strokeWidth="1.1" strokeLinecap="round" />
          <path d="m22 27-9-2m9 6-10 1m11 3-8 4m33-12 9-2m-9 6 10 1m-11 3 8 4" stroke="#334155" strokeWidth=".9" strokeLinecap="round" />
          <path d="M25 43h30v4H25z" fill="#ef4444" stroke="#b91c1c" strokeWidth=".8" />
          <circle cx="40" cy="46" r="3.4" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
          <path d="M39 47h2l-.4 2h-1.2Z" fill="#fef3c7" />
        </g>
        <g
          className="dramatic-robot__doraemon-arm"
          transform={`rotate(${robot.armAngle}, ${DORAEMON_SHOULDER.x}, ${DORAEMON_SHOULDER.y})`}
        >
          <g className="dramatic-robot__right-arm-runner">
            <path d="M55 49 63 52l1 5" fill="none" stroke="#60A5FA" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="65" cy="58" r="4.2" fill="#fff" stroke="#bfdbfe" strokeWidth="1.2" />
          </g>
          <g className="dramatic-robot__pointing-arm">
            <path
              d={`M52 46.5 C55 44.5 60 45.5 ${armEndX} 47 L${armEndX + 1} 51.5 C${armEndX - 3} 53.5 57 53.5 52 51.5Z`}
              fill="#60A5FA"
              stroke="#1d4ed8"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d={`M${armEndX - 1} 47.5 C${armEndX + 3} 45.3 ${indexStartX - 4} 45.3 ${indexStartX} 47.8 L${handEndX - 1} 47.8 Q${handEndX + 1} 47.8 ${handEndX + 0.6} 49.5 L${handEndX - 0.4} 50.7 L${handEndX + 0.9} 51.4 Q${handEndX + 1.9} 52.1 ${handEndX + 0.7} 53 L${handEndX - 1.5} 54.3 L${armEndX + 1} 54.4 L${armEndX - 7} 52.8Z`}
              fill="#fff"
              stroke="#bfdbfe"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
          <circle cx="55" cy="49" r="4.5" fill="#3B82F6" stroke="#1d4ed8" strokeWidth="1.2" />
          <circle cx="55" cy="49" r="1.3" fill="#93c5fd" />
        </g>
      </g>

      <g
        className="dramatic-robot__left-arm"
        transform={`translate(0 ${runBob}) rotate(${balancingPose ? 26 : -runSwing} 24 43)`}
      >
        <path d="M25 42 17 47" stroke="#60A5FA" strokeWidth="6" strokeLinecap="round" />
        <circle cx="15" cy="49" r="4.2" fill="#fff" stroke="#bfdbfe" strokeWidth="1.2" />
      </g>
    </>
  );
}

function ShaunRig({ robot, runSwing, runBob, balancingPose }: MascotRigProps) {
  const torsoTransform = robot.mode === "running"
    ? `translate(0 ${runBob}) rotate(10 40 56)`
    : undefined;

  return (
    <>
      <ellipse cx="40" cy="75" rx="17" ry="2.5" fill="#020406" fillOpacity=".56" />
      <g className="dramatic-robot__legs">
        <g className="dramatic-robot__leg" transform={`rotate(${runSwing} 33 62)`}>
          <path d="M33 58v10" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M33 66v4m-3 0h6" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g className="dramatic-robot__leg" transform={`rotate(${-runSwing} 47 62)`}>
          <path d="M47 58v10" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M47 66v4m-3 0h6" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      <g className="dramatic-robot__torso" transform={torsoTransform}>
        <path d="M25 42c-6 0-8-7-4-11-2-6 4-11 10-8 3-7 12-8 16-2 6-4 13 1 11 8 6 4 4 11-1 13 5 5 2 12-5 13-3 7-11 7-15 2-5 6-14 3-14-4-7 2-12-5-8-11-4-2-3-7 0-10Z" fill="#F4F4F5" stroke="#d4d4d8" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M32 43c4 3 12 3 16 0" stroke="#e4e4e7" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g
        className="dramatic-robot__left-arm"
        transform={`translate(0 ${runBob}) rotate(${balancingPose ? 26 : -runSwing} 27 43)`}
      >
        <path d="M27 43 18 47l-3 6" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="54" r="1.8" fill="#18181b" />
      </g>
      <g
        className="dramatic-robot__right-arm-pivot"
        transform={`rotate(${robot.armAngle} 53 43)`}
      >
        <g className="dramatic-robot__right-arm-runner">
          <path d="M53 43 62 47l2 6" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="64" cy="54" r="1.8" fill="#18181b" />
        </g>
        <g className="dramatic-robot__pointing-arm" transform={`translate(53 43) scale(${robot.armReach} 1)`}>
          <path d="M0 0c6-3 11-2 16 0l3 3c-5 3-11 3-17 1Z" fill="#18181b" />
          <path d="m17 2 8-2c1.2-.3 2 .8 1.3 1.8L25 4l1.5.8c1 .6.5 2-.6 2l-8 .2Z" fill="#18181b" stroke="#09090b" strokeWidth=".5" strokeLinejoin="round" />
        </g>
      </g>

      <g
        className="dramatic-robot__head"
        transform={robot.mode === "running" ? `rotate(${Math.sin(robot.runPhase) * 4} 40 24)` : undefined}
      >
        <path d="M29 20c-5-7-8-8-11-7 1 6 4 10 10 12m23-5c5-7 8-8 11-7-1 7-4 10-10 13" fill="#18181b" stroke="#09090b" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M30 14c-2-6 4-9 8-5 3-6 9-4 9 1 5-3 9 2 6 6l-4 4H31Z" fill="#F4F4F5" stroke="#d4d4d8" strokeWidth="1" />
        <path d="M29 20c1-8 20-10 23-1l1 12c0 7-5 10-12 10s-13-4-13-11Z" fill="#18181b" stroke="#09090b" strokeWidth="1.2" />
        <ellipse cx="36" cy="25" rx="4.5" ry="6" fill="#fff" />
        <ellipse cx="46" cy="24.5" rx="4.5" ry="6" fill="#fff" />
        <circle cx="37" cy="26" r="2.2" fill="#09090b" />
        <circle cx="45" cy="25.5" r="2.2" fill="#09090b" />
        <circle cx="36.3" cy="25.2" r=".7" fill="#fff" />
        <circle cx="44.3" cy="24.7" r=".7" fill="#fff" />
        <path d="M37 34c2 2 6 2 8 0" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </>
  );
}

export default function DramaticRobot() {
  const [robot, setRobot] = useState<RobotState | null>(null);
  const mascot = useMascotPreference();
  const pointerRef = useRef<Point | null>(null);

  useEffect(() => {
    if (mascot === "off") return;

    const mascotWidth = MASCOT_WIDTH[mascot];
    const mascotHeight = MASCOT_HEIGHT[mascot];
    const shoulderPosition = mascot === "doraemon" ? DORAEMON_SHOULDER : SHAUN_SHOULDER;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) return;

    const elementIds = new WeakMap<Element, number>();
    let nextElementId = 0;
    const getElementId = (element: Element) => {
      let id = elementIds.get(element);
      if (id === undefined) {
        id = nextElementId++;
        elementIds.set(element, id);
      }
      return id;
    };

    let pointer = pointerRef.current;
    let lines: SurfaceLine[] = [];
    let targets: InteractiveSurface[] = [];
    let protectedNavigation: Array<Pick<SurfaceLine, "left" | "right" | "top" | "bottom">> = [];
    let dirty = false;
    let animationFrame = 0;
    let position: Point | null = null;
    let destination: Point | null = null;
    let lineYAnchor: number | null = null;
    let activeTarget: InteractiveSurface | null = null;
    let targetFacing: 1 | -1 | null = null;
    let targetStartedAt = 0;
    let pointingFromAngle = 0;
    let lastArmAngle = 0;
    let disappointedUntil = 0;
    let landingUntil = 0;
    let landingId = 0;
    let transition: Transition | null = null;
    let lastFrameAt = 0;
    let horizontalVelocity = 0;
    let runPhase = 0;
    let facing: 1 | -1 = 1;

    const preferencesChanged = () => {
      if (reducedMotion.matches || coarsePointer.matches) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        position = null;
        destination = null;
        transition = null;
        setRobot(null);
      } else {
        markDirty();
      }
    };

    const requestFrame = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(tick);
    };

    const markDirty = () => {
      if (reducedMotion.matches || coarsePointer.matches) return;
      dirty = true;
      requestFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      pointerRef.current = pointer;
      markDirty();
    };

    const chooseLine = (): SurfaceLine | null => {
      if (!pointer) return null;
      let closest: SurfaceLine | null = null;
      let closestDistance = MAX_SURFACE_DISTANCE;

      for (const line of lines) {
        const distance = distanceToRect(pointer, line);
        if (distance < closestDistance) {
          closest = line;
          closestDistance = distance;
        }
      }

      return closest;
    };

    const chooseTarget = (): InteractiveSurface | null => {
      const reference = pointer ?? position ?? destination;
      if (!reference) return null;
      let closest: InteractiveSurface | null = null;
      let closestDistance = TARGET_RANGE;

      for (const target of targets) {
        const distance = distanceToRect(reference, target);
        if (distance < closestDistance) {
          closest = target;
          closestDistance = distance;
        }
      }

      return closest;
    };

    const parkBesideTarget = (target: InteractiveSurface, now: number) => {
      const parking = getTargetParkingPosition(
        target,
        mascotWidth,
        mascotHeight,
        [...lines, ...targets, ...protectedNavigation],
      );

      if (!parking) {
        position = null;
        destination = null;
        lineYAnchor = null;
        transition = null;
        setRobot(null);
        return;
      }

      destination = parking.point;
      targetFacing = parking.facing;
      facing = parking.facing;
      if (!position) position = parking.point;

      const currentY = transition?.to.y ?? lineYAnchor ?? position.y;
      if (Math.abs(parking.point.y - currentY) > LINE_JUMP_THRESHOLD && position) {
        if (transition) {
          transition.to = parking.point;
        } else {
          transition = {
            from: position,
            to: parking.point,
            startedAt: now,
            duration: 540,
          };
        }
        lineYAnchor = parking.point.y;
      } else if (transition) {
        transition.to = parking.point;
        lineYAnchor = parking.point.y;
      } else {
        lineYAnchor = parking.point.y;
      }
    };

    function tick(now: number) {
      animationFrame = 0;
      const deltaTime = lastFrameAt === 0 ? 16 : Math.min(now - lastFrameAt, 48);
      lastFrameAt = now;

      if (dirty) {
        dirty = false;
        lines = readSurfaceLines(getElementId);
        targets = readInteractiveSurfaces(getElementId);
        protectedNavigation = readProtectedNavigation();

        const targetAtPointer = chooseTarget();
        const line = targetAtPointer ? null : chooseLine();
        if (line && pointer) {
          const x = clamp(
            clamp(pointer.x, line.left, line.right),
            mascotWidth / 2,
            window.innerWidth - mascotWidth / 2,
          );
          const y = line.top - mascotHeight - LINE_CLEARANCE;
          const clearX = findClearX(
            x,
            y,
            mascotWidth,
            mascotHeight,
            [...lines, ...targets, ...protectedNavigation],
            window.innerWidth,
          );

          if (clearX === null) {
            position = null;
            destination = null;
            lineYAnchor = null;
            transition = null;
            setRobot(null);
          } else {
            const nextDestination = { x: clearX, y };

            if (!position) {
              position = nextDestination;
              lineYAnchor = y;
            } else if (transition) {
              if (Math.abs(nextDestination.y - transition.to.y) > LINE_JUMP_THRESHOLD) {
                transition = {
                  from: position,
                  to: nextDestination,
                  startedAt: now,
                  duration: 540,
                };
              } else {
                transition.to = nextDestination;
              }
            } else if (
              lineYAnchor === null ||
              Math.abs(nextDestination.y - lineYAnchor) > LINE_JUMP_THRESHOLD
            ) {
              transition = {
                from: position,
                to: nextDestination,
                startedAt: now,
                duration: 540,
              };
              lineYAnchor = y;
            }

            destination = nextDestination;
          }
        } else if (!targetAtPointer) {
          destination = null;
          lineYAnchor = null;
          transition = null;
        }
      }

      const nextTarget = chooseTarget();
      if (nextTarget?.key !== activeTarget?.key) {
        if (activeTarget) disappointedUntil = now + 440;
        activeTarget = nextTarget;
        targetStartedAt = nextTarget ? now : 0;
        if (nextTarget) {
          pointingFromAngle = lastArmAngle - 18;
        } else {
          targetFacing = null;
        }
      }
      activeTarget = nextTarget;
      if (activeTarget) parkBesideTarget(activeTarget, now);

      horizontalVelocity = 0;
      let rotation = 0;
      let squash = 1;
      const previousX = position?.x;
      const wasTransitioning = transition !== null;

      if (position && transition) {
        const progress = clamp((now - transition.startedAt) / transition.duration, 0, 1);
        const eased = 1 - (1 - progress) ** 3;
        position = {
          x: transition.from.x + (transition.to.x - transition.from.x) * eased,
          y:
            transition.from.y + (transition.to.y - transition.from.y) * eased -
            Math.sin(progress * Math.PI) * 44,
        };
        rotation = progress * 360;

        if (progress >= 1) {
          position = transition.to;
          lineYAnchor = transition.to.y;
          transition = null;
          landingUntil = now + 190;
          landingId += 1;
        }
      } else if (position && destination) {
        const dx = destination.x - position.x;
        if (Math.abs(dx) > 0.25) {
          const movement = dx * (1 - Math.exp(-deltaTime / 55));
          position.x += movement;
        } else {
          position.x = destination.x;
        }

        position.y = destination.y;
      }

      if (position) {
        const clearX = findClearX(
          position.x,
          position.y,
          mascotWidth,
          mascotHeight,
          [...lines, ...targets, ...protectedNavigation],
          window.innerWidth,
        );
        if (clearX === null) {
          position = null;
          destination = null;
          lineYAnchor = null;
          transition = null;
          setRobot(null);
        } else {
          position.x = clearX;
          if (!wasTransitioning && previousX !== undefined) {
            horizontalVelocity = (position.x - previousX) / deltaTime;
          }
          if (targetFacing !== null) {
            facing = targetFacing;
          } else if (Math.abs(horizontalVelocity) > RUN_VELOCITY_THRESHOLD) {
            facing = horizontalVelocity > 0 ? 1 : -1;
          }
        }
      }

      const verticalDelta = transition
        ? Math.abs(transition.to.y - transition.from.y)
        : destination && position
          ? Math.abs(destination.y - position.y)
          : 0;
      const mode: MovementMode = transition || verticalDelta > LINE_JUMP_THRESHOLD
        ? "jumping"
        : activeTarget
          ? "pointing"
          : Math.abs(horizontalVelocity) > RUN_VELOCITY_THRESHOLD
            ? "running"
            : "idle";

      if (mode === "running") {
        runPhase = (runPhase + Math.abs(horizontalVelocity) * deltaTime * 0.16) % (Math.PI * 2);
      }

      const pose: Pose = mode === "jumping"
        ? "jumping"
        : activeTarget
          ? now - targetStartedAt > 1050
            ? "drama"
            : "pointing"
          : now < disappointedUntil
            ? "disappointed"
            : now < landingUntil
              ? "landing"
              : mode === "running"
                ? "running"
                : "idle";

      if (pose === "landing") {
        const landingProgress = 1 - (landingUntil - now) / 190;
        squash = 0.82 + Math.min(1, landingProgress * 3) * 0.18;
      }

      let armAngle = mode === "running" ? Math.sin(runPhase) * 32 : 0;
      let armReach = 1;
      if (position && activeTarget) {
        const targetCenter = {
          x: facing === 1 ? activeTarget.left : activeTarget.right,
          y: (activeTarget.top + activeTarget.bottom) / 2,
        };
        const shoulder = {
          x: position.x + facing * (mascotWidth * ((shoulderPosition.x - 40) / 80)),
          y: position.y + mascotHeight * (shoulderPosition.y / 80),
        };
        const targetWorldAngle = Math.atan2(
          targetCenter.y - shoulder.y,
          targetCenter.x - shoulder.x,
        ) * (180 / Math.PI);
        const targetAngle = facing === 1 ? targetWorldAngle : 180 - targetWorldAngle;
        const elapsed = now - targetStartedAt;
        if (elapsed < 100) {
          armAngle = pointingFromAngle;
          armReach = 0.72;
        } else {
          const progress = clamp((elapsed - 100) / 260, 0, 1);
          const eased = 1 - (1 - progress) ** 3;
          const normalizedTargetAngle = ((targetAngle + 540) % 360) - 180;
          const angleDelta = ((normalizedTargetAngle - pointingFromAngle + 540) % 360) - 180;
          armAngle = pointingFromAngle + angleDelta * eased;
          armReach = 0.72 + 0.28 * eased;
        }
      }
      lastArmAngle = armAngle;

      if (position) {
        setRobot({
          x: position.x,
          y: position.y,
          facing,
          mode,
          pose,
          rotation,
          squash,
          armAngle,
          armReach,
          runPhase,
          landingId,
        });
      }

      const isPointing = activeTarget && now - targetStartedAt <= 1100;
      const needsAnotherFrame = Boolean(
        transition ||
          mode === "running" ||
          (position && destination && Math.abs(destination.x - position.x) > 0.25) ||
          isPointing ||
          now < landingUntil ||
          now < disappointedUntil,
      );
      if (needsAnotherFrame) requestFrame();
    }

    const observer = new MutationObserver(markDirty);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    const resizeObserver = new ResizeObserver(markDirty);
    resizeObserver.observe(document.body);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", markDirty, { passive: true });
    window.addEventListener("scroll", markDirty, { passive: true, capture: true });
    reducedMotion.addEventListener("change", preferencesChanged);
    coarsePointer.addEventListener("change", preferencesChanged);
    markDirty();

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", markDirty);
      window.removeEventListener("scroll", markDirty, true);
      reducedMotion.removeEventListener("change", preferencesChanged);
      coarsePointer.removeEventListener("change", preferencesChanged);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [mascot]);

  if (!robot || mascot === "off") return null;

  const runSwing = robot.mode === "running" ? Math.sin(robot.runPhase) * 32 : 0;
  const balancingPose = robot.pose === "pointing" || robot.pose === "drama";
  const mascotWidth = MASCOT_WIDTH[mascot];
  const mascotHeight = MASCOT_HEIGHT[mascot];
  const runBob = robot.mode === "running" ? (1 - Math.cos(robot.runPhase * 2)) * 1.1 : 0;

  return (
    <div
      aria-hidden="true"
      className={`dramatic-robot dramatic-robot--${mascot} dramatic-robot--${robot.pose} pointer-events-none fixed z-50 hidden md:block`}
      style={{
        width: mascotWidth,
        height: mascotHeight,
        left: robot.x,
        top: robot.y,
        transform: `translate(-50%, 0) rotate(${robot.rotation}deg) scaleY(${robot.squash}) scaleX(${robot.facing})`,
      }}
    >
      <svg
        className="dramatic-robot__svg"
        viewBox="0 0 80 80"
        fill="none"
        style={{ width: mascotWidth, height: mascotHeight }}
      >
        {mascot === "doraemon" ? (
          <DoraemonRig robot={robot} runSwing={runSwing} runBob={runBob} balancingPose={balancingPose} />
        ) : (
          <ShaunRig robot={robot} runSwing={runSwing} runBob={runBob} balancingPose={balancingPose} />
        )}
      </svg>

      {robot.pose === "landing" && (
        <span key={robot.landingId} className="dramatic-robot__dust">
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  );
}