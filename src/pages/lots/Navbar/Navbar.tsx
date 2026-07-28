import { Button } from "@mui/material";
import { type FC } from "react";
import type { AdvertisementType } from "../../../types";
import type { AxiosResponse } from "axios";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const statusesVariants = ["new", "reject", "consideration"];

const getLotsAdvertisements = async (): Promise<AdvertisementType[]> => {
  try {
    const response: AxiosResponse<
      { content: AdvertisementType[]; totalElements: number },
      any,
      {}
    > = await axios.get(`${API_URL}/api/advertisements`);

    console.log(response.data);

    return response.data.content;
  } catch (error) {
    console.error("Error fetching lots advertisements:", error);
    return [];
  }
};

const Navbar: FC<{
  isRefreshing: boolean;
  setIsRefreshing: (isRefreshing: boolean) => void;
  statuses: Array<string>;
  setStatuses: (statuses: Array<string>) => void;
  refreshAdvertisements: () => void;
}> = ({
  isRefreshing,
  setIsRefreshing,
  statuses,
  setStatuses,
  refreshAdvertisements,
}) => {
  const refresh = async () => {
    setIsRefreshing(true);
    await getLotsAdvertisements();
    setIsRefreshing(false);
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <Button onClick={() => refresh()} disabled={isRefreshing}>
        {isRefreshing ? "Refreshing..." : "Refresh"}
      </Button>
      {statusesVariants.map((status) => (
        <Button
          key={status}
          variant={statuses.includes(status) ? "contained" : "outlined"}
          onClick={() => {
            if (statuses.includes(status)) {
              setStatuses(statuses.filter((s) => s !== status));
            } else {
              setStatuses([...statuses, status]);
            }
          }}
        >
          {status}
        </Button>
      ))}
      <Button
        variant="outlined"
        onClick={() => {
          refreshAdvertisements();
        }}
      >
        Search
      </Button>
    </div>
  );
};

export { Navbar };
