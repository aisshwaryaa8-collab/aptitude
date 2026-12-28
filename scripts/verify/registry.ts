import type { Checks } from "./lib";
import { checks as profitLossDiscount } from "./profit-loss-discount";
import { checks as ratioPartnership } from "./ratio-partnership";
import { checks as averagesMixturesAges } from "./averages-mixtures-ages";
import { checks as timeWork } from "./time-work";
import { checks as speedTimeDistance } from "./speed-time-distance";
import { checks as interest } from "./interest";
import { checks as numberSystem } from "./number-system";
import { checks as permutationsCombinations } from "./permutations-combinations";
import { checks as probability } from "./probability";
import { checks as dataInterpretation } from "./data-interpretation";
import { checks as series } from "./series";
import { checks as codingDecoding } from "./coding-decoding";
import { checks as bloodRelations } from "./blood-relations";
import { checks as directionSense } from "./direction-sense";
import { checks as seatingArrangement } from "./seating-arrangement";
import { checks as syllogisms } from "./syllogisms";
import { checks as dataSufficiency } from "./data-sufficiency";
import { checks as pseudocodeLoops } from "./pseudocode-loops";
import { checks as pseudocodeFunctions } from "./pseudocode-functions";
import { checks as percentages } from "./percentages";

/** Answers worked out from scratch by code, by topic slug. */
export const registry: Record<string, Checks | undefined> = {
  "profit-loss-discount": profitLossDiscount,
  "ratio-partnership": ratioPartnership,
  "averages-mixtures-ages": averagesMixturesAges,
  "time-work": timeWork,
  "speed-time-distance": speedTimeDistance,
  "interest": interest,
  "number-system": numberSystem,
  "permutations-combinations": permutationsCombinations,
  "probability": probability,
  "data-interpretation": dataInterpretation,
  "series": series,
  "coding-decoding": codingDecoding,
  "blood-relations": bloodRelations,
  "direction-sense": directionSense,
  "seating-arrangement": seatingArrangement,
  "syllogisms": syllogisms,
  "data-sufficiency": dataSufficiency,
  "pseudocode-loops": pseudocodeLoops,
  "pseudocode-functions": pseudocodeFunctions,
  percentages,
};
