import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './App.css'

class App extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    passwordsList: [],
    searchInput: '',
    showPasswords: false,
  }

  onAddPassword = event => {
    event.preventDefault()

    const {website, username, password} = this.state

    if (website === '' || username === '' || password === '') {
      return
    }

    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    this.setState(prevState => ({
      passwordsList: [...prevState.passwordsList, newPassword],
      website: '',
      username: '',
      password: '',
    }))
  }

  onDeletePassword = id => {
    const {passwordsList} = this.state
    const updatedList = passwordsList.filter(each => each.id !== id)
    this.setState({passwordsList: updatedList})
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      searchInput,
      showPasswords,
    } = this.state

    const filteredPasswords = passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="bg-container">
        {/* LOGO */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />

        <div className="top-container">
          {/* FORM */}
          <form className="form-container" onSubmit={this.onAddPassword}>
            <h1>Add New Password</h1>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={e => this.setState({website: e.target.value})}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
              />
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={e => this.setState({username: e.target.value})}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => this.setState({password: e.target.value})}
              />
            </div>

            <button type="submit">Add</button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="manager-image"
          />
        </div>

        {/* BOTTOM SECTION */}
        <div className="bottom-container">
          <div className="header">
            <div className="count-container">
              <h1>Your Passwords</h1>
              <p className="count">{filteredPasswords.length}</p>
            </div>
            <div className="search-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={e => this.setState({searchInput: e.target.value})}
              />
            </div>
          </div>

          <hr />

          <div className="checkbox-container">
            <input
              id="checkbox"
              type="checkbox"
              checked={showPasswords}
              onChange={() =>
                this.setState(prev => ({
                  showPasswords: !prev.showPasswords,
                }))
              }
            />
            <label htmlFor="checkbox">Show Passwords</label>
          </div>

          {/* PASSWORD LIST */}
          {filteredPasswords.length === 0 ? (
            <div className="empty-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="password-list">
              {filteredPasswords.map(each => (
                <li key={each.id} className="password-item">
                  <div className="text-container">
                    <div className="initial">
                      {each.website[0].toUpperCase()}
                    </div>

                    <div>
                      <p>{each.website}</p>
                      <p>{each.username}</p>

                      {showPasswords ? (
                        <p>{each.password}</p>
                      ) : (
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                          alt="stars"
                        />
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => this.onDeletePassword(each.id)}
                    data-testid="delete"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                      alt="delete"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default App
