import { RequestStatus } from "../types/request";

export const MOCK_PROJECTS_DATA = {
  ELTA: {
    projectCode: "ELTA",
    cities: ["AMRITSAR", "BAGDOGRA", "DELHI"],
    summary: {
      OPEN: 6,
      IN_PROGRESS: 5,
      ESCALATED: 5,
      RESOLVED: 7,
      DELAYED: 4,
      UNAVAILABLE: 3,
    },
  },

  HELA: {
    projectCode: "HELA",
    cities: ["HYDERABAD", "MUMBAI"],
    summary: {
      OPEN: 5,
      IN_PROGRESS: 6,
      ESCALATED: 4,
      RESOLVED: 8,
      DELAYED: 3,
      UNAVAILABLE: 2,
    },
  },

  BEDEK: {
    projectCode: "BEDEK",
    cities: ["CHENNAI", "KOLKATA"],
    summary: {
      OPEN: 6,
      IN_PROGRESS: 5,
      ESCALATED: 5,
      RESOLVED: 6,
      DELAYED: 4,
      UNAVAILABLE: 3,
    },
  },

  MPR: {
    projectCode: "MPR",
    cities: ["JAISALMER", "PALAM", "BAREILLY"],
    summary: {
      OPEN: 7,
      IN_PROGRESS: 6,
      ESCALATED: 5,
      RESOLVED: 9,
      DELAYED: 4,
      UNAVAILABLE: 3,
    },
  },

  MALAT: {
    projectCode: "MALAT",
    cities: ["PUNE", "NAGPUR"],
    summary: {
      OPEN: 5,
      IN_PROGRESS: 5,
      ESCALATED: 5,
      RESOLVED: 7,
      DELAYED: 4,
      UNAVAILABLE: 4,
    },
  },
};