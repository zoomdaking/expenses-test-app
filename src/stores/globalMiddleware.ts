import { getEnv, getSnapshot } from 'mobx-state-tree';
import { Env } from '@store/env.type';

export const globalMiddleware = (call: any, next: any, abort: any) => {
  const { name, path, args } = call;
  const pathStr = call.path ?? '';

  if (
    pathStr.startsWith('profileStore') ||
    pathStr.startsWith('expensesStore') ||
    pathStr.startsWith('notificationsStore')
  ) {
    const store = call.context;
    const { asyncStorage } = getEnv<Env>(store);

    asyncStorage.setItem('expenses-app-state', JSON.stringify(getSnapshot(store)));
  }

  if (__DEV__) {
    console.log(`${pathStr}.${name}`, args);
  }

  if (name === 'logout') {
    const store = call.context;
    const { asyncStorage } = getEnv<Env>(store);
    asyncStorage.removeItem('expenses-app-state');
    asyncStorage.removeItem('expenses-app-v1');
  }

  return next(call);
};
