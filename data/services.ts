import {
  FaCube,
  FaCubes,
  FaDesktop,
  FaGamepad,
  FaLaptop,
  FaMobileAlt,
  FaPlaystation,
  FaRobot,
  FaUnity,
  FaVrCardboard,
} from "react-icons/fa";
import type { Service } from "@/types";

export const services: Service[] = [
  { name: "Mobile Game Development", Icon: FaMobileAlt },
  { name: "PC Game Development", Icon: FaDesktop },
  { name: "PS4 Game Development", Icon: FaPlaystation },
  { name: "AR/VR Solutions", Icon: FaVrCardboard },
  { name: "AR/ VR Design", Icon: FaCubes },
  { name: "3D Modelings", Icon: FaCube },
  { name: "Console Games", Icon: FaGamepad },
  { name: "WebGL Games", Icon: FaLaptop },
  { name: "Unity Development", Icon: FaUnity },
  { name: "AI NPC Systems", Icon: FaRobot },
];
