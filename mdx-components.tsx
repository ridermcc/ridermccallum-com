import type { MDXComponents } from "mdx/types";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Video } from "@/components/Video";
import { Figure } from "@/components/Figure";
import { PhoneScroll } from "@/components/PhoneScroll";

const components: MDXComponents = {
  PhotoGrid,
  Video,
  Figure,
  PhoneScroll,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
