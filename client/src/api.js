export const signup=(data)=>request("/auth/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
export const login=(data)=>request("/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
const API=import.meta.env.VITE_API_URL||"http://localhost:5000/api";
async function request(path,options={}){const token=localStorage.getItem("boundary11_token");const headers={...(options.headers||{}),...(token?{Authorization:`Bearer ${token}`}:{})};const response=await fetch(`${API}${path}`,{...options,headers});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.message||"Request failed");return data;}
const json=data=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
export const getPlayers=()=>request("/players");export const addPlayer=data=>request("/players",{method:"POST",body:data});export const setPlayerPayment=(id,paymentStatus)=>request(`/players/${id}/payment`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({paymentStatus})});export const setTeamPayment=(id,paymentStatus)=>request(`/teams/${id}/payment`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({paymentStatus})});
export const deletePlayer=id=>request(`/players/${id}`,{method:"DELETE"});
export const getTeams=()=>request("/teams");export const addTeam=data=>request("/teams",{method:"POST",body:data});export const deleteTeam=id=>request(`/teams/${id}`,{method:"DELETE"});
export const placeBid=(id,amount)=>request(`/auction/${id}/bid`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount})});
export const setResult=(id,status,teamId)=>request(`/auction/${id}/result`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status,teamId})});
export const getTournament=()=>request("/tournament");export const saveTournament=data=>request("/tournament",{method:"PUT",body:data});
export const asset=path=>path?(path.startsWith("http")?path:`${(import.meta.env.VITE_API_URL||"http://localhost:5000/api").replace(/\/api$/,"")}${path}`):"";
