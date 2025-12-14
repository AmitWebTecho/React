import { useState } from "react";

const jsonData = {
  cip_id: "67a8ea5850ea06e6a474eb45",
  applicationComponents: [
    {
      component_name: "Network Application",
      status: "Degraded",
      member: "NSS1",
      role: "Leader",
      state: "Running",
      timeline: 22,
    },
    {
      component_name: "Network Application",
      status: "Degraded",
      member: "NSS2",
      role: "Sync-Standby",
      state: "Offline",
      timeline: 22,
    },
    {
      component_name: "Network Application",
      status: "Degraded",
      member: "NSS3",
      role: "Replica",
      state: "Offline",
      timeline: 22,
    },
  ],
  serverComponents: [
    {
      component_name: "Network Server",
      status: "Running",
      serverID: "Network Server 1",
      freeMemory: 68.7,
      cpuUsage: 18,
      temperature: 50,
      availableSpace: 20,
    },
    {
      component_name: "Network Server",
      status: "Running",
      serverID: "Network Server 2",
      freeMemory: 6.7,
      cpuUsage: 25,
      temperature: 5,
      availableSpace: 25,
    },
    {
      component_name: "Network Server",
      status: "Running",
      serverID: "Network Server 3",
      freeMemory: 6.8,
      cpuUsage: 65,
      temperature: 12,
      availableSpace: 30,
    },
  ],
  upsComponenets: [
    {
      component_name: "Network Switch",
      status: "Healthy",
    },
  ],
  switchCompomnents: [
    {
      component_name: "Network UPS",
      status: "Degraded",
    },
  ],
};

export default function App() {
  const [firstTableData, setFirstTableData] = useState([]);

  const components = Object.keys(jsonData);
  const updatedComponents = components.filter(
    (component) => component !== "cip_id"
  );
  //console.log(updatedComponents, "updatedComponents");
  const tableOneData = updatedComponents.map((key) => ({
    id: key,
    component_name: jsonData[key][0].component_name,
    status: jsonData[key][0].status,
  }));

  console.log(tableOneData, "tableOneData");

  //-----table two code below---------------
  //   const tableTwoColumn = updatedComponents.map((key) => ({
  //     [key]: Object.keys(jsonData[key][0]).filter(
  //       (component) => component !== "component_name" && component !== "status"
  //     ),
  //   }));
  //   console.log(tableTwoColumn, "tableTwoColumn");

  //Object.keys(jsonData.applicationComponents[0]);
  //   const tableTwoData = updatedComponents.map((key) => ({
  //     component_name: jsonData[key][0].component_name,
  //     status: jsonData[key][0].status,
  //   }));

  return (
    <div>
      <p>Hello there</p>
    </div>
  );
}
