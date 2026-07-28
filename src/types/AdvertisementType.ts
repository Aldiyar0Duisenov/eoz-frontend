export interface AdvertisementType {
  customerBin: string | null;
  dayCount: number;
  endDate: string;
  externalId: number;
  id: string;
  namekz: string;
  nameru: string;
  number: string;
  startDate: string;
  statusNameKz: string;
  statusNameRu: string;
  subjectNameKz: string | null;
  subjectNameRu: string | null;
  sum: number;
  systemNameKz: string;
  systemNameRu: string;
  userFavourites: unknown[];
  _id: string;
  status: "new" | "reject" | "consideration";
}
