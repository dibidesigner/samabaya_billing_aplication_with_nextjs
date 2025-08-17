import { createSelector } from "@reduxjs/toolkit";



export const userList = createSelector(
    (state)=>state?.dashboard.users,
    (users)=>users || []

)