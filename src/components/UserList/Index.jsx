import React from "react";

export class UserList extends React.Component {
  constructor(props) {
    super(props);
    this.state = { users: [], loading: true };
  }

  componentDidMount() {
    // Fetch data when component mounts
   fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        this.setState({
          users: data,
          loading: false
        });
      })
      .catch(error => {
        console.error('Error:', error);
        this.setState({ loading: false });
      });
  }

  render() {
    const { users, loading } = this.state;
    if (loading) {
      return <div>Բեռնում...</div>;
    }

    return (
      <div>
        <h2>Օգտատերերի ցանկ</h2>
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    );
  }
}
