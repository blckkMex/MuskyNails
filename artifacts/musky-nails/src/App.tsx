import { useState, useCallback } from 'react';
import { Route, Switch } from 'wouter';
import { loadStore, saveStore } from './store';
import type { Store } from './store';
import HomePage from './pages/HomePage';
import AdminLogin from './pages/AdminLogin';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [store, setStore] = useState<Store>(loadStore);
  const [toastMsg, setToastMsg] = useState('');

  const handleUpdate = useCallback((updated: Store) => {
    setStore(updated);
    saveStore(updated);
  }, []);

  const showToast = useCallback((msg: string) => setToastMsg(msg), []);
  const clearToast = useCallback(() => setToastMsg(''), []);

  return (
    <Switch>
      <Route path="/admin/panel" component={AdminPage} />
      <Route path="/admin" component={AdminLogin} />
      <Route>
        <HomePage
          store={store}
          onUpdate={handleUpdate}
          toastMsg={toastMsg}
          showToast={showToast}
          clearToast={clearToast}
        />
      </Route>
    </Switch>
  );
}
