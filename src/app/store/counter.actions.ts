import { createAction } from "@ngrx/store";

// Increment Action
export const increment = createAction(
  
    '[Counter] Incerment'
)

// /Decerement
export const decrement = createAction(
  
    '[Counter] Decerment'
)
//  /Reset Action
export const reset = createAction(
  
    '[Counter] Reset'
)