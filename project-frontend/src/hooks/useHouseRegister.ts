import { useEffect, useState } from "react";
import { fetchHouseRegisters } from "@/services/api/user/house-register/api";
import { HouseRegisterRespondDto } from "@/models/dto/houseRegister";


export const useHouseRegisters = () => {
  const [registers, setRegisters] = useState<HouseRegisterRespondDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
   
    setLoading(true);

    fetchHouseRegisters()
      .then(data => {
        setRegisters(data);
        setError(null); 
      })
      .catch(err => {

        let errorMessage = "An unknown error occurred";
        if (err instanceof Error) {
          errorMessage = err.message;
        } else if (typeof err === 'string') {
          errorMessage = err;
        }
        setError(errorMessage);
      })
      .finally(() => {
        setLoading(false); 
      });
  
  }, []); 

  return { registers, loading, error };
};