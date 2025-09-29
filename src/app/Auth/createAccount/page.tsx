'use client'                     // NEED THIS to be able to embed HTML in TSX file
import React, { useState }  from 'react';
import CreateAccountForm from "@/app/ui/createAccountForm";

import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://hs26y2i773.execute-api.us-east-1.amazonaws.com/initial',
});


export default function HomePage() {

  return (
    <div className="bg-amber-200 p-8 flex flex-col justify-center items-center h-full">

      

     
        <CreateAccountForm/>
   

    </div>
  );}

