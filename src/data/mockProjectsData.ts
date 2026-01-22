import { PROJECT_STATS } from "./projectStats";
import { generateProjectRequests } from "../utils/requestFactory";

let globalId = 1;

export const MOCK_PROJECTS_DATA = Object.entries(PROJECT_STATS).map(
  ([name, stats]) => {
    const requests = generateProjectRequests(name, stats, globalId);
    globalId += stats.total;
    return {
      name,
      ...stats,
      requests
    };
  }
);