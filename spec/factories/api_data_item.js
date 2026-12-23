import { Factory } from "fishery";

const ApiDataItemFactory = Factory.define(({ sequence }) => {
  const dynamicParams = {
    date: new Date(Date.UTC(2020, 0, sequence)).toISOString(),
    report_name: `Report ${sequence}`,
    report_agency: `Agency ${sequence}`,
    visits: sequence * 100,
  };
  return {
    notice: "api v1 is being deprecated, use api v2",
    id: sequence,
    ...dynamicParams,
  };
});

export default ApiDataItemFactory;
