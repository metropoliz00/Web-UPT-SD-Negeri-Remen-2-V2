import React from 'react';
import PageSidebar from './PageSidebar';

interface PageWithSidebarProps {
  lang: 'id' | 'en';
  children: React.ReactNode;
  className?: string;
}

export default function PageWithSidebar({
  lang,
  children,
  className = '',
}: PageWithSidebarProps) {
  return (
    <div className={`site-container py-6 sm:py-8 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 xl:col-span-9 min-w-0 page-main-col">
          {children}
        </div>
        <aside className="lg:col-span-4 xl:col-span-3 min-w-0 lg:sticky lg:top-24">
          <PageSidebar lang={lang} />
        </aside>
      </div>
    </div>
  );
}
