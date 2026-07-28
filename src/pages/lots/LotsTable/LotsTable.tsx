import axios from "axios";
import { type FC } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import type { AdvertisementType } from "../../../types";
import { formatNumber } from "../../../utils";
import Button from "@mui/material/Button";
const API_URL = import.meta.env.VITE_API_URL;

const openAdvertisement = (advertisement: AdvertisementType) => {
  switch (advertisement.systemNameRu) {
    case "Гос.закупки":
      window.open(
        `https://goszakup.gov.kz/ru/search/announce?filter%5Bname%5D=&search=&filter%5Bcustomer%5D=&filter%5Bnumber%5D=${advertisement.number}&filter%5Byear%5D=&filter%5Bamount_from%5D=&filter%5Bamount_to%5D=&filter%5Btrade_type%5D=&filter%5Btype%5D=&filter%5Bstart_date_from%5D=&filter%5Bstart_date_to%5D=&filter%5Bend_date_from%5D=&filter%5Bend_date_to%5D=&filter%5Bitog_date_from%5D=&filter%5Bitog_date_to%5D=`,
        "_blank",
      );
      break;
    case "СКК":
      window.open(
        `https://zakup.sk.kz/#/ext?tabs=advert&q=${advertisement.number}&adst=ALL&lst=ALL&page=1`,
        "_blank",
      );
      break;

    default:
      break;
  }
};
const changeAdvertisementStatus = async (id: string, status: string) => {
  await axios.patch(`${API_URL}/api/advertisements/${id}/status`, {
    status,
  });
};

const LotsTable: FC<{
  advertisements: AdvertisementType[];
  refreshAdvertisements: () => void;
}> = ({ advertisements, refreshAdvertisements }) => {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>№</TableCell>
            <TableCell align="right">Номер закупки</TableCell>
            <TableCell align="right">Наименование</TableCell>
            <TableCell align="right">Площадка</TableCell>
            <TableCell align="right">Способ</TableCell>
            <TableCell align="right">Начало</TableCell>
            <TableCell align="right">Окончание</TableCell>
            <TableCell align="right">Сумма</TableCell>
            <TableCell align="right">Действие</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {advertisements.map((advertisement, index) => (
            <TableRow
              key={advertisement.number}
              sx={{
                "&:last-child td, &:last-child th": { border: 0 },
                backgroundColor:
                  advertisement.status === "new"
                    ? "#fff"
                    : advertisement.status === "consideration"
                      ? "#fff9c4"
                      : "#ffcdd2",
              }}
            >
              <TableCell component="th" scope="row">
                {index + 1}
              </TableCell>
              <TableCell
                sx={{ whiteSpace: "nowrap", cursor: "pointer" }}
                onClick={() => openAdvertisement(advertisement)}
              >
                {advertisement.number}
              </TableCell>
              <TableCell align="right">{advertisement.nameru}</TableCell>
              <TableCell align="right">{advertisement.systemNameRu}</TableCell>
              <TableCell align="right">{advertisement.statusNameRu}</TableCell>
              <TableCell align="right">{advertisement.startDate}</TableCell>
              <TableCell align="right">{advertisement.endDate}</TableCell>
              <TableCell align="right">
                {formatNumber(advertisement.sum)}
              </TableCell>
              <TableCell align="right">
                <Button
                  onClick={() => {
                    changeAdvertisementStatus(
                      advertisement._id,
                      "consideration",
                    );
                    refreshAdvertisements();
                  }}
                >
                  👍
                </Button>
                <Button
                  onClick={() => {
                    changeAdvertisementStatus(advertisement._id, "reject");
                    refreshAdvertisements();
                  }}
                >
                  👎
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export { LotsTable };
