import { Factory } from "fishery";
import ReportFactory from "../report";

const countries = [
  "United States",
  "Canada",
  "Mexico",
  "United Kingdom",
  "France",
  "Germany",
  "Japan",
  "Australia",
  "India",
  "Brazil",
  "South Korea",
  "Spain",
  "Italy",
  "Netherlands",
  "Sweden",
  "Norway",
  "Argentina",
  "South Africa",
  "New Zealand",
  "Singapore",
];

const CountriesReportDataItemFactory = Factory.define(({ sequence }) => {
  return {
    country: countries[(sequence - 1) % countries.length],
    activeUsers: sequence * 100,
  };
});

const CountriesReportFactory = ReportFactory.params({
  query: {
    dimensions: [
      {
        name: "country",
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
  reportDataItemFactory: CountriesReportDataItemFactory,
  dataItemCount: 20,
});

export default CountriesReportFactory;
