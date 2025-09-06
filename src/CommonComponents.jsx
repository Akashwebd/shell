import {
  Box,
  Grid,
  MenuItem,
  MenuList,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { createBrowserHistory } from "history";

const menuListHeader = ["Add Reimbursement", "Manage Request"];
const menuList = ["add-reimbursement", "manage-reimbursement"];

export function TabComponent({ children }) {
  const { pathname } = useLocation();
  const history = createBrowserHistory();
  const navigate = useNavigate();
  let activeIndex = menuList.indexOf(pathname.substring(1));
  console.log(activeIndex, pathname);
  return (
    // <Grid container spacing={2} className="container">
    //   <Grid item xs={10}>
    //     <Paper elevation={3} style={{ padding: 16, textAlign: "center" }}>
    //       10-column Grid Item
    //     </Paper>
    //   </Grid>
    //   <Grid item xs={2}>
    //     <Paper elevation={3} style={{ padding: 16, textAlign: "center" }}>
    //       2-column Grid Item
    //     </Paper>
    //   </Grid>
    // </Grid>
    <Box
      sx={{
        // py:1,
        bgcolor: "white",
        boxShadow: { xs: "", md: "0px 4px 12px rgba(0, 0, 0, 0.05)" },
        borderRadius: "10px",
        // height: { xs: 'calc(100vh - 100px)', md: 'calc(100vh - 165px)' },
        // overflowY: 'auto',
      }}
      className="container"
    >
      <Box>
        <Grid
          container
          sx={
            {
              // height: { xs: '', md: 'calc(100vh - 200px)' },
              // overflowY: 'scroll',
              // '::-webkit-scrollbar': {
              //   display: 'none',
              // },
            }
          }
        >
          <Grid
            item
            xs={2}
            sx={{
              display: { xs: "none", md: "block" },
              backgroundColor: "rgba(51, 127, 201, 0.025)",
              px: "5px",
            }}
          >
            <Stack sx={{ position: "static", py: 4 }}>
              <MenuList>
                {menuListHeader.map((item, index) => (
                  <MenuItem
                    sx={{
                      color: index == activeIndex ? "#57B6BA" : "#575757",
                      fontSize: 14,
                      fontWeight: 500,
                      my: 1,
                      whiteSpace: "break-spaces",
                      justifyContent: "flex-start",
                      textAlign: "right",
                    }}
                    onClick={() => {
                      console.log("click", menuList, activeIndex);
                      navigate(`/${menuList[index]}`);
                    }}
                  >
                    {item}
                  </MenuItem>
                ))}
              </MenuList>
            </Stack>
          </Grid>
          {/* <Grid item container xs={12} md={10} sx={{ py: 5 }}> */}
          <Grid item xs={12} md={10}>
            <Box sx={{ p: "30px" }}>
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#0D2762",
                  //   fontSize: 25,
                  //   fontWeight: 500,
                }}
              >
                {menuListHeader[activeIndex]}
              </Typography>
              {children}
            </Box>
          </Grid>
        </Grid>
        {/* </Grid> */}
      </Box>
    </Box>

    // <Box
    //   sx={{
    //     // display: { xs: "none", md: "flex" },
    //     // alignItems: "center",
    //     // justifyContent: "space-between",
    //     p: "10px 20px",
    //     mb: 2,
    //     // bgcolor: "#e5f1f8",
    //     borderRadius: "10px",
    //     width: "70%",
    //     margin: "auto",
    //   }}
    // >
    //   <Box
    //     sx={{
    //       // py:1,
    //       bgcolor: "white",
    //       boxShadow: { xs: "", md: "0px 4px 12px rgba(0, 0, 0, 0.05)" },
    //       borderRadius: "10px",
    //       // height: { xs: 'calc(100vh - 100px)', md: 'calc(100vh - 165px)' },
    //       // overflowY: 'auto',
    //     }}
    //   >
    //     <Grid container>
    //       <Grid
    //         item
    //         xs={2}
    //         sx={{
    //           display: { xs: "none", md: "block" },
    //           backgroundColor: "rgba(51, 127, 201, 0.025)",
    //         }}
    //       >
    //         <Stack sx={{ position: "sticky", top: "108px", py: 4 }}>
    //           <MenuList>
    //             <MenuItem
    //             sx={{

    //             }}
    //             >
    //             </MenuItem>
    //           </MenuList>
    //         </Stack>
    //       </Grid>
    //       <Grid item container xs={12} md={10} sx={{ py: 5 }}>
    //         <Box>{children}</Box>
    //       </Grid>
    //     </Grid>
    //   </Box>
    // </Box>
  );
}
