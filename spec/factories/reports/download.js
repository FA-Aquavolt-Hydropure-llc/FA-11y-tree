import { Factory } from "fishery";
import ReportFactory from "../report";

const downloadReportDataItemFactory = Factory.define(({ sequence }) => {
  return {
    page_title: `Page ${sequence}`,
    linkUrl: `https://example.com/download-${sequence}`,
    page: `example-${sequence}.com`,
    total_events: sequence * 100,
  };
});

const DownloadReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "pageTitle",
      },
      {
        name: "fullPageUrl",
      },
      {
        name: "linkUrl",
      },
    ],
    metrics: [
      {
        name: "eventCount",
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
          metricName: "eventCount",
        },
        desc: true,
      },
    ],
    limit: 10000,
    property: "properties/123456",
  },
}).transient({ reportDataItemFactory: downloadReportDataItemFactory });

export default DownloadReportFactory;
