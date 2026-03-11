import { createReducer ,on} from "@ngrx/store";
import { decrement, increment , reset } from "./counter.actions";



export const initialState = 0;


// creating reducer

export const reducer = createReducer(
     
    initialState,

// /increment action
on(increment, (state)=> state + 1),

// /decrement action
on(decrement, (state)=> state - 1),

// /reset action
on(reset, (state)=> initialState),

)