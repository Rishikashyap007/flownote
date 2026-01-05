import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";

// 👇 ye thunk-aware dispatch hai
export const useAppDispatch = () => useDispatch<AppDispatch>();

// 👇 selector ke liye
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
