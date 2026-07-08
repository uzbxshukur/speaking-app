import React from "react";
import {
  Leaf,
  Users,
  GraduationCap,
  Briefcase,
  Cpu,
  HeartPulse,
  Home,
  Plane,
  Music,
  Utensils,
  Compass,
  Globe,
  ShoppingBag,
  TrendingUp,
  Atom,
  PawPrint,
  DollarSign,
  ShieldAlert,
  PartyPopper,
  MessageSquareText,
  HelpCircle
} from "lucide-react";

interface TopicIconProps {
  name: string;
  className?: string;
}

export default function TopicIcon({ name, className = "w-5 h-5" }: TopicIconProps) {
  switch (name) {
    case "Leaf":
      return <Leaf className={className} />;
    case "Users":
      return <Users className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Plane":
      return <Plane className={className} />;
    case "Music":
      return <Music className={className} />;
    case "Utensils":
      return <Utensils className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "ShoppingBag":
      return <ShoppingBag className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "Atom":
      return <Atom className={className} />;
    case "PawPrint":
      return <PawPrint className={className} />;
    case "DollarSign":
      return <DollarSign className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "PartyPopper":
      return <PartyPopper className={className} />;
    case "MessageSquareText":
      return <MessageSquareText className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
}
