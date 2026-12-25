import { getDatabase, onValue, ref, update } from "firebase/database";
import React, { useContext, useEffect } from "react";
import { UserContext } from "../../context/AuthContext";
import Side from "../../assets/create.png";
import { useRouter } from "next/router";
const ConfirmCoupons = () => {

  const router = useRouter();

  const { user ,userData:couponData ,designData } = useContext(UserContext)

  const [userData, setUserData] = React.useState({});
  const [error, setError] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  useEffect(() => {
    if (!user?.email) return;
    return onValue(ref(getDatabase(), "org/" + user.email.split("@")[0] + "/users/"),
      (snapshot) => setUserData(snapshot.val() || {}),
      () => setError("Unable to load recipients. Check database permissions."));
  }, [user]);

  const makeCoupons = async () => {
    if (saving || !user?.email) return;
    const code = couponData.code.trim();
    if (!code || /[.#$\[\]\/]/.test(code)) {
      setError("Enter a coupon code without Firebase path characters: . # $ [ ] /");
      return;
    }
    if (!Object.keys(userData).length) {
      setError("Upload customer data before publishing coupons.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const totalData = { ...couponData, code, rule: {
        conditions: { all: [
          { fact: "age", operator: "greaterThanInclusive", value: Number(couponData.ageMin) },
          { fact: "age", operator: "lesserThanInclusive", value: Number(couponData.ageMax) },
          { fact: "location", operator: "equal", value: couponData.location },
          { fact: "cartValue", operator: "greaterThanInclusive", value: Number(couponData.minCartValue) },
          { fact: "cartItems", operator: "greaterThanInclusive", value: Number(couponData.minCartItems) },
        ] }, event: { type: "adult-content-blocked" },
      }};
      const base = "org/" + user.email.split("@")[0];
      const updates = {};
      Object.entries(userData).forEach(([key, item]) => {
        const count = Number(item.CouponsLength || 0);
        if (!Number.isInteger(count) || count < 0) throw new Error("Invalid customer coupon count.");
        updates[base + "/users/" + key + "/Coupons/" + count] = code;
        updates[base + "/users/" + key + "/CouponsLength"] = count + 1;
      });
      updates[base + "/Coupons/" + code + "/data"] = totalData;
      updates[base + "/Coupons/" + code + "/userIdList"] = Object.keys(userData);
      await update(ref(getDatabase()), updates);
      await router.push("/home");
    } catch {
      setError("Coupon could not be saved. Check customer data and database permissions.");
    } finally { setSaving(false); }
  };

  return (
    <div className="bg-white flex w-full">
      <div className="flex flex-col items-start h-[70vh] mt-[10%] w-[70vw]">
        <div className="w-full mt-[-5%] flex items-center">
          <ul className="steps steps-vertical w-full lg:steps-horizontal">
            <li className="step step-primary">Register</li>
            <li className="step step-primary">Choose plan</li>
            <li className="step step-primary">Purchase</li>
            <li className="step step-primary">Design</li>
            <li className="step step-primary">Receive Product</li>
          </ul>
        </div>
        <div className="flex items-start justify-start m-3 w-full mt-[4%]">
          <div className="ml-[2%] gap-6 flex flex-col">
            <h1 className="text-bold text-3xl tracking-[1.5px] ">
              Confirming your purchase
            </h1>
            {error && <p role="alert">{error}</p>}

            <div className="card w-[60vw] bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl">
                  Information about your customized coupon!
                </h2>
                <p className="text-lg">Title: {couponData.code}</p>
                <p className="text-lg">Type: {couponData.couponType}</p>
                <p className="text-lg">
                  Number of coupons generated: {couponData.couponCount}
                </p>
                <p className="text-lg">
                  Price [0.5* count] : ${couponData.couponCount * 0.5}
                </p>
              </div>
            </div>
            <button
              className="btn btn-primary max-w-xs mt-[2%]"
              disabled={saving}
              onClick={makeCoupons}
            >
              {saving ? "Saving…" : "Confirm"}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end justify-end h-[100vh]  w-[30vw] bg-blue-600">
        <img src={Side.src} alt="" className="w-[30vw]" />
      </div>
    </div>
  );
};

export default ConfirmCoupons;
