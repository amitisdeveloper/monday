import { MOCK_PROJECTS_DATA } from "./mockProjectsData";

const cityCoords: Record<string, [number, number]> = {
  AMRITSAR: [31.6340, 74.8723],
  DELHI: [28.7041, 77.1025],
  JODHPUR: [26.2389, 73.0243],
  PUNE: [18.5204, 73.8567],
  MUMBAI: [19.0760, 72.8777],
  HYDERABAD: [17.3850, 78.4867],
  CHENNAI: [13.0827, 80.2707],
  KOLKATA: [22.5726, 88.3639],
  SILIGURI: [26.7271, 88.3953],
  GUWAHATI: [26.1445, 91.7362],
  BAGDOGRA: [26.7025, 88.3117],
  JAIPUR: [26.9124, 75.7873],
  BHOPAL: [23.2599, 77.4126],
  INDORE: [22.7196, 75.8577],
  UDAIPUR: [24.5854, 73.7125],
  BENGALURU: [12.9716, 77.5946],
  MYSURU: [12.2958, 76.6394],
  HUBLI: [15.3647, 75.1240]
};

export const LOCATION_DATA = MOCK_PROJECTS_DATA.reduce((acc, project) => {
  project.requests.forEach(req => {
    if (!acc[req.site]) {
      acc[req.site] = {
        city: req.site,
        lat: cityCoords[req.site]?.[0] || 0,
        lng: cityCoords[req.site]?.[1] || 0,
        projects: {},
        requests: []
      };
    }

    if (!acc[req.site].projects[project.name]) {
      acc[req.site].projects[project.name] = [];
    }

    acc[req.site].projects[project.name].push(req);
    acc[req.site].requests.push(req);
  });

  return acc;
}, {} as any);