import React from 'react';
import Card from './Card';
import * as LucideIcons from 'lucide-react';

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} title - Title of the service.
 * @property {string} description - Description of the service.
 * @property {string} icon - Lucide icon name (e.g., 'User', 'Package').
 */

/**
 * Service card component.
 * @param {ServiceCardProps} props
 */
const ServiceCard = ({ title, description, icon }) => {
  const IconComponent = LucideIcons[icon];

  return (
    <Card className="text-center">
      {IconComponent && (
        <div className="mb-4 text-primary-dark">
          <IconComponent size={48} className="mx-auto" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-primary-dark mb-2">{title}</h3>
      <p className="text-text-light">{description}</p>
    </Card>
  );
};

export default ServiceCard;