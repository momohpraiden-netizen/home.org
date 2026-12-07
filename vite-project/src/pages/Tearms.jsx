import { Link } from "react-router-dom";
import "./Tearms.css";

export default function Terms() {
  return (
    <div className="terms-page">
      <div className="terms-container">
        <h1>HOME.ORG Terms and Conditions</h1>

        <p className="terms-intro">
          Please read our terms before becoming a seller.
        </p>

        <div className="terms-content">
          <h3>1. Correct Information</h3>
          <p>Provide correct information about your property.</p>

          <h3>2. Property Pictures</h3>
          <p>Upload exactly four picture of the house</p>

          <h3>3. Honest Advertising</h3>
          <p>Do not provide false information about your house.</p>

          <h3>4. Seller Responsibility</h3>
          <p>You are responsible for the details of your listing.</p>

          <h3>5. the house your putting the amount you should <br />put must contain the agent fee of 10,000</h3><br />

          notised the amount you put should should contain the agent fee <br />
          <br />
          call for more informaton :08083166037 or chat on whatsapp:09065401566
        </div>
                <Link to="/seller-dashboard" className="terms-dashboard-link">
  Continue to Seller Dashboard →
</Link>
      </div> 
    </div>
  );
}
