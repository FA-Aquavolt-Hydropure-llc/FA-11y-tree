import { Factory } from "fishery";
import ReportFactory from "../report";

const cities = [
  "Washington",
  "New York",
  "San Francisco",
  "Chicago",
  "Los Angeles",
  "Seattle",
  "Austin",
  "Boston",
  "Denver",
  "Portland",
];

const CitiesReportDataItemFactory = Factory.define(({ sequence }) => {
  return {
    city: cities[(sequence - 1) % cities.length],
    activeUsers: sequence * 1000,
  };
});

const CitiesReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "city",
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
    limit: 10000,
    property: "properties/123456",
  },
}).transient({
  reportDataItemFactory: CitiesReportDataItemFactory,
  dataItemCount: 10,
});

export default CitiesReportFactory;
