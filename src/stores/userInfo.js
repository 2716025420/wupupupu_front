// 使用pinia储存登入后用户的信息
import { defineStore } from "pinia";
import { ref } from "vue";
export const userInfoStore= defineStore(
    'userInfo',
    ()=>{
        const info=ref({})
        const setInfo=(newInfo)=>{
            info.value=newInfo
        }
        const removeInfo=()=>{
            info.value={}
        }
        return {info,setInfo,removeInfo}
    },{persist:true}
)