let host, hostHub;
switch (import.meta.env.VITE_ENV) {
  case "local":
    host = "http://localhost:8001";
    break;
  case "preproduction":
    host = "https://dashboard.api.myleanbite.com";
    break;
  case "production":
  default:
    host = "https://dashboard.api.myleanbite.com";
    break;
}

switch (import.meta.env.VITE_ENV) {
  case "local":
    hostHub = "http://localhost:8080";
    break;
  case "preproduction":
    hostHub = "https://api.myleanbite.com";
    break;
  case "production":
  default:
    hostHub = "https://api.myleanbite.com";
    break;
}
export default {
  host,
  hostHub,
  URIs: {},
};
