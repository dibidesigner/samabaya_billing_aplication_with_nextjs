import { createSelector } from "@reduxjs/toolkit";

export const orderSelectorList = createSelector(
  (state) => state?.dashboard?.orders,
  (orders) => (orders ? [...orders] : []) // copy to ensure a new reference
);