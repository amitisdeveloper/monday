import { RequestStatus } from "../types/request";
import { generateRequests } from "../utils/requestFactory";

export const LOCATION_DATA: Record<string, any> = {
  AMRITSAR: {
    project: "ELTA",
    city: "AMRITSAR",
    lat: 31.6340,
    lng: 74.8723,

    requests: generateRequests(30, 1),

    zones: [
      {
        title: "POWER ZONE",
        machines: [
          { name: "DGC 1", status: "ok" },
          { name: "DGC 2", status: "error" },
          { name: "DGC 3", status: "ok" },
          { name: "DGC 7", status: "error" },
        ],
      },
    ],

    systemFailure: [
      { system: "Compressor", total: 6, closed: 3, running: 3 },
      { system: "Fan", total: 5, closed: 2, running: 3 },
      { system: "Valve", total: 4, closed: 1, running: 3 },
    ],
  },

  DELHI: {
    project: "ELTA",
    city: "DELHI",
    lat: 28.7041,
    lng: 77.1025,

    requests: generateRequests(25, 100),
  },

  HYDERABAD: {
    project: "HELA",
    city: "HYDERABAD",
    lat: 17.3850,
    lng: 78.4867,

    requests: generateRequests(20, 200),
  },

  MUMBAI: {
    project: "HELA",
    city: "MUMBAI",
    lat: 19.0760,
    lng: 72.8777,
    requests: generateRequests(35, 300),
  },

  JAISALMER: {
    project: "MPR",
    city: "JAISALMER",
    lat: 26.9157,
    lng: 70.9083,
    requests: generateRequests(25, 400),
  },
};
