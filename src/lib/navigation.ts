import {
  Home,
  LayoutDashboard,
  PlusCircle,
  Store,
  Heart,
  User,
  Shield,
} from "lucide-react";

export const navigation = [
  {
    title: "Home",
    href: "/",
    icon: Home,
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Add Business",
    href: "/add-business",
    icon: PlusCircle,
  },
  {
    title: "My Businesses",
    href: "/my-businesses",
    icon: Store,
  },
  {
    title: "Favorites",
    href: "/favorites",
    icon: Heart,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    title: "Admin",
    href: "/admin",
    icon: Shield,
  },
];