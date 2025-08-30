import { legacy_createStore as createStore } from "redux";
import myReducer from "../reducers/myReducer";
import logger from "redux-logger";

// applyMiddleware is used for middleware
import { applyMiddleware } from "redux";

let myReduxStore = createStore(myReducer, applyMiddleware(logger));

export default myReduxStore;
