import { Factory } from "fishery";

// Basic report just has empty objects for data.  Specific reports should give
// a data item factory as a transient param to the report factory to provide
// data items.
const ReportDataItemFactory = Factory.define(() => {
  return {};
});

const ReportFactory = Factory.define(({ sequence, transientParams }) => {
  const reportDataItemFactory =
    transientParams.reportDataItemFactory || ReportDataItemFactory;
  const data = reportDataItemFactory.buildList(
    transientParams.dataItemCount || 0,
  );
  const item = {
    name: `Report ${sequence}`,
    sampling: [],
    query: {
      dimensions: [],
      metrics: [],
      dateRanges: [],
      orderBys: [],
      limit: 1000 + sequence,
      property: `properties/${100000 + sequence}`,
    },
    meta: {},
    data,
    totals: {
      visits: 100 + sequence,
    },
  };
  return item;
});

export default ReportFactory;
