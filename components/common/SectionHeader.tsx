import { ReactNode } from "react";
import FadeIn from "./FadeIn";

interface SectionHeaderProps {
  badge: ReactNode;
  title: string;
  description: string;
}

export default function SectionHeader({ badge, title, description }: SectionHeaderProps) {
  return (
    <FadeIn>
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-gray-100 rounded-full">
          {badge}
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">{title}</h2>
        <p className="text-gray-600 max-w-xl mx-auto">{description}</p>
      </div>
    </FadeIn>
  );
}
