import axios from 'axios'

const BASE_URL='http://localhost:3000'


const getAuthHeader=()=>{
  const token=localStorage.getItem('token');
  return{
    'Authorization':token ? `Bearer ${token}` : '',
    'Content-Type':'application/json'
  }
}


export const userregister = async (data) => {
  try {
    return await axios.post(`${BASE_URL}/user/add`,data);
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const userlogin=async(data)=>{
    try{
return await axios.post(`${BASE_URL}/user/login`,data)
    }catch(error){
throw error.response?.data || error.message
    }
}

export const addmovies = async (formData,userid) => {
  try {
    return await axios.post(`
      ${BASE_URL}/admin/addmovie/${userid}`,
      formData,

    );
  } catch (error) {
    throw error.response?.data || error.message;
  }
};




export const adminView = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/admin/adminview/${id}`,{
         headers: getAuthHeader()
      }
      
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const userview = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/user/userview/${id}`,{
         headers: getAuthHeader()
      }
      
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const profile = async (id) => {
  try {
    return await axios.get(`${BASE_URL}/user/userprofile/${id}`,{
       headers:getAuthHeader()
    }

    );
   
  } catch (error) {
    throw error.response?.data || error.message;
  }
};


export const moviedetails = async (id) => {

  try{
  const response= await axios.get(`${BASE_URL}/user/details/${id}`);
   return response.data;

  }catch(error){
    throw error.response?.data || error.message;
  }

  
};

export const getBookedSeats = async(movieId,showtime)=>{
try{

const res = await axios.get(
`${BASE_URL}/booking/seats/${movieId}/${showtime}`
)

return res.data

}catch(error){
console.log("Seat API Error:", error.response?.data)
throw error.response?.data || error.message
}
}



export const bookSeats = async(data)=>{
try{

const res = await axios.post(
`${BASE_URL}/booking/book`,
data
)

return res.data

}catch(error){
console.log("Booking API Error:", error.response?.data)
throw error.response?.data || error.message
}
}
