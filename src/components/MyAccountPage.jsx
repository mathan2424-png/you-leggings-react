import React, { useState, useEffect } from 'react';
import { showToast } from './Toast.jsx';

export default function MyAccountPage({ navigate }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [details, setDetails] = useState({ firstname: '', lastname: '', display: '', email: '', mobile: '', currentPass: '', newPass: '', confirmPass: '' });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('userOrders') || '[]');
    setOrders(stored);
    const addr = JSON.parse(localStorage.getItem('userShippingAddress') || 'null');
    setShippingAddress(addr);
  }, []);

  function handleLogout() {
    localStorage.removeItem('userLoggedIn');
    window.location.href = 'index.html';
  }

  function handleSaveDetails(e) {
    e.preventDefault();
    showToast('Account details saved!', 'success');
  }

  const tabs = [
    { key: 'overview', label: 'Dashboard' },
    { key: 'orders', label: 'Orders' },
    { key: 'address', label: 'Address' },
    { key: 'details', label: 'Account Details' },
  ];

  return (
    <section className="section page-view my-account-page" style={{ display: 'block' }}>
      <div className="page-main account-main" style={{ backgroundImage: 'none', backgroundColor: '#9f9f9f' }}>
        <div className="page-main-overlay"></div>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/bg-less/_DSC8937-Photoroom.png')", backgroundSize: 'auto 110%', backgroundPosition: 'right 100% top 50%', backgroundRepeat: 'no-repeat', transform: 'scaleX(-1)', zIndex: 2 }}></div>
        <div className="container page-main-content">
          <span className="hero-subtitle">Shop Collection</span>
          <h1 className="hero-title">My Account</h1>
        </div>
      </div>

      <div className="container page-body" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-sidebar-nav">
              {tabs.map((t) => (
                <button key={t.key} type="button"
                  className={`account-sidebar-btn${activeTab === t.key ? ' is-active' : ''}`}
                  data-account-tab={t.key}
                  onClick={() => setActiveTab(t.key)}>{t.label}</button>
              ))}
              <button type="button" className="account-sidebar-btn" id="logoutBtn" onClick={handleLogout}>Logout</button>
            </div>
          </aside>

          <main className="account-content">
            {/* Overview Panel */}
            <div id="overview-panel" className={`account-content-panel${activeTab === 'overview' ? ' is-active' : ''}`}>
              <h3 style={{ borderBottom: '1px dotted #ccc', paddingBottom: '15px', marginBottom: '10px', fontStyle: 'normal', fontWeight: 600, color: '#000', fontSize: '24px' }}>Dashboard</h3>
              <p>Hello, <span className="welcome-user-name">Admin</span></p>
              <p style={{ marginTop: '15px' }}>From your account dashboard you can easily check &amp; view your recent orders, manage your shipping and billing addresses and edit your password and account details.</p>
            </div>

            {/* Orders Panel */}
            <div id="orders-panel" className={`account-content-panel${activeTab === 'orders' ? ' is-active' : ''}`}>
              <h3 style={{ borderBottom: '1px dotted #ccc', paddingBottom: '15px', marginBottom: '10px', fontStyle: 'normal', fontWeight: 600, color: '#000', fontSize: '24px' }}>Orders</h3>
              <div className="orders-table-container">
                <div className="orders-controls">
                  <div className="show-entries">Show <select><option value="10">10</option><option value="25">25</option><option value="50">50</option></select> entries</div>
                  <div className="search-box">Search: <input type="text" /></div>
                </div>
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>S. No</th><th>Order Id</th><th>Order Date</th><th>Payment Status</th><th>Total</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr><td colSpan="6" className="no-data">No data available in table</td></tr>
                    ) : (
                      orders.map((order, i) => (
                        <tr key={order.id}>
                          <td>{i + 1}</td>
                          <td>{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.status}</td>
                          <td>INR {order.total?.toLocaleString('en-IN')}</td>
                          <td><a href="#" style={{ color: 'var(--primary-dark)', fontWeight: 600 }}>View</a></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
                <div className="orders-pagination">
                  <div className="pagination-info">Showing {orders.length === 0 ? '0 to 0 of 0' : `1 to ${orders.length} of ${orders.length}`} entries</div>
                  <div className="pagination-btns">
                    <button className="pagination-btn disabled">Previous</button>
                    <button className="pagination-btn disabled">Next</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Panel */}
            <div id="address-panel" className={`account-content-panel${activeTab === 'address' ? ' is-active' : ''}`}>
              <h3 style={{ borderBottom: '1px dotted #ccc', paddingBottom: '15px', marginBottom: '10px', fontStyle: 'normal', fontWeight: 600, color: '#000', fontSize: '24px' }}>Address</h3>
              <div className="address-grid">
                <div className="address-block">
                  <h4>Billing Address</h4>
                  <div className="address-data" id="billing-address-box">
                    <p>No billing address set yet.</p>
                  </div>
                </div>
                <div className="address-block">
                  <h4>Shipping Address</h4>
                  <div className="address-data" id="shipping-address-box">
                    {shippingAddress ? (
                      <p>{shippingAddress.name}<br />{shippingAddress.mobile}<br />{shippingAddress.address}<br />{shippingAddress.city} - {shippingAddress.pincode}</p>
                    ) : (
                      <p>No shipping address set yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Details Panel */}
            <div id="details-panel" className={`account-content-panel${activeTab === 'details' ? ' is-active' : ''}`}>
              <h3 style={{ borderBottom: '1px dotted #ccc', paddingBottom: '15px', marginBottom: '10px', fontStyle: 'normal', fontWeight: 600, color: '#000', fontSize: '24px' }}>Account Details</h3>
              <form id="details-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px', marginTop: '10px' }} onSubmit={handleSaveDetails}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>First Name</label>
                    <input type="text" id="details-firstname" placeholder="First Name"
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                      value={details.firstname} onChange={(e) => setDetails({ ...details, firstname: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Last Name</label>
                    <input type="text" id="details-lastname" placeholder="Last Name"
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                      value={details.lastname} onChange={(e) => setDetails({ ...details, lastname: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Display Name</label>
                  <input type="text" id="details-display" placeholder="Display Name"
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.display} onChange={(e) => setDetails({ ...details, display: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Email Address</label>
                  <input type="email" id="details-email" placeholder="Email"
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Mobile Number</label>
                  <input type="tel" id="details-mobile" placeholder="Mobile"
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.mobile} onChange={(e) => setDetails({ ...details, mobile: e.target.value })} />
                </div>
                <hr style={{ borderColor: '#eee' }} />
                <p style={{ fontSize: '13px', color: '#888' }}>Password change (leave blank to keep current)</p>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Current Password</label>
                  <input type="password" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.currentPass} onChange={(e) => setDetails({ ...details, currentPass: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>New Password</label>
                  <input type="password" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.newPass} onChange={(e) => setDetails({ ...details, newPass: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>Confirm New Password</label>
                  <input type="password" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', outline: 'none' }}
                    value={details.confirmPass} onChange={(e) => setDetails({ ...details, confirmPass: e.target.value })} />
                </div>
                <button className="btn" type="submit" style={{ alignSelf: 'flex-start' }}>Save Changes</button>
              </form>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
