import { getTechniqueBySlug } from "@/data/techniques";
import type { TechniqueGuide } from "./types";
import athleticStance from "./athletic-stance";
import balanceDrills from "./balance-drills";
import carvedTurns from "./carved-turns";
import catTrackSkiing from "./cat-track-skiing";
import chairliftBasics from "./chairlift-basics";
import chairliftUnloading from "./chairlift-unloading";
import counterRotation from "./counter-rotation";
import edgeControlBasics from "./edge-control-basics";
import emergencyStop from "./emergency-stop";
import fallLineAwareness from "./fall-line-awareness";
import fallingLeaf from "./falling-leaf";
import flatLightSkiing from "./flat-light-skiing";
import foreAftBalance from "./fore-aft-balance";
import garlandExercise from "./garland-exercise";
import gettingUp from "./getting-up";
import herringbone from "./herringbone";
import hipAngulation from "./hip-angulation";
import hockeyStop from "./hockey-stop";
import iceTechnique from "./ice-technique";
import jTurn from "./j-turn";
import kickTurn from "./kick-turn";
import linkedTurns from "./linked-turns";
import longRadiusTurns from "./long-radius-turns";
import mogulAbsorption from "./mogul-absorption";
import nightSkiing from "./night-skiing";
import outsideSkiPressure from "./outside-ski-pressure";
import parallelTurns from "./parallel-turns";
import pizzaToFrenchFries from "./pizza-to-french-fries";
import polePlantTiming from "./pole-plant-timing";
import polePlanting from "./pole-planting";
import powderFloating from "./powder-floating";
import shortTurns from "./short-turns";
import sideStepping from "./side-stepping";
import sideslipping from "./sideslipping";
import skatingOnSkis from "./skating-on-skis";
import skiingInRain from "./skiing-in-rain";
import snowboardAthleticStance from "./snowboard-athletic-stance";
import snowboardBasicCarving from "./snowboard-basic-carving";
import snowboardChairliftBasics from "./snowboard-chairlift-basics";
import snowboardFallingLeaf from "./snowboard-falling-leaf";
import snowboardFlatBaseAwareness from "./snowboard-flat-base-awareness";
import snowboardGarlands from "./snowboard-garlands";
import snowboardHeelsideTurns from "./snowboard-heelside-turns";
import snowboardLinkedTurns from "./snowboard-linked-turns";
import snowboardOneFootRiding from "./snowboard-one-foot-riding";
import snowboardPowderBasics from "./snowboard-powder-basics";
import snowboardSideSlipping from "./snowboard-side-slipping";
import snowboardSpeedControl from "./snowboard-speed-control";
import snowboardSwitchBasics from "./snowboard-switch-basics";
import snowboardToesideTurns from "./snowboard-toeside-turns";
import snowplowStop from "./snowplow-stop";
import snowplowToParallel from "./snowplow-to-parallel";
import speedControl from "./speed-control";
import springCornSnow from "./spring-corn-snow";
import steepTerrain from "./steep-terrain";
import stemChristie from "./stem-christie";
import switchSkiing from "./switch-skiing";
import terrainParkBasics from "./terrain-park-basics";
import traverseTechnique from "./traverse-technique";
import treeSkiing from "./tree-skiing";
import wedgeChristie from "./wedge-christie";
import wedgeTurns from "./wedge-turns";
import weightTransfer from "./weight-transfer";

const GUIDES: TechniqueGuide[] = [
  athleticStance,
  balanceDrills,
  carvedTurns,
  catTrackSkiing,
  chairliftBasics,
  chairliftUnloading,
  counterRotation,
  edgeControlBasics,
  emergencyStop,
  fallLineAwareness,
  fallingLeaf,
  flatLightSkiing,
  foreAftBalance,
  garlandExercise,
  gettingUp,
  herringbone,
  hipAngulation,
  hockeyStop,
  iceTechnique,
  jTurn,
  kickTurn,
  linkedTurns,
  longRadiusTurns,
  mogulAbsorption,
  nightSkiing,
  outsideSkiPressure,
  parallelTurns,
  pizzaToFrenchFries,
  polePlantTiming,
  polePlanting,
  powderFloating,
  shortTurns,
  sideStepping,
  sideslipping,
  skatingOnSkis,
  skiingInRain,
  snowboardAthleticStance,
  snowboardBasicCarving,
  snowboardChairliftBasics,
  snowboardFallingLeaf,
  snowboardFlatBaseAwareness,
  snowboardGarlands,
  snowboardHeelsideTurns,
  snowboardLinkedTurns,
  snowboardOneFootRiding,
  snowboardPowderBasics,
  snowboardSideSlipping,
  snowboardSpeedControl,
  snowboardSwitchBasics,
  snowboardToesideTurns,
  snowplowStop,
  snowplowToParallel,
  speedControl,
  springCornSnow,
  steepTerrain,
  stemChristie,
  switchSkiing,
  terrainParkBasics,
  traverseTechnique,
  treeSkiing,
  wedgeChristie,
  wedgeTurns,
  weightTransfer,
];

const guidesBySlug = new Map<string, TechniqueGuide>();

// Fail the build, not the page, if a guide points at a technique that
// doesn't exist or two guides claim the same slug.
for (const guide of GUIDES) {
  if (!getTechniqueBySlug(guide.slug)) {
    throw new Error(`Technique guide references missing technique slug: ${guide.slug}`);
  }
  if (guidesBySlug.has(guide.slug)) {
    throw new Error(`Duplicate technique guide for slug: ${guide.slug}`);
  }
  guidesBySlug.set(guide.slug, guide);
}

export function getTechniqueGuide(slug: string): TechniqueGuide | undefined {
  return guidesBySlug.get(slug);
}
