import { Factory } from "fishery";
import ReportFactory from "../report";

const videoPlayReportDataItemFactory = Factory.define(({ sequence }) => {
  return {
    event_label: "video_start",
    video_title: `Video ${sequence}`,
    video_url: `https://example.com/videos/${sequence}`,
    total_events: sequence * 100,
  };
});

const DownloadReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "eventName",
      },
      {
        name: "videoTitle",
      },
      {
        name: "videoUrl",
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
}).transient({ reportDataItemFactory: videoPlayReportDataItemFactory });

export default DownloadReportFactory;
