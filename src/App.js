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

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onAddPassword = event => {
    event.preventDefault()

    const {website, username, password} = this.state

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

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onToggleShowPasswords = () => {
    this.setState(prevState => ({
      showPasswords: !prevState.showPasswords,
    }))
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
        <div className="logo-container">
          <h1>
            <span>Password</span> Manager
          </h1>
        </div>

        <div className="cols-container">
          <div className="add-password-container">
            <form className="form-container" onSubmit={this.onAddPassword}>
              <h1>Add New Password</h1>

              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={this.onChangeWebsite}
              />

              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={this.onChangeUsername}
              />

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={this.onChangePassword}
              />

              <button type="submit">Add</button>
            </form>
          </div>

          <div className="passwords-container">
            <div>
              <h1>
                Your Passwords <span>{filteredPasswords.length}</span>
              </h1>

              <input
                type="text"
                placeholder="Search"
                value={searchInput}
                onChange={this.onChangeSearch}
              />
            </div>

            <hr />

            <div>
              <input
                type="checkbox"
                checked={showPasswords}
                onChange={this.onToggleShowPasswords}
              />
              <p>Show Passwords</p>
            </div>

            <ul>
              {filteredPasswords.map(each => (
                <li key={each.id}>
                  <p>{each.website}</p>
                  <p>{each.username}</p>

                  {showPasswords ? <p>{each.password}</p> : <p>••••••</p>}

                  <button onClick={() => this.onDeletePassword(each.id)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default App
