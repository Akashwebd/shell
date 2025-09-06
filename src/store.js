import { createStore, combineReducers } from "redux";
import requestReducer from "./Reducers/requestReducer";

const rootReducer = combineReducers({
  reimbursement: requestReducer,
});

const store = createStore(rootReducer, undefined);

export default store;
