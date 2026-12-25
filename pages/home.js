import React, { useContext, useEffect, useState } from "react";
import Banner from "../components/Banner";
import Coupon from "../components/Coupon";
import CouponCard from "../components/CouponCard";
import Navbar from "../components/Navbar";
import { getDatabase, onValue, ref } from "firebase/database";
import { UserContext } from "../context/AuthContext";

const Home = () => {

  const [coupons, setCoupons] = useState([]);

  const { user } = useContext(UserContext)

  useEffect(() => {
    if (!user?.email) return;
    return onValue(ref(getDatabase(), "org/" + user.email.split("@")[0] + "/Coupons/"), (snapshot) => {
      setCoupons(Object.values(snapshot.val() || {}));
    }, () => setError("Unable to load coupons. Check your database permissions."));
  }, [user]);
  const [error, setError] = useState("");



  return (
    <div className="h-screen">
      <Navbar />
      <Banner />
      {error && <p role="alert">{error}</p>}
      <div className="section-templates mt-[-10%] z-40 flex flex-col items-center justify-center">
        <p className="text-white text-sm md:text-3xl uppercase tracking-[10px]">
          Coupons
        </p>
        <div className="pt-[2%] flex items-center justify-center gap-8 flex-wrap w-[60vw]">
          <Coupon />{
            coupons?.map((item, index) => {
              return (
                <CouponCard
                  key={index}
                  couponCode={item.data?.code}
                  couponName={item.data?.title}
                />
              );
            })
          }
        </div>
      </div>
    </div>
  );
};

export default Home;
