import React from "react";

function Account() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const orders = JSON.parse(localStorage.getItem("smartbite_orders") || "[]");
  const currentOrders = orders.filter((order) => order.status !== "delivered");
  const pastOrders = orders.filter((order) => order.status === "delivered");

  return (
    <div className="container page-section">
      <div className="account-wrap">
        <div className="page-heading account-heading">
          <h2>My Account</h2>
          <p>Manage your profile and app preferences.</p>
        </div>

        <div className="account-dropdowns">
          <details open className="account-dropdown">
            <summary>Profile Details</summary>
            <div className="account-dropdown-body">
              <p>
                <strong>Name:</strong> {currentUser.name || "Guest User"}
              </p>
              <p>
                <strong>Mobile:</strong> {currentUser.mobile || "Not available"}
              </p>
            </div>
          </details>

          <details className="account-dropdown">
            <summary>Delivery Preferences</summary>
            <div className="account-dropdown-body">
              <p>Saved addresses and delivery instructions will appear here.</p>
            </div>
          </details>

          <details className="account-dropdown">
            <summary>View Current / Past Orders</summary>
            <div className="account-dropdown-body">
              <div className="account-orders-split">
                <div>
                  <h6>Current Orders</h6>
                  {currentOrders.length > 0 ? (
                    currentOrders.map((order, index) => (
                      <p key={`current-${index}`}>
                        Order #{order.id || index + 1} - {order.status || "Preparing"}
                      </p>
                    ))
                  ) : (
                    <p>No current orders.</p>
                  )}
                </div>

                <div>
                  <h6>Past Orders</h6>
                  {pastOrders.length > 0 ? (
                    pastOrders.map((order, index) => (
                      <p key={`past-${index}`}>
                        Order #{order.id || index + 1} - Delivered
                      </p>
                    ))
                  ) : (
                    <p>No past orders yet.</p>
                  )}
                </div>
              </div>
            </div>
          </details>

          <details className="account-dropdown">
            <summary>App Settings</summary>
            <div className="account-dropdown-body">
              <p>Notifications, privacy, and support settings.</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

export default Account;
