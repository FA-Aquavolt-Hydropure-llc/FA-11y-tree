import { Factory } from "fishery";
import ReportFactory from "../report";

const topPagesRealtimeReportDataItemFactory = Factory.define(({ sequence }) => {
  return {
    page_title: `Page ${sequence}`,
    activeUsers: sequence * 1000,
  };
});

const TopPagesRealtimeReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "unifiedScreenName",
      },
    ],
    metrics: [
      {
        name: "activeUsers",
      },
    ],
    dateRanges: [
      {
        startDate: "7daysAgo",
        endDate: "yesterday",
      },
    ],
    orderBys: [
      {
        metric: {
          metricName: "activeUsers",
        },
        desc: true,
      },
    ],
    limit: 30,
    property: "properties/123456",
  },
}).transient({
  reportDataItemFactory: topPagesRealtimeReportDataItemFactory,
  dataItemCount: 30,
});

export default TopPagesRealtimeReportFactory;
