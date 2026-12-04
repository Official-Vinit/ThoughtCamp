import React, { useEffect } from 'react'
import { serverUrl } from '../config'
import axios from 'axios'
import { setCreatorCourseData } from '../redux/courseSlice'
import { useDispatch, useSelector } from 'react-redux'

const useCreatorCourseData = () => {
    const dispatch = useDispatch()
    const {userData} = useSelector(state=>state.user)
  useEffect(()=>{
    if (userData?.role !== "educator") {
      dispatch(setCreatorCourseData([]))
      return
    }

    const getCreatorData = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/course/getcreatorcourses" , {withCredentials:true})
         await dispatch(setCreatorCourseData(result.data))
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error("Failed to load educator courses:", error)
        }
      }
    }
    getCreatorData()
  },[userData, dispatch])
}

export default useCreatorCourseData
