/**
 * English strings this plugin owns. Merged into the core catalog by `src/plugins/translations.ts`,
 * so the keys (and `t('…')` calls) stay exactly as they were before the split.
 */
export const en = {
  components: {
    // DateRangeFilter.tsx runs the opposite direction: no prior English at all — its
    // labels are Thai and English users read Thai today. Every value below is NEW COPY,
    // not a translation — see task-1-report.md. RANGE_PRESETS' 'custom' entry (in
    // src/plugins/analytics/utils/analyticsRange.ts, DateRangeFilter's only importer) reuses
    // common.option.custom instead of a key here: its Thai already reads byte-identical
    // to this file's own literal ('กำหนดเอง').
    dateRangeFilter: {
      dateRangeLabel: 'Date range',
      fromLabel: 'From',
      toLabel: 'To',
      endBeforeStart: 'End date must not be before the start date',
      maxRangeDays: 'You can select at most {{max}} days',
      viewingRange: 'Viewing {{range}}',
      last7Days: 'Last 7 days',
      last30Days: 'Last 30 days',
      last90Days: 'Last 90 days',
    },
  },
  pages: {
    usageAnalytics: {
      subtitle: 'Usage overview from UI telemetry',
      // TopList's emptyLabel. Deliberately NOT table.noResultsFound: that key's Thai is
      // 'ไม่พบข้อมูล' ("none found", a search verdict); this one is 'ไม่มีข้อมูล' ("no data").
      noData: 'No data',
      emptyTitle: 'No events in the selected range',
      emptyDescription: 'Try widening the date range, or clearing the Business Unit / Application filters.',
      eventTypeLabel: 'Event type',
      // <SelectItem> labels for the API's two event_type values. Identical in both
      // catalogs on purpose: the Thai page already showed these two words in English, and
      // this wave adds a language rather than revising the Thai.
      eventTypeClick: 'Click',
      eventTypePageView: 'Page view',
      // Metric names, shared by the five StatCards, the chart legend and the CSV header
      // row — one key each rather than three copies. Same en==th reasoning as above.
      metricEvents: 'Events',
      metricClicks: 'Clicks',
      metricPageViews: 'Page views',
      metricSessions: 'Sessions',
      metricActiveUsers: 'Active users',
      csvDay: 'Day',
      chartTitle: 'Sessions & Active users by day',
      topPages: 'Top pages',
      topElements: 'Top elements',
      // Assembled at runtime from two numbers, so the finished string never appears in the
      // source and no text sweep can see it (blind spot 2 of the fix brief).
      topPageSub: '{{sessions}} sessions · {{users}} users',
    },
    activityEvents: {
      subtitle: 'Per-event UI telemetry — who clicked what, on which page, and when',
      searchLabel: 'Search',
      searchPlaceholder: 'page path / element id / element text',
      filtersDescription: 'Filter events by BU, application, type, user, page and session',
      // Duplicated from pages.usageAnalytics above rather than promoted to common.*: two
      // files in one slice does not clear the >=3-files-AND->=2-slices promotion bar.
      eventTypeLabel: 'Event type',
      eventTypeClick: 'Click',
      eventTypePageView: 'Page view',
      userIdLabel: 'User (User ID)',
      userIdPlaceholder: "User's UUID",
      pagePathLabel: 'Page path',
      sessionIdLabel: 'Session ID',
      // Column headers double as the CSV header row, so the exported file follows the UI
      // language — a CSV label read straight off a data object is user-visible text.
      columnTime: 'Time',
      columnUser: 'User',
      columnBu: 'BU',
      columnType: 'Type',
      columnPage: 'Page',
      columnElement: 'Element',
      columnApp: 'App',
      csvServerTime: 'Server time',
      viewDetailsAria: 'View event details {{id}}',
      clearFilterAria: 'Clear filter {{label}}',
      // Active-filter chips. Each is built at runtime and used as the chip's React key AND
      // interpolated into clearFilterAria, so the whole label must come from one template.
      chipSearch: 'Search: {{value}}',
      chipPage: 'Page: {{value}}',
      chipSession: 'session: {{value}}…',
      chipUser: 'User: {{value}}…',
      chipType: 'Type: {{value}}',
      chipBu: 'BU: {{value}}',
      chipApp: 'App: {{value}}',
      emptyTitle: 'No events found',
      emptyDescription: 'Try widening the date range, or clearing some filters.',
      detailTitle: 'Event Details',
      detailDescription: 'Every field of the selected event, including props and user agent',
      detailServerTime: 'Time (server)',
      detailClientTime: 'Time (client)',
      detailDomain: 'Domain',
      detailElementText: 'Element text',
      detailSession: 'Session',
      detailEventId: 'Event ID',
      // Lower-case on purpose in both languages: these caption the raw `props` object and
      // the raw `user_agent` string, which are field names from the API, not prose.
      detailProps: 'props',
      detailUserAgent: 'user agent',
      viewWholeSession: 'View this entire session',
    },
  },
};
