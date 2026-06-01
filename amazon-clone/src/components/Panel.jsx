
import "./Panel.css";


function Panel() {
  const items = [
    "Fresh",
    "MX Player",
    "Sell",
    "Bestsellers",
    "Today's Deals",
    "Mobiles",
    "New Releases",
    "Customer Service",
    "Electronics",
    "Prime",
    "Home & Kitchen",
    "Fashion",
    "Amazon Pay",
    "Books",
    "Computers",
    "Home Improvement",
  ];

  return (
    <div className="panel">
      <div className="panel-all">
        <i className="fa-solid fa-bars"></i> ALL
      </div>

      <div className="panel-ops">
        {items.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
}

export default Panel;