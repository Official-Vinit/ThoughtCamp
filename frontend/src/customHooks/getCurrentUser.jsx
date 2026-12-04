import { useEffect } from "react"
import { serverUrl } from '../config'
import axios from "axios"
import { useDispatch } from "react-redux"
import { setUserData, setAuthReady } from "../redux/userSlice"
const useCurrentUser = ()=>{
    let dispatch = useDispatch()
   
    useEffect(()=>{
        const fetchUser = async () => {
            try {
                let result = await axios.get(serverUrl + "/api/user/currentuser" , {withCredentials:true})
                dispatch(setUserData(result.data))
                dispatch(setAuthReady(true))

            } catch (error) {
                if (error.response?.status !== 401) {
                    console.error("Failed to load the current user:", error)
                }
                dispatch(setUserData(null))
                dispatch(setAuthReady(true))
            }
        }
        fetchUser()
    },[dispatch])
}

export default useCurrentUser
