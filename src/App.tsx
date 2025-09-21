import { useSelector } from 'react-redux';
import Register from './component/Register';
import Login from './component/Login';
import React from 'react';
import Profile from './component/ex01';
import ListUser from './component/ex02';
import Counter from './component/ex03';
import RandomNumber from './component/ex04';
import ChangeState from './component/ex05';
import Ex06 from './component/ex06';

function App() {
  const registered = useSelector((state: any) => state.auth.registered);
  const [showLogin, setShowLogin] = React.useState(false);

  React.useEffect(() => {
    if (registered) setShowLogin(true);
  }, [registered]);

  return (
    <>
      {!showLogin ? (
        <Register onSuccess={() => setShowLogin(true)} />
      ) : (
        <Login />
      )}
      <div style={{ margin: '48px 0' }} />
      <Profile />
      <hr style={{ margin: '2px 0' }} />
      <ListUser />
      <hr style={{ margin: '32px 0' }} />
      <Counter />
      <hr style={{ margin: '32px 0' }} />
      <RandomNumber />
      <hr style={{ margin: '32px 0' }} />
      <ChangeState />
      <hr style={{ margin: '32px 0' }} />
      <Ex06 />
    </>
  );
}

export default App;
