import { UserRole } from "./user";

export type Menu = {
  id: number;
  title: string;
  path?: string;
  newTab: boolean;
  submenu?: Menu[];
  /** If set, only users whose role is in this array (or unauthenticated if undefined) will see this item */
  roles?: UserRole[];
};
