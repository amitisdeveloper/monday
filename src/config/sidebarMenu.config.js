export const sidebarMenu = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "speedometer",
    route: "/newdashboard"
  },
  {
    id: "serviceRequests",
    label: "Service Requests",
    icon: "envelope",
    route: "/service-requests"
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: "calendar",
    route: "/calendar"
  },
  // {
  //   id: "userStatus",
  //   label: "User Status",
  //   icon: "user",
  //   route: "/user-status"
  // },
  // {
  //   id: "master",
  //   label: "Master",
  //   icon: "layers",
  //   submenu: [
  //     { label: "Add Branch", route: "/master/branch" },
  //     { label: "Add Role", route: "/master/role" },
  //     { label: "Add Department", route: "/master/department" },
  //     { label: "Add User", route: "/master/user" },
  //     { label: "Add OEM", route: "/master/oem" },
  //     { label: "Add Category", route: "/master/category" },
  //     { label: "Add Primary System", route: "/master/primary-system" },
  //     { label: "Add Sub System", route: "/master/sub-system" },
  //     { label: "Add Project", route: "/master/project" },
  //     { label: "Add Site", route: "/master/site" },
  //     { label: "Add Fault", route: "/master/fault" }
  //   ]
  // },
  // {
  //   id: "allocation",
  //   label: "Allocation",
  //   icon: "shuffle",
  //   submenu: [
  //     { label: "Allocate Project", route: "/allocation/project" },
  //     { label: "Allocate Subsystem", route: "/allocation/subsystem" }
  //   ]
  // },
  {
    id: "logout",
    label: "Logout",
    icon: "log-out",
    action: "logout"
  }
];