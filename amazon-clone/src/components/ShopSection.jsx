
import "./ShopSection.css";
import ProductCard from "./ProductCard";

function ShopSection() {
  const box1 = [
    {
      title: "Starting ₹149 | Headphones",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg",
      text: "Starting ₹249 | boAt",
    },
    {
      title: "Appliances for your home",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg",
      text: "Up to 55% off",
    },
    {
      title: "Revamp your home",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_furnishings_2._SY116_CB555624324_.jpg",
      text: "Explore all",
    },
    {
      title: "Home Improvement",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wipes_low_res_V1._SY116_CB549138744_.jpg",
      text: "Under ₹199",
    },
  ];

  return (
    <div className="shop-section">
      {box1.map((box1, index) => (
        <ProductCard key={index} {...box1} />
      ))}
    </div>
  );
}

export default ShopSection;