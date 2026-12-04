import type { ComponentType } from "react";
import {
  Branches,
  Dish,
  Format,
  Loupe,
  Padlock,
  Phone,
  Phosphor,
  Rail,
  Relay,
  Riffle,
  Sieve,
  Terminal,
  Terrain,
  Vault,
  type HairlineProps,
} from "@lucasmarkes/hairline/react";
import type { FigureKey } from "../data/projects";

const figures: Record<FigureKey, ComponentType<HairlineProps>> = {
  Relay,
  Vault,
  Terrain,
  Phone,
  Padlock,
  Dish,
  Terminal,
  Rail,
  Riffle,
  Loupe,
  Phosphor,
  Sieve,
  Branches,
  Format,
};

interface ProjectFigureProps extends HairlineProps {
  figure: FigureKey;
}

export function ProjectFigure({ figure, ...props }: ProjectFigureProps) {
  const Figure = figures[figure];
  return <Figure {...props} />;
}
