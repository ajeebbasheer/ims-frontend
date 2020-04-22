import { createAction } from "@reduxjs/toolkit";

// apiCallBegan is an action work as a middle man between the reducers defined in each store (branches, batches etc.)
// and the api middleware. We haven't defined any reducer for apiCallBegan. It carries a meta data based on which the
// middleware decide which action to be dispatched. Dispatching this action will eventually dispatch another
// action from middleware based on the metadata it carries in it's payload. Basically this carries out two things.
//      1. When middleware see action type apiCallBegan, it will immediatly fire an API. Details for API calle (url, method etc.)
//         must be provided by the selector (functions defined in branches, batches etc.) dispatching this action.

//      2. Based on the options (onStart, onSuccess, etc), middleware will dispatch the actions specified as the value.

// EXAMPLE: Take the selector 'initializeAllStores' defined in the entities. This is defiend here as we need to update both
// batches and branches upon a single action. Flow will be as follows..

//  1 - branchesReceived and batchesReceived are actions defined in the branches and batches stores resp.
//  2 - selector initializeAllStores will dispatch the action apiCallBegan.
//               dispatch(apiCallBegan({ url: "branches/loadall", method: "post", data: { all: "ALL" },
//                                       onInitialize: [branchesReceived.type, batchesReceived.type]})
//  3 - middleware check the action type and realize that it is apiCallBegan. It immediatly fire API using the details url,
//          method and data.
//  4 - if api is success, it calls apiCallSuccess. If error, it calls apiCallFailed. These are also actions like apiCallSuccess
//      which do not have reducers defined. But using this we can decide the logging and notification actions.
//  5 - now if any other option is provided in the payload, (here onInitialize is there), middleware dispatch actions assocoated
//      with that. That's how middleware indireclty gets all the things that we defined in the stores. Cool hain na?

export const apiCallBegan = createAction("api/callBegan");
export const apiCallSuccess = createAction("api/callSuccess");
export const apiCallFailed = createAction("api/callFailed");
export const apiToastEnabled = createAction("api/ToastEnabled");
