import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/reducer/userSlice.js";
import taskReducer from '../features/task/reducers/taskSlice.js'
import permissionsReducer from '../features/permission/reducer/slice.js'

const store = configureStore({
    reducer:{
        user:userReducer,
        task:taskReducer,
        permissions:permissionsReducer
    }
})
export default store;