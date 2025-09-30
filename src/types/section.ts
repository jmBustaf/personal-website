export interface HomeSection {
  id: string;
  title: string;
  href: string;
  backgroundImage?: string;
  backgroundPosition?: string;
  actionText: string;
}

export interface HomeSectionCardProps {
  section: HomeSection;
  delay?: number;
  onHover?: (isHovered: boolean) => void;
}
