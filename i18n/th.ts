import type { en } from './en';

/** Thai strings this plugin owns. Typed as the plugin's English catalog, so a missing key is a compile error. */
export const th: typeof en = {
  components: {
    // DateRangeFilter.tsx กลับทิศ: ไม่มีภาษาอังกฤษเดิมเลย ป้ายเป็นภาษาไทยล้วน ผู้ใช้ที่ตั้ง
    // ภาษาอังกฤษเห็นภาษาไทยอยู่ทุกวันนี้ ค่าภาษาไทยข้างล่างจึงคงไว้ตรงกับซอร์สทุกตัวอักษร
    // (ไม่ใช่การแปลใหม่) ส่วนภาษาอังกฤษเป็นข้อความที่เขียนขึ้นใหม่ทั้งหมด — ดู task-1-report.md
    // รายการ 'custom' ใน RANGE_PRESETS (src/plugins/analytics/utils/analyticsRange.ts ผู้เรียกใช้รายเดียวของ
    // ไฟล์นี้) ใช้ common.option.custom แทนคีย์ใหม่ที่นี่ เพราะภาษาไทยของคีย์นั้นตรงกับ
    // ข้อความต้นฉบับเป๊ะอยู่แล้ว ('กำหนดเอง')
    dateRangeFilter: {
      dateRangeLabel: 'ช่วงวัน',
      fromLabel: 'ตั้งแต่',
      toLabel: 'ถึง',
      endBeforeStart: 'วันสิ้นสุดต้องไม่ก่อนวันเริ่ม',
      maxRangeDays: 'เลือกได้สูงสุด {{max}} วัน',
      viewingRange: 'กำลังดู {{range}}',
      last7Days: '7 วันล่าสุด',
      last30Days: '30 วันล่าสุด',
      last90Days: '90 วันล่าสุด',
    },
  },
  pages: {
    usageAnalytics: {
      subtitle: 'ภาพรวมการใช้งานจากข้อมูลการใช้งานหน้าจอ',
      noData: 'ไม่มีข้อมูล',
      emptyTitle: 'ยังไม่มีเหตุการณ์ในช่วงที่เลือก',
      emptyDescription: 'ลองขยายช่วงวัน หรือเอาตัวกรองหน่วยธุรกิจ / แอปพลิเคชันออก',
      eventTypeLabel: 'ประเภทเหตุการณ์',
      eventTypeClick: 'คลิก',
      eventTypePageView: 'เปิดหน้า',
      metricEvents: 'เหตุการณ์',
      metricClicks: 'การคลิก',
      metricPageViews: 'การเปิดหน้า',
      metricSessions: 'เซสชัน',
      metricActiveUsers: 'ผู้ใช้ที่ใช้งาน',
      csvDay: 'วัน',
      chartTitle: 'เซสชันและผู้ใช้ที่ใช้งาน รายวัน',
      topPages: 'หน้าที่ถูกเปิดมากที่สุด',
      topElements: 'องค์ประกอบที่ถูกคลิกมากที่สุด',
      topPageSub: '{{sessions}} เซสชัน · {{users}} ผู้ใช้',
    },
    activityEvents: {
      subtitle: 'ข้อมูลการใช้งานหน้าจอรายเหตุการณ์ — ใครกดอะไร หน้าไหน เมื่อไหร่',
      searchLabel: 'ค้นหา',
      searchPlaceholder: 'เส้นทางหน้า / id องค์ประกอบ / ข้อความองค์ประกอบ',
      filtersDescription: 'กรองเหตุการณ์ตามหน่วยธุรกิจ, แอปพลิเคชัน, ประเภท, ผู้ใช้, หน้า และเซสชัน',
      eventTypeLabel: 'ประเภทเหตุการณ์',
      eventTypeClick: 'คลิก',
      eventTypePageView: 'เปิดหน้า',
      userIdLabel: 'ผู้ใช้ (User ID)',
      userIdPlaceholder: 'UUID ของผู้ใช้',
      pagePathLabel: 'เส้นทางหน้า',
      sessionIdLabel: 'รหัสเซสชัน',
      columnTime: 'เวลา',
      columnUser: 'ผู้ใช้',
      columnBu: 'หน่วยธุรกิจ',
      columnType: 'ประเภท',
      columnPage: 'หน้า',
      columnElement: 'องค์ประกอบ',
      columnApp: 'แอป',
      csvServerTime: 'เวลาฝั่งเซิร์ฟเวอร์',
      viewDetailsAria: 'ดูรายละเอียดเหตุการณ์ {{id}}',
      clearFilterAria: 'ล้างตัวกรอง {{label}}',
      chipSearch: 'ค้นหา: {{value}}',
      chipPage: 'หน้า: {{value}}',
      chipSession: 'เซสชัน: {{value}}…',
      chipUser: 'ผู้ใช้: {{value}}…',
      chipType: 'ประเภท: {{value}}',
      chipBu: 'หน่วยธุรกิจ: {{value}}',
      chipApp: 'แอป: {{value}}',
      emptyTitle: 'ไม่พบเหตุการณ์',
      emptyDescription: 'ลองขยายช่วงวัน หรือล้างตัวกรองบางตัวออก',
      detailTitle: 'รายละเอียดเหตุการณ์',
      detailDescription: 'ข้อมูลทุกฟิลด์ของเหตุการณ์ที่เลือก รวม props และ user agent',
      detailServerTime: 'เวลา (เซิร์ฟเวอร์)',
      detailClientTime: 'เวลา (ไคลเอนต์)',
      detailDomain: 'โดเมน',
      detailElementText: 'ข้อความองค์ประกอบ',
      detailSession: 'เซสชัน',
      // สามตัวนี้จงใจไม่แปล — เป็น **ชื่อฟิลด์ในข้อมูลจริง** ที่ผู้ใช้ต้องเอาไปเทียบกับ
      // payload/HTTP header ไม่ใช่ข้อความอธิบาย กฎเดียวกับรายการชนิดไฟล์ที่ common.upload
      // เว้นไว้ ที่เหลือใน namespace นี้แปลไทยหมดแล้ว อย่าอ่านสามบรรทัดนี้ว่าตกสำรวจ
      detailEventId: 'Event ID',
      detailProps: 'props',
      detailUserAgent: 'user agent',
      viewWholeSession: 'ดูเซสชันนี้ทั้งหมด',
    },
  },
};
