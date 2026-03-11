# NgRx State Management in Angular

![Angular](https://img.shields.io/badge/Angular-Framework-red)
![NgRx](https://img.shields.io/badge/NgRx-State%20Management-purple)
![RxJS](https://img.shields.io/badge/RxJS-Reactive%20Programming-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

# Overview

**NgRx** is a reactive state management library for Angular applications inspired by the Redux pattern.
It helps manage application state in a **predictable, scalable, and maintainable way** using a centralized store and unidirectional data flow.

NgRx is built on top of **RxJS**, making it ideal for handling asynchronous data streams in modern Angular applications.

---

# Why Use NgRx

NgRx is commonly used in **large-scale Angular applications** where managing shared state becomes complex.

Benefits include:

* Centralized state management
* Predictable state updates
* Improved debugging using Redux DevTools
* Better code organization
* Scalable architecture for enterprise applications

---

# NgRx Core Concepts

NgRx is built around five main concepts:

* Store
* Actions
* Reducers
* Selectors
* Effects

Each concept plays a specific role in managing application state.

---

# NgRx Architecture

NgRx follows a **unidirectional data flow architecture**.

Component
↓
Dispatch Action
↓
Effect (API Call)
↓
Reducer
↓
Store Update
↓
Selector
↓
Component UI Update

This predictable flow ensures easier debugging and state tracking.

---

# Store

The **Store** is a centralized container that holds the entire state of the application.

Example State:

```ts
{
  users: [],
  products: [],
  cart: []
}
```

Example usage:

```ts
constructor(private store: Store) {}

this.store.dispatch(loadUsers());
```

---

# Actions

Actions represent events that describe **what happened in the application**.

Example:

```ts
import { createAction } from '@ngrx/store';

export const loadUsers = createAction('[Users] Load Users');
```

Action with payload:

```ts
export const addToCart = createAction(
  '[Cart] Add Item',
  props<{ product: any }>()
);
```

---

# Reducers

Reducers are **pure functions** that determine how the state changes when an action is dispatched.

Example:

```ts
export const usersReducer = createReducer(
  initialState,
  on(loadUsersSuccess, (state, { users }) => ({
    ...state,
    users
  }))
);
```

Reducer Rules:

* Must be a pure function
* No API calls
* No side effects
* Must not mutate the original state

---

# Selectors

Selectors are used to retrieve data from the store.

Example:

```ts
export const selectUsers = createSelector(
  selectUserState,
  (state) => state.users
);
```

Component usage:

```ts
this.users$ = this.store.select(selectUsers);
```

---

# Effects

Effects handle **side effects** such as:

* API calls
* HTTP requests
* Navigation
* Local storage operations

Example:

```ts
loadUsers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadUsers),
    switchMap(() =>
      this.userService.getUsers().pipe(
        map(users => loadUsersSuccess({ users }))
      )
    )
  )
);
```

---

# NgRx Installation

Install NgRx Store:

```bash
ng add @ngrx/store
```

Install Effects:

```bash
ng add @ngrx/effects
```

Install DevTools:

```bash
ng add @ngrx/store-devtools
```

---

# Recommended Project Structure

```
src/app/store

actions/
  user.actions.ts

reducers/
  user.reducer.ts

effects/
  user.effects.ts

selectors/
  user.selectors.ts

state/
  app.state.ts
```

---

# Best Practices

* Keep reducers pure
* Use selectors to access store data
* Split large stores into feature modules
* Avoid deeply nested state objects
* Use Effects for API calls

---

# When to Use NgRx

NgRx is best suited for:

* Enterprise Angular applications
* Applications with complex state
* Large development teams
* Applications requiring predictable state management

---

# When Not to Use NgRx

NgRx may be unnecessary for:

* Small Angular projects
* Simple CRUD applications
* Apps with minimal shared state

In such cases, Angular **Services or Signals** may be sufficient.

---


