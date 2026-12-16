import { LuBox } from "react-icons/lu";
import { PiHouseLineLight } from "react-icons/pi";
import { GoTag, GoClock } from "react-icons/go";
import {
  IoShieldCheckmarkOutline,
  IoCopyOutline,
  IoAlertCircleOutline,
  IoChatboxOutline,
  IoWalletOutline,
} from "react-icons/io5";
import { HiOutlineBuildingLibrary } from "react-icons/hi2";
import { FiEye } from "react-icons/fi";
import { PiBird } from "react-icons/pi";
import { VscSettings } from "react-icons/vsc";

export const navigation = [
  {
    title: "Overview",
    path: "/overview",
    icon: PiHouseLineLight,

  },
  {
    title: "Stores",
    path: "/store",
    icon: GoTag,
  },
  {
    title: "KYC",
    path: "/kyc",
    icon: IoShieldCheckmarkOutline,
    count: 12,
  },
  {
    title: "Orders",
    path: "order",
    icon: LuBox,
  },
  {
    title: "Disputes",
    path: "/dispute",
    icon: IoAlertCircleOutline,
    count: 4,
  },
  {
    title: "Chargebacks",
    path: "/chargeback",
    icon: HiOutlineBuildingLibrary,
    count: 2,
  },
  {
    title: "Risks",
    path: "/risk",
    icon: FiEye,
  },
  {
    title: "Birdie",
    path: "/birdie",
    icon: PiBird,
  },
  {
    title: "Support",
    path: "/support",
    icon: IoChatboxOutline,
    count: 18,
  },
  {
    title: "Finance",
    path: "/finance",
    icon: IoWalletOutline,
  },
  {
    title: "Settings",
    path: "/setting",
    icon: VscSettings,
  },
  {
    title: "Staff",
    path: "/staff",
    icon: IoCopyOutline,
  },
  {
    title: "Audit Log",
    path: "/audit",
    icon: GoClock,
  },
];
