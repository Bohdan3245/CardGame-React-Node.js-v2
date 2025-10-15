import { styles } from "./FriendMenu.style";
import { FriendList } from "./FriendList/FriendList";
import { FriendSearch } from "./FriendSearch/FriendSearch";
import { FriendRequest } from "./FriendRequest/FriendRequest";
import { Box, Tab } from "@mui/material";
import TabList from "@mui/lab/TabList";
import TabContext from "@mui/lab/TabContext";
import { TabPanel } from "@mui/lab";

import { useState } from "react";
export const FriendMenu = () => {
  const [value, setValue] = useState("1");

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };
  return (
    <Box sx={styles.tabsBox}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList
            sx={styles.tabList}
            onChange={handleChange}
            aria-label="lab API tabs example"
          >
            <Tab label="Friends" value="1" />
            <Tab label="search" value="2" />
            <Tab label="requests" value="3" />
          </TabList>
        </Box>
        <TabPanel value="1">
          <FriendList />
        </TabPanel>
        <TabPanel value="2">
          <FriendSearch />
        </TabPanel>
        <TabPanel value="3">
          <FriendRequest />
        </TabPanel>
      </TabContext>
    </Box>
  );
};
