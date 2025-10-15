import type { SxProps, Theme } from "@mui/material";

export const styles: { [key: string]: SxProps<Theme> } = {
  tabsBox: {
    margin: "0 auto",
    width: "400px",
  },
  tabList: {
    paddingLeft: "50px",
    "& .MuiTab-root": {
      color: "#FFFF", // колір звичайного тексту
    },
    "& .Mui-selected": {
      color: "#40d9d1 !important", // колір активного таба
    },
    "& .MuiTabs-indicator": {
      backgroundColor: "#40d9d1", // колір індикатора (лінії знизу)
    },
  },
};
