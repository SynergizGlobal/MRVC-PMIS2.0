import Login from '../pages/Login.jsx';

export default function LoginRoute() {
  function handleLogin(user, remember) {
    const storage = remember ? localStorage : sessionStorage;
    const otherStorage = remember ? sessionStorage : localStorage;

    storage.setItem('pmis_user', JSON.stringify(user));
    otherStorage.removeItem('pmis_user');
  }

  return <Login onLogin={handleLogin} />;
}