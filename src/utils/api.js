import axios from 'axios';

//GET DATA FROM API
export const getData = async () => {
    try {
        const respon = await axios.get('https://jsonplaceholder.typicode.com/users');
        console.log(respon.data);
        return respon.data;

    } catch (error) {
        console.error(error);


    }
}

//POST DATA
export const createData = async (data) => {
    try {
        const respon = await axios.post(`${import.meta.env.VITE_API_URL}${import.meta.env.VITE_API_KEY}/users`, data)

        console.log("URL FINAL:",
            `${import.meta.env.VITE_API_URL}${import.meta.env.VITE_API_KEY}/users`
        )

        return respon
    } catch (error) {
        console.log(error)
    }
}


//PUT DATA
export const updateData = async (id, data) => {
    try {
        const respon = await axios.put(`${import.meta.env.VITE_API_URL}${import.meta.env.VITE_API_KEY}/users/${id}`, data,);
        console.log(respon);
        return respon
    } catch (error) {
        console.log(error);
        throw error;
    }
};


//DELETE DATA
export const deleteData = async (id) => {
    try {
        const response = await axios.delete(`${import.meta.env.VITE_API_URL}${import.meta.env.VITE_API_KEY}/users/${id}`);
        console.log(response);
        return response;
    } catch (error) {
        console.log(error);
        throw error;
    }
};



