import React from 'react';

export interface DesignMetadata {
  pageInfo: {
    title: string;
    url: string;
    viewport: {
      width: number;
      height: number;
    };
    timestamp: string;
  };
  colors: {
    primary: string[];
    secondary: string[];
    background: string[];
    text: string[];
    accent: string[];
  };
  typography: {
    fonts: string[];
    fontSizes: string[];
    fontWeights: string[];
  };
  layout: {
    sections: LayoutSection[];
  };
  images: Image[];
  buttons: Button[];
  links: Link[];
  spacing: {
    margins: string[];
    paddings: string[];
  };
  stylesheets: Stylesheet[];
  accessibility: {
    altTexts: AltText[];
  };
}

export interface LayoutSection {
  tagName: string;
  className: string;
  backgroundColor: string;
  padding: string;
}

export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Button {
  text: string;
  backgroundColor: string;
  color: string;
  borderColor: string;
  borderRadius: string;
  padding: string;
  fontSize: string;
  fontWeight: string;
}

export interface Link {
  text: string;
  href: string;
  color: string;
}

export interface Stylesheet {
  href: string;
  media: string;
}

export interface AltText {
  src: string;
  alt: string;
}

export interface ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}
