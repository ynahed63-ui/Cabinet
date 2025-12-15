import { configureStore } from "@reduxjs/toolkit";
import RdvReducer from "./Slicers/RdvSlice";
import ConsultationReducer from "./Slicers/ConsultationSlice";

export const store = configureStore(
  {
    reducer : {
      consultations : ConsultationReducer,
      rdv : RdvReducer
    }
  }
)

