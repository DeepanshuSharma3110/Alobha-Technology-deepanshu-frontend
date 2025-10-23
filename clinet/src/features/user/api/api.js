import api from "../../../api/reactClinet.js";


export const login_api = async(data)=>{
    const response = await api.post('/user/login',data)
    return response.data;
}

export const register_api = async(data)=>{
    const response = await api.post('/user/register',data)
    return response.data;
}

export const logout_api = async()=>{
    const response = await api.post('/user/logout')
    return response.data;
}


export const check_availability_api = async({field,value})=>{
    const response = await api.get('/user/check',{params:{field,value}})
    return response.data;
}

export const getAllUser = async()=>{
    const response = await api.get('/user/getAllUser');
    return response.data
}

export const getUserById = async () => {
    const response = await api.get(`/user/getMyInfo`);
    console.log(response);
    
    return response.data;
};