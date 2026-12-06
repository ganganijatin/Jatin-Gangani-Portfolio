import React from 'react';
import { Globe, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

export const SocialIcon: React.FC<{
  platform: SocialLink['platform'];
  className?: string;
}> = ({ platform, className = 'h-4 w-4' }) => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'mail':
      return <Mail className={className} />;
    default:
      return <Globe className={className} />;
  }
};
