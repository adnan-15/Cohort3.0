import React from "react";
import {useForm} from "react-hook-form"
import axios from "axios"

const App = () => {
  const { register, handleSubmit } = useForm();

  const submitHandler = async(data) => {
    console.log(data);
    
    const formData = new FormData(); //built in obj of js use to transfer multipart form data from client to server 

    formData.append("name",data.name)
    formData.append("email",data.email)

    for(let i =0 ; i<data.images.length; i++){
      formData.append("images",data.images[i])
    }
    console.log(formData);
    await axios.post("http://localhost:3000/user/create",formData,{withCredentials:true})
  };


  return (
    <div>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input
          type="text"
          {...register("name")}
          placeholder="Enter your name"
        />
        <input
          type="email"
          {...register("email")}
          placeholder="Enter your name"
        />
        <input
          type="file"
          {...register("images")} multiple
          placeholder="Enter your name"
        />
        <input type="submit" />
      </form>
    </div>
  );
};

export default App;
