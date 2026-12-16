import {Button} from "../../components/ui/button"
import { useNavigate } from "react-router-dom";
import logo1 from "../../assets/Logo-wordmark.png";
export default function Sign() {
 const navigate = useNavigate();

  return (
    <div className="w-110 h-119 bg-white rounded-xl border-navy p-8 gap-4">
      <img src={logo1} alt="logo" className="w-41 h-10" />
     
       <div className="pt-6 gap-3 flex flex-col">  <h2 className="font-semibold pry text-2xl leading-7 w-93">
            Admin sign in
        </h2>
        <p className="muted font-normal regular">For SellBirdie staff only.</p>
         <div className="w-93 h-20 gap-2 flex flex-col">
            <p className="pry font-semibold text-sm leading-5">Work email</p>
            <input type="email" placeholder="ngozi@sellbirdie.com" className="h-13 w-full outline-0 rounded-xl border-navy px-4 gap-2 bg-white pry font-normal regular leading-6 placeholder:font-normal placeholder:regular placeholder:leading-6 placeholder:w-85 placeholder:h-6 placeholder:pry" />
         </div>
         <div className="w-93 h-20 gap-2 flex flex-col">
            <p className="pry font-semibold text-sm leading-5">Password</p>
            <input type="password" placeholder="xxxxxx" className="h-13 w-full outline-0 rounded-xl border-navy px-4 gap-2 bg-white pry font-normal regular leading-6 placeholder:font-normal placeholder:regular placeholder:leading-6 placeholder:w-85 placeholder:h-6 placeholder:pry" />
         </div>
         <Button className="btn" onClick={() => navigate("/verify")}><span className="font-bold regular leading-6 text-white">Sign In</span></Button>
         </div>
    </div>
  );
}
