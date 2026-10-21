import React from 'react';
import { PackageOpen } from 'lucide-react';

const EmptyState = ({
  icon: Icon = PackageOpen,
  title = 'No items found',
  description = 'There are currently no items to display in this section.',
  action,
}) => {
  return (
    <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center max-w-md mx-auto my-8">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-cream text-brand-emerald mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-brand-charcoal mb-2">{title}</h3>
      <p className="text-sm text-brand-muted mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};

export default EmptyState;
