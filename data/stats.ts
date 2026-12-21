import { Award, Briefcase, Check, Flame, Globe, Heart, Rocket, Shield, Star, Users } from "lucide-react";
import type { Stat } from "@/types";

export const stats: Stat[] = [
  { icon: Users, number: "90+", label: "Clients" },
  { icon: Globe, number: "30+", label: "Countries" },
  { icon: Briefcase, number: "50+", label: "Projects" },
  { icon: Rocket, number: "120+", label: "Launches" },
  { icon: Star, number: "200+", label: "Reviews" },
  { icon: Award, number: "10+", label: "Awards" },
  { icon: Heart, number: "1k+", label: "Likes" },
  { icon: Flame, number: "300+", label: "Campaigns" },
  { icon: Check, number: "500+", label: "Tasks Done" },
  { icon: Shield, number: "99%", label: "Security" },
];
