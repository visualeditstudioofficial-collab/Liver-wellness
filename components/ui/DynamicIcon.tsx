"use client";

import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export default function DynamicIcon({ name, ...props }: DynamicIconProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<any>>)[name];
  if (!IconComponent) {
    const Fallback = Icons["Leaf"];
    return <Fallback {...props} />;
  }
  return <IconComponent {...props} />;
}
