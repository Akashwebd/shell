import {
  unstable_HistoryRouter as HistoryRouter,
  Switch,
  Route,
  Routes,
} from "react-router-dom";
import { createBrowserHistory } from "history";
import React, { Suspense } from "react";
import { TabComponent } from "./CommonComponents";
const MFE1 = React.lazy(() => import("mfe1/App"));
const MFE2 = React.lazy(() => import("mfe2/App"));

function ManageRoutes() {
  const history = createBrowserHistory();
  return (
    <TabComponent>
      <Suspense fallback={<div>Loading...</div>}>
        {/* <HistoryRouter history={history}> */}
        <Routes>
          <Route exact path="/" Component={MFE1} />
          <Route exact path="/add-reimbursement" Component={MFE1} />
          <Route exact path="/manage-reimbursement" Component={MFE2} />
        </Routes>
        {/* </HistoryRouter> */}
      </Suspense>
    </TabComponent>
  );
}

export default ManageRoutes;
