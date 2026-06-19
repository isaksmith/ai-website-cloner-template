export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface UseCaseCard {
  title: string;
  bullets?: string[];
  link?: string;
  href?: string;
  image?: string;
  wide?: boolean;
}

export interface BentoItem {
  title: string;
  description?: string;
  image: string;
  screenshot?: string;
}

export interface IntegrationSlide {
  title: string;
  description: string;
  image: string;
}
