import {
  FiBell,
  FiCreditCard,
  FiFileText,
  FiGrid,
  FiHome,
  FiSlash,
  FiUserCheck,
  FiUsers,
} from "react-icons/fi";

// Sidebar navigation. `icon` is a react-icons component.
export const sidebarData = [
  { title: "Dashboard", icon: FiGrid, link: "/dashboard" },
  { title: "Properties", icon: FiHome, link: "/properties" },
  {
    title: "Manage Users",
    icon: FiUsers,
    children: [
      { title: "Tenants", link: "/tenants" },
      { title: "Landlords", link: "/landlords" },
    ],
  },
  { title: "Push Notification", icon: FiBell, link: "/notification" },
  { title: "Subscription Management", icon: FiCreditCard, link: "/subscription" },
  { title: "Block", icon: FiSlash, link: "/block" },
  { title: "Upload Legal Docs", icon: FiFileText, link: "/upload-doc" },
  { title: "Profile Review", icon: FiUserCheck, link: "/profile-review" },
];

// Title shown in the top bar for each section (first URL segment).
export const pageTitles = {
  dashboard: "Dashboard",
  properties: "Properties",
  tenants: "Tenants",
  landlords: "Landlords",
  notification: "Push Notification",
  subscription: "Subscription Management",
  block: "Block List",
  "upload-doc": "Legal Documents",
  "profile-review": "Profile Review",
};
