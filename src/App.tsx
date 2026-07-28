import React, { useEffect } from "react";
import "./App.css";
import { LotsTable } from "./pages/lots/LotsTable";
import { Navbar } from "./pages/lots/Navbar";
import type { AdvertisementType } from "./types";
import type { AxiosResponse } from "axios";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const getLotsAdvertisements = async (
  statuses: string[],
): Promise<AdvertisementType[]> => {
  try {
    const response: AxiosResponse<
      { content: AdvertisementType[]; totalElements: number },
      any,
      {}
    > = await axios.get(
      `${API_URL}/api/advertisements_refresh?statuses=${statuses.join(",")}`,
    );

    console.log(response.data);

    return response.data.content;
  } catch (error) {
    console.error("Error fetching lots advertisements:", error);
    return [];
  }
};

function App() {
  const [advertisements, setAdvertisements] = React.useState<
    AdvertisementType[]
  >([]);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [statuses, setStatuses] = React.useState<Array<string>>([
    "new",
    "reject",
    "consideration",
  ]);
  const fetchAdvertisements = async () => {
    const allAdvertisements = await getLotsAdvertisements(statuses);
    setAdvertisements(allAdvertisements);
  };
  useEffect(() => {
    fetchAdvertisements();
  }, []);
  return (
    <>
      <Navbar
        isRefreshing={isRefreshing}
        setIsRefreshing={(val) => setIsRefreshing(val)}
        statuses={statuses}
        setStatuses={(val) => setStatuses(val)}
        refreshAdvertisements={() => fetchAdvertisements()}
      />
      <LotsTable
        advertisements={advertisements}
        refreshAdvertisements={() => fetchAdvertisements()}
      />
    </>
  );
}

export default App;
