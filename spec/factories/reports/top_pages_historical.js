import { Factory } from "fishery";
import ReportFactory from "../report";

const topPagesHistoricalReportDataItemFactory = Factory.define(
  ({ sequence }) => {
    return {
      domain: `example-${sequence}.gov`,
      visits: sequence * 10000,
    };
  },
);

const TopPagesHistoricalReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "hostName",
      },
    ],
    metrics: [
      {
        name: "sessions",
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
          metricName: "sessions",
        },
        desc: true,
      },
    ],
    limit: 30,
    property: "properties/123456",
  },
}).transient({
  reportDataItemFactory: topPagesHistoricalReportDataItemFactory,
  dataItemCount: 30,
});

export default TopPagesHistoricalReportFactory;
