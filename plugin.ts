import { lazy } from 'react';
import { BarChart3, MousePointerClick } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * Analytics plugin — สถิติการใช้งานและรายการ activity event
 * Usage analytics and the activity-event log, packaged as one removable plugin.
 *
 * ถอดออกได้โดยลบบรรทัดนี้ใน `src/plugins/registry.ts` · ปิดชั่วคราวได้ที่ /backstage/features
 * Uninstall: drop it from `src/plugins/registry.ts`. Deactivate: /backstage/features.
 */
const analyticsPlugin: BackstagePlugin = {
  id: 'analytics',
  name: 'Analytics',
  version: '1.0.1',
  routes: [
    {
      path: '/analytics',
      component: lazy(() => import('./pages/UsageAnalytics')),
      requiredPermission: 'activity_event.read',
      feature: 'usage_analytics',
    },
    {
      path: '/activity-events',
      component: lazy(() => import('./pages/ActivityEventManagement')),
      requiredPermission: 'activity_event.detail',
      feature: 'activity_events',
    },
  ],
  nav: [
    { path: '/analytics', labelKey: 'nav.usageAnalytics', icon: BarChart3, permission: 'activity_event.read', groupKey: 'navGroup.analytics', feature: 'usage_analytics', order: 10 },
    { path: '/activity-events', labelKey: 'nav.activityEvents', icon: MousePointerClick, permission: 'activity_event.detail', groupKey: 'navGroup.analytics', feature: 'activity_events', order: 20 },
  ],
  features: [
    { key: 'usage_analytics', labelKey: 'nav.usageAnalytics', groupKey: 'navGroup.analytics', defaultState: 'active', order: 10 },
    { key: 'activity_events', labelKey: 'nav.activityEvents', groupKey: 'navGroup.analytics', defaultState: 'active', order: 20 },
  ],
};

export default analyticsPlugin;
