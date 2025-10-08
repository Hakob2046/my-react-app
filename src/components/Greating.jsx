import React from 'react';

class Greeting extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      message: 'Hello'
    };
  }

  render() {
    return (
      <div>
        <h2>{this.state.message}, {this.props.name}!</h2>
        <p>This is a class component.</p>
      </div>
    );
  }
}

export default Greeting;