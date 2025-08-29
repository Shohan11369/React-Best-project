import React from "react";

function Chillsbay() {
  const CardInfo = [
    {
      logo: "logo1.png",
      title: "Your  entire  trip in one checkout!",
      des: "Add multiple experiences to your cart and checkout on one click.",
    },
    {
      logo: "logo2.png",
      title: "Pay with Crypto on the go",
      des: "Enjoy the freedom of universal payments for a seamless marketplace experience",
    },
    {
      logo: "logo3.png",
      title: "Free Cancellation and ticket transfer",
      des: "Resell your tickets or cancel your reservations at zero cost 24 hours before.",
    },
  ];
  return (
    <section>
      <h1 className="text-center text-black text-xl lg:text-4xl mt-16 mb-10 font-bold">
        Why use Chillsbay
      </h1>
      <div className="container bg-[#189eff0f] grid grid-cols-1 lg:grid-cols-3 mx-auto mt-10 mb-10 p-12 rounded-2xl shadow-xl">
        {CardInfo.map((info, index) => (
          <div key={index} className="mt-10">
            <img className="w-fit mx-auto" src={info.logo} alt="" />
            <div className="w-[60%] mx-auto text-center">
              <h3 className="text-2xl font-semibold mt-2 mb-3">{info.title}</h3>
              <p className="text-lg">{info.des}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
} 

export default Chillsbay;
