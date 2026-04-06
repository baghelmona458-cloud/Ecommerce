import "../style/account.css"
export default function account() {
      return (
            <>
                  <div className="create-account">
                        <div className="account-card">
                              <form className="account-form">
                                    <h1>Create Account</h1>
                                    <div>
                                          <label>Name:</label>
                                          <input type="text" placeholder="Enter your name" />
                                    </div>
                                    <div>
                                          <label>Email:</label>
                                          <input type="email" placeholder="Enter your Email" />
                                    </div>
                                    <div>

                                          <label>Password:</label>
                                          <input type="Password" placeholder="Enter password" />
                                    </div>
                                    <button type="submit">Create Account</button>
                              </form>
                        </div>
                  </div>
            </>
      )
}