import axios from "axios";

const API_URL = "https://690448d16b8dabde49630f89.mockapi.io/api/v1/Students";

export const getStudents = async() => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const createStudent = async(studentData) => {
    const res = await axios.post(API_URL, studentData);
    return res.data;
};

export const updateStudent = async(id, studentData) => {
    const res = await axios.put(`${API_URL}/${id}`, studentData);
    return res.data;
};

export const deleteStudent = async(id) => {
    await axios.delete(`${API_URL}/${id}`);
};