import api from "../../../api/reactClinet.js";


const login = async(data)=>{
    const response = await api.post('/user/login',{data})
    return response.data;
}